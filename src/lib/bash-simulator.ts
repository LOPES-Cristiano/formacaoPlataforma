export interface BashExecResult {
  stdout: string;
  stderr: string;
  code: number;
}

interface FsNode {
  type: "dir" | "file";
  content: string;
  mode: number;
}

interface ShellState {
  fs: Map<string, FsNode>;
  cwd: string;
  env: Record<string, string>;
  exported: Set<string>;
  functions: Record<string, string[]>;
  lastExitCode: number;
  args: string[];
  steps: number;
  exited: boolean;
  returned: boolean;
}

const MAX_STEPS = 2500;
const HOME_DIR = "/home/dev";

function normalizePath(cwd: string, target: string): string {
  if (!target) return cwd;
  let raw = target;
  if (raw === "~") raw = HOME_DIR;
  else if (raw.startsWith("~/")) raw = `${HOME_DIR}/${raw.slice(2)}`;
  else if (!raw.startsWith("/")) raw = `${cwd === "/" ? "" : cwd}/${raw}`;

  const parts = raw.split("/");
  const stack: string[] = [];
  for (const part of parts) {
    if (!part || part === ".") continue;
    if (part === "..") stack.pop();
    else stack.push(part);
  }
  return "/" + stack.join("/");
}

function parentPath(p: string): string {
  if (p === "/") return "/";
  const idx = p.lastIndexOf("/");
  return idx <= 0 ? "/" : p.slice(0, idx);
}

function baseName(p: string): string {
  if (p === "/") return "/";
  const clean = p.endsWith("/") && p.length > 1 ? p.slice(0, -1) : p;
  const idx = clean.lastIndexOf("/");
  return idx === -1 ? clean : clean.slice(idx + 1);
}

function ensureDir(fs: Map<string, FsNode>, dirPath: string, mode = 0o755) {
  const parts = dirPath.split("/").filter(Boolean);
  let cur = "";
  if (!fs.has("/")) {
    fs.set("/", { type: "dir", content: "", mode: 0o755 });
  }
  for (const part of parts) {
    cur += "/" + part;
    if (!fs.has(cur)) {
      fs.set(cur, { type: "dir", content: "", mode });
    }
  }
}

function formatMode(type: "dir" | "file", mode: number): string {
  const prefix = type === "dir" ? "d" : "-";
  const bits = [
    mode & 0o400 ? "r" : "-",
    mode & 0o200 ? "w" : "-",
    mode & 0o100 ? "x" : "-",
    mode & 0o040 ? "r" : "-",
    mode & 0o020 ? "w" : "-",
    mode & 0o010 ? "x" : "-",
    mode & 0o004 ? "r" : "-",
    mode & 0o002 ? "w" : "-",
    mode & 0o001 ? "x" : "-",
  ];
  return prefix + bits.join("");
}

function applyChmod(currentMode: number, spec: string): number | null {
  if (/^[0-7]{3,4}$/.test(spec)) {
    return parseInt(spec.slice(-3), 8);
  }
  let mode = currentMode;
  for (const clause of spec.split(",")) {
    const m = clause.match(/^([ugoa]*)([+\-=])([rwx]+)$/);
    if (!m) return null;
    const who = m[1] || "a";
    const op = m[2];
    const perms = m[3];

    let mask = 0;
    const permVal =
      (perms.includes("r") ? 4 : 0) |
      (perms.includes("w") ? 2 : 0) |
      (perms.includes("x") ? 1 : 0);

    if (who.includes("u") || who.includes("a")) mask |= permVal << 6;
    if (who.includes("g") || who.includes("a")) mask |= permVal << 3;
    if (who.includes("o") || who.includes("a")) mask |= permVal;

    if (op === "+") mode |= mask;
    else if (op === "-") mode &= ~mask;
    else if (op === "=") {
      let clearMask = 0;
      if (who.includes("u") || who.includes("a")) clearMask |= 0o700;
      if (who.includes("g") || who.includes("a")) clearMask |= 0o070;
      if (who.includes("o") || who.includes("a")) clearMask |= 0o007;
      mode = (mode & ~clearMask) | mask;
    }
  }
  return mode;
}

function globToRegex(pattern: string): RegExp {
  const escaped = pattern
    .replace(/[.+^${}()|[\]\\]/g, "\\$&")
    .replace(/\*/g, ".*")
    .replace(/\?/g, ".");
  return new RegExp(`^${escaped}$`);
}

function listChildren(fs: Map<string, FsNode>, dirPath: string): string[] {
  const prefix = dirPath === "/" ? "/" : `${dirPath}/`;
  const names: string[] = [];
  for (const key of fs.keys()) {
    if (key === dirPath || !key.startsWith(prefix)) continue;
    const rest = key.slice(prefix.length);
    if (!rest.includes("/")) {
      names.push(rest);
    }
  }
  return names.sort();
}

function createInitialState(fixtures?: Record<string, string>): ShellState {
  const fs = new Map<string, FsNode>();
  ensureDir(fs, HOME_DIR);

  let modeOverrides: Record<string, string> = {};
  if (fixtures?.__modes__) {
    try {
      modeOverrides = JSON.parse(fixtures.__modes__) as Record<string, string>;
    } catch {
      modeOverrides = {};
    }
  }

  if (fixtures) {
    for (const [relPath, content] of Object.entries(fixtures)) {
      if (relPath === "__modes__") continue;
      const abs = normalizePath(HOME_DIR, relPath);
      ensureDir(fs, parentPath(abs));
      const modeStr = modeOverrides[relPath];
      const mode = modeStr && /^[0-7]{3,4}$/.test(modeStr) ? parseInt(modeStr.slice(-3), 8) : 0o644;
      fs.set(abs, { type: "file", content: content.replace(/\r\n/g, "\n"), mode });
    }
  }

  // Apply directory modes if any
  for (const [relPath, modeStr] of Object.entries(modeOverrides)) {
    const abs = normalizePath(HOME_DIR, relPath);
    const node = fs.get(abs);
    if (node && /^[0-7]{3,4}$/.test(modeStr)) {
      node.mode = parseInt(modeStr.slice(-3), 8);
    }
  }

  return {
    fs,
    cwd: HOME_DIR,
    env: {
      USER: "dev",
      HOME: HOME_DIR,
      PATH: "/usr/local/bin:/usr/bin:/bin",
      SHELL: "/bin/bash",
    },
    exported: new Set(["USER", "HOME", "PATH", "SHELL"]),
    functions: {},
    lastExitCode: 0,
    args: [],
    steps: 0,
    exited: false,
    returned: false,
  };
}

function stripComment(line: string): string {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "\\" && !inSingle && i + 1 < line.length) {
      i++;
      continue;
    }
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle) inDouble = !inDouble;
    else if (ch === "#" && !inSingle && !inDouble) {
      if (i === 0 || /\s/.test(line[i - 1])) {
        return line.slice(0, i);
      }
    }
  }
  return line;
}

interface Token {
  value: string;
  quoted: boolean;
  singleQuoted: boolean;
}

function expandString(raw: string, state: ShellState): string {
  let result = "";
  for (let i = 0; i < raw.length; i++) {
    if (raw[i] === "\\" && i + 1 < raw.length) {
      result += raw[i + 1];
      i++;
      continue;
    }
    if (raw[i] === "$") {
      // Arithmetic $(( ... ))
      if (raw[i + 1] === "(" && raw[i + 2] === "(") {
        const end = raw.indexOf("))", i + 3);
        if (end !== -1) {
          const expr = raw.slice(i + 3, end).trim();
          const val = evalArithmetic(expr, state);
          result += String(val);
          i = end + 1;
          continue;
        }
      }
      // Command substitution $( ... )
      if (raw[i + 1] === "(") {
        let depth = 1;
        let j = i + 2;
        while (j < raw.length && depth > 0) {
          if (raw[j] === "(") depth++;
          else if (raw[j] === ")") depth--;
          j++;
        }
        if (depth === 0) {
          const innerCmd = raw.slice(i + 2, j - 1);
          const subOut = execLine(innerCmd, state);
          result += subOut.stdout.replace(/\n+$/, "");
          i = j - 1;
          continue;
        }
      }
      // ${VAR}
      if (raw[i + 1] === "{") {
        const close = raw.indexOf("}", i + 2);
        if (close !== -1) {
          const expr = raw.slice(i + 2, close);
          if (expr.includes(":-")) {
            const [name, fallback] = expr.split(":-");
            const val = lookupVar(name, state);
            result += val ? val : expandString(fallback, state);
          } else {
            result += lookupVar(expr, state);
          }
          i = close;
          continue;
        }
      }
      // Special vars: $?, $#, $@, $*, $1..$9
      const next = raw[i + 1];
      if (next === "?") {
        result += String(state.lastExitCode);
        i++;
        continue;
      }
      if (next === "#") {
        result += String(state.args.length);
        i++;
        continue;
      }
      if (next === "@" || next === "*") {
        result += state.args.join(" ");
        i++;
        continue;
      }
      if (next && /[0-9]/.test(next)) {
        const idx = Number(next) - 1;
        result += idx >= 0 ? (state.args[idx] ?? "") : "script.sh";
        i++;
        continue;
      }
      const m = raw.slice(i + 1).match(/^([A-Za-z_][A-Za-z0-9_]*)/);
      if (m) {
        result += lookupVar(m[1], state);
        i += m[1].length;
        continue;
      }
    }
    result += raw[i];
  }
  return result;
}

function lookupVar(name: string, state: ShellState): string {
  if (name === "PWD") return state.cwd;
  if (name === "?") return String(state.lastExitCode);
  return state.env[name] ?? "";
}

function evalArithmetic(expr: string, state: ShellState): number {
  const replaced = expr.replace(/\b([A-Za-z_][A-Za-z0-9_]*)\b/g, (_, name) => {
    const v = Number(lookupVar(name, state));
    return Number.isNaN(v) ? "0" : String(v);
  });
  if (!/^[0-9+\-*/%()\s]+$/.test(replaced)) return 0;
  try {
    const fn = new Function(`return (${replaced});`);
    const v = Number(fn());
    return Number.isFinite(v) ? Math.trunc(v) : 0;
  } catch {
    return 0;
  }
}

function tokenizeCommand(cmdStr: string, state: ShellState): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < cmdStr.length) {
    while (i < cmdStr.length && /\s/.test(cmdStr[i])) i++;
    if (i >= cmdStr.length) break;

    // Redirection operators
    if (cmdStr.slice(i, i + 11) === "2>/dev/null") {
      tokens.push({ value: "2>/dev/null", quoted: false, singleQuoted: false });
      i += 11;
      continue;
    }
    if (cmdStr[i] === ">" && cmdStr[i + 1] === ">") {
      tokens.push({ value: ">>", quoted: false, singleQuoted: false });
      i += 2;
      continue;
    }
    if (cmdStr[i] === ">") {
      tokens.push({ value: ">", quoted: false, singleQuoted: false });
      i += 1;
      continue;
    }

    let val = "";
    let quoted = false;
    let singleQuoted = false;

    while (i < cmdStr.length && !/\s/.test(cmdStr[i])) {
      const ch = cmdStr[i];
      if (ch === ">" && !quoted) break;

      if (ch === "'") {
        quoted = true;
        singleQuoted = true;
        i++;
        while (i < cmdStr.length && cmdStr[i] !== "'") {
          val += cmdStr[i++];
        }
        if (i < cmdStr.length) i++;
      } else if (ch === '"') {
        quoted = true;
        i++;
        let buf = "";
        let cmdSubDepth = 0;
        while (i < cmdStr.length && (cmdStr[i] !== '"' || cmdSubDepth > 0)) {
          if (cmdStr[i] === "$" && cmdStr[i + 1] === "(") {
            cmdSubDepth++;
            buf += "$(";
            i += 2;
            continue;
          }
          if (cmdStr[i] === ")" && cmdSubDepth > 0) {
            cmdSubDepth--;
            buf += ")";
            i++;
            continue;
          }
          if (cmdStr[i] === "\\" && i + 1 < cmdStr.length && ['"', "$", "\\"].includes(cmdStr[i + 1])) {
            buf += cmdStr[i] + cmdStr[i + 1];
            i += 2;
          } else {
            buf += cmdStr[i++];
          }
        }
        if (i < cmdStr.length) i++;
        val += expandString(buf, state);
      } else if (ch === "$" && cmdStr[i + 1] === "(") {
        // Keep $(...) intact for expansion
        let depth = 1;
        let j = i + 2;
        while (j < cmdStr.length && depth > 0) {
          if (cmdStr[j] === "(") depth++;
          else if (cmdStr[j] === ")") depth--;
          j++;
        }
        val += expandString(cmdStr.slice(i, j), state);
        i = j;
      } else {
        let buf = "";
        while (
          i < cmdStr.length &&
          !/\s/.test(cmdStr[i]) &&
          cmdStr[i] !== "'" &&
          cmdStr[i] !== '"' &&
          cmdStr[i] !== ">" &&
          !(cmdStr[i] === "$" && cmdStr[i + 1] === "(")
        ) {
          if (cmdStr[i] === "\\" && i + 1 < cmdStr.length) {
            buf += cmdStr[i] + cmdStr[i + 1];
            i += 2;
          } else {
            buf += cmdStr[i++];
          }
        }
        val += expandString(buf, state);
      }
    }

    tokens.push({ value: val, quoted, singleQuoted });
  }

  // Glob expansion for unquoted tokens containing * or ?
  const expanded: Token[] = [];
  for (const tok of tokens) {
    if (
      !tok.quoted &&
      (tok.value.includes("*") || tok.value.includes("?")) &&
      tok.value !== ">" &&
      tok.value !== ">>"
    ) {
      const hasSlash = tok.value.includes("/");
      const dirPart = hasSlash ? tok.value.slice(0, tok.value.lastIndexOf("/")) || "/" : ".";
      const patPart = hasSlash ? tok.value.slice(tok.value.lastIndexOf("/") + 1) : tok.value;
      const absDir = normalizePath(state.cwd, dirPart);
      const regex = globToRegex(patPart);
      const children = listChildren(state.fs, absDir).filter(
        (name) => (patPart.startsWith(".") || !name.startsWith(".")) && regex.test(name)
      );
      if (children.length > 0) {
        for (const child of children) {
          const matched = hasSlash ? `${dirPart === "/" ? "" : dirPart}/${child}` : child;
          expanded.push({ value: matched, quoted: false, singleQuoted: false });
        }
        continue;
      }
    }
    expanded.push(tok);
  }

  return expanded;
}

function splitTopLevel(input: string, separators: string[]): { parts: string[]; ops: string[] } {
  const parts: string[] = [];
  const ops: string[] = [];
  let cur = "";
  let inSingle = false;
  let inDouble = false;
  let parenDepth = 0;

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === "\\" && !inSingle && i + 1 < input.length) {
      cur += ch + input[i + 1];
      i++;
      continue;
    }
    if (ch === "'" && !inDouble) {
      inSingle = !inSingle;
      cur += ch;
      continue;
    }
    if (ch === '"' && !inSingle) {
      inDouble = !inDouble;
      cur += ch;
      continue;
    }
    if (!inSingle && !inDouble) {
      if (ch === "(") parenDepth++;
      else if (ch === ")" && parenDepth > 0) parenDepth--;
    }

    if (!inSingle && !inDouble && parenDepth === 0) {
      let matchedOp = "";
      for (const sep of separators) {
        if (input.startsWith(sep, i)) {
          // Avoid matching single '|' when '||' is present if only '|' is checked
          if (sep === "|" && input[i + 1] === "|") continue;
          matchedOp = sep;
          break;
        }
      }
      if (matchedOp) {
        parts.push(cur.trim());
        ops.push(matchedOp);
        cur = "";
        i += matchedOp.length - 1;
        continue;
      }
    }
    cur += ch;
  }
  parts.push(cur.trim());
  return { parts, ops };
}

function runSingleCommand(
  rawCmd: string,
  stdin: string,
  state: ShellState
): BashExecResult {
  state.steps++;
  if (state.steps > MAX_STEPS) {
    return { stdout: "", stderr: "Erro: limite máximo de passos excedido (possível loop infinito).", code: 1 };
  }

  const tokens = tokenizeCommand(rawCmd, state);
  if (tokens.length === 0) return { stdout: "", stderr: "", code: 0 };

  // Handle redirections
  let redirectOut: { path: string; append: boolean } | null = null;
  let suppressErr = false;
  const args: string[] = [];

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i].value;
    if (t === "2>/dev/null" && !tokens[i].quoted) {
      suppressErr = true;
    } else if ((t === ">" || t === ">>") && !tokens[i].quoted && i + 1 < tokens.length) {
      redirectOut = { path: tokens[i + 1].value, append: t === ">>" };
      i++;
    } else {
      args.push(t);
    }
  }

  if (args.length === 0) return { stdout: "", stderr: "", code: 0 };

  // Variable assignment without command: VAR=value
  if (args.length === 1 && !tokens[0].singleQuoted && /^[A-Za-z_][A-Za-z0-9_]*=/.test(args[0])) {
    const eq = args[0].indexOf("=");
    const key = args[0].slice(0, eq);
    const val = args[0].slice(eq + 1);
    state.env[key] = val;
    return { stdout: "", stderr: "", code: 0 };
  }

  const cmd = args[0];
  const rest = args.slice(1);
  let res = executeBuiltin(cmd, rest, stdin, state);

  if (suppressErr) {
    res = { ...res, stderr: "" };
  }

  if (redirectOut) {
    const abs = normalizePath(state.cwd, redirectOut.path);
    ensureDir(state.fs, parentPath(abs));
    const existing = state.fs.get(abs);
    const prev = redirectOut.append && existing?.type === "file" ? existing.content : "";
    state.fs.set(abs, {
      type: "file",
      content: prev + res.stdout,
      mode: existing?.mode ?? 0o644,
    });
    res = { stdout: "", stderr: res.stderr, code: res.code };
  }

  state.lastExitCode = res.code;
  return res;
}

function readInputFiles(files: string[], stdin: string, state: ShellState): { content: string; stderr: string; code: number } {
  if (files.length === 0) {
    return { content: stdin, stderr: "", code: 0 };
  }
  const chunks: string[] = [];
  const errs: string[] = [];
  let code = 0;
  for (const f of files) {
    const abs = normalizePath(state.cwd, f);
    const node = state.fs.get(abs);
    if (!node) {
      errs.push(`${f}: Arquivo ou diretório inexistente`);
      code = 1;
    } else if (node.type === "dir") {
      errs.push(`${f}: É um diretório`);
      code = 1;
    } else {
      chunks.push(node.content);
    }
  }
  return { content: chunks.join(""), stderr: errs.join("\n"), code };
}

function executeBuiltin(
  cmd: string,
  args: string[],
  stdin: string,
  state: ShellState
): BashExecResult {
  // User-defined function
  if (state.functions[cmd]) {
    const prevArgs = state.args;
    state.args = args;
    state.returned = false;
    const res = execBlock(state.functions[cmd], state);
    state.returned = false;
    state.args = prevArgs;
    return res;
  }

  switch (cmd) {
    case "echo": {
      let noNewline = false;
      let interpretEscapes = false;
      let idx = 0;
      while (idx < args.length && /^-[ne]+$/.test(args[idx])) {
        if (args[idx].includes("n")) noNewline = true;
        if (args[idx].includes("e")) interpretEscapes = true;
        idx++;
      }
      let text = args.slice(idx).join(" ");
      if (interpretEscapes) {
        text = text.replace(/\\n/g, "\n").replace(/\\t/g, "\t");
      }
      return { stdout: noNewline ? text : `${text}\n`, stderr: "", code: 0 };
    }

    case "printf": {
      const fmt = args[0] ?? "";
      let argIdx = 1;
      const out = fmt
        .replace(/\\n/g, "\n")
        .replace(/\\t/g, "\t")
        .replace(/%[sd]/g, (m) => {
          const val = args[argIdx++] ?? "";
          return m === "%d" ? String(Number(val) || 0) : val;
        });
      return { stdout: out, stderr: "", code: 0 };
    }

    case "pwd":
      return { stdout: `${state.cwd}\n`, stderr: "", code: 0 };

    case "whoami":
      return { stdout: `${state.env.USER || "dev"}\n`, stderr: "", code: 0 };

    case "id":
      return { stdout: "uid=1000(dev) gid=1000(dev) groups=1000(dev)\n", stderr: "", code: 0 };

    case "uname":
      return {
        stdout: args.includes("-a")
          ? "Linux formacao-sandbox 6.6.0-virtual x86_64 GNU/Linux\n"
          : "Linux\n",
        stderr: "",
        code: 0,
      };

    case "true":
      return { stdout: "", stderr: "", code: 0 };

    case "false":
      return { stdout: "", stderr: "", code: 1 };

    case "exit": {
      const code = Number(args[0] ?? 0) || 0;
      state.exited = true;
      return { stdout: "", stderr: "", code };
    }

    case "return": {
      const code = Number(args[0] ?? 0) || 0;
      state.returned = true;
      return { stdout: "", stderr: "", code };
    }

    case "export":
    case "local": {
      for (const a of args) {
        const eq = a.indexOf("=");
        if (eq !== -1) {
          const k = a.slice(0, eq);
          const v = a.slice(eq + 1);
          state.env[k] = v;
          if (cmd === "export") state.exported.add(k);
        } else if (cmd === "export") {
          state.exported.add(a);
        }
      }
      return { stdout: "", stderr: "", code: 0 };
    }

    case "unset": {
      for (const a of args) {
        delete state.env[a];
        state.exported.delete(a);
      }
      return { stdout: "", stderr: "", code: 0 };
    }

    case "env": {
      const lines = [...state.exported]
        .filter((k) => state.env[k] !== undefined)
        .sort()
        .map((k) => `${k}=${state.env[k]}`);
      return { stdout: lines.join("\n") + "\n", stderr: "", code: 0 };
    }

    case "cd": {
      const target = normalizePath(state.cwd, args[0] ?? "~");
      const node = state.fs.get(target);
      if (!node || node.type !== "dir") {
        return { stdout: "", stderr: `cd: ${args[0] ?? "~"}: Diretório inexistente\n`, code: 1 };
      }
      state.cwd = target;
      return { stdout: "", stderr: "", code: 0 };
    }

    case "mkdir": {
      const recursive = args.includes("-p");
      const targets = args.filter((a) => !a.startsWith("-"));
      for (const t of targets) {
        const abs = normalizePath(state.cwd, t);
        if (recursive) {
          ensureDir(state.fs, abs);
        } else {
          const p = parentPath(abs);
          if (!state.fs.has(p)) {
            return { stdout: "", stderr: `mkdir: não foi possível criar '${t}': Diretório pai inexistente\n`, code: 1 };
          }
          state.fs.set(abs, { type: "dir", content: "", mode: 0o755 });
        }
      }
      return { stdout: "", stderr: "", code: 0 };
    }

    case "touch": {
      for (const t of args.filter((a) => !a.startsWith("-"))) {
        const abs = normalizePath(state.cwd, t);
        const p = parentPath(abs);
        if (!state.fs.has(p)) {
          return { stdout: "", stderr: `touch: não foi possível criar '${t}': Diretório inexistente\n`, code: 1 };
        }
        if (!state.fs.has(abs)) {
          state.fs.set(abs, { type: "file", content: "", mode: 0o644 });
        }
      }
      return { stdout: "", stderr: "", code: 0 };
    }

    case "ls": {
      let showAll = false;
      let longFmt = false;
      const targets: string[] = [];
      for (const a of args) {
        if (a.startsWith("-") && a.length > 1) {
          if (a.includes("a")) showAll = true;
          if (a.includes("l")) longFmt = true;
        } else {
          targets.push(a);
        }
      }
      const target = normalizePath(state.cwd, targets[0] ?? ".");
      const node = state.fs.get(target);
      if (!node) {
        return { stdout: "", stderr: `ls: não foi possível acessar '${targets[0]}': Arquivo ou diretório inexistente\n`, code: 1 };
      }
      if (node.type === "file") {
        const name = targets[0] ?? baseName(target);
        const line = longFmt
          ? `${formatMode("file", node.mode)} dev dev ${node.content.length} ${name}`
          : name;
        return { stdout: `${line}\n`, stderr: "", code: 0 };
      }
      const children = listChildren(state.fs, target).filter((n) => showAll || !n.startsWith("."));
      if (children.length === 0) return { stdout: "", stderr: "", code: 0 };
      const lines = children.map((name) => {
        const full = target === "/" ? `/${name}` : `${target}/${name}`;
        const child = state.fs.get(full)!;
        if (longFmt) {
          const size = child.type === "file" ? child.content.length : 4096;
          return `${formatMode(child.type, child.mode)} dev dev ${size} ${name}`;
        }
        return name;
      });
      return { stdout: lines.join("\n") + "\n", stderr: "", code: 0 };
    }

    case "cp": {
      const recursive = args.some((a) => a === "-r" || a === "-R" || a === "-rf");
      const paths = args.filter((a) => !a.startsWith("-"));
      if (paths.length < 2) return { stdout: "", stderr: "cp: faltando destino\n", code: 1 };
      const src = normalizePath(state.cwd, paths[0]);
      let dst = normalizePath(state.cwd, paths[1]);
      const srcNode = state.fs.get(src);
      if (!srcNode) return { stdout: "", stderr: `cp: '${paths[0]}': Arquivo inexistente\n`, code: 1 };
      const dstNode = state.fs.get(dst);
      if (dstNode?.type === "dir") {
        dst = normalizePath(dst, baseName(src));
      }
      if (srcNode.type === "file") {
        ensureDir(state.fs, parentPath(dst));
        state.fs.set(dst, { ...srcNode });
        return { stdout: "", stderr: "", code: 0 };
      }
      if (!recursive) {
        return { stdout: "", stderr: `cp: -r não especificado; omitindo diretório '${paths[0]}'\n`, code: 1 };
      }
      const prefix = `${src}/`;
      state.fs.set(dst, { ...srcNode });
      for (const [k, v] of [...state.fs.entries()]) {
        if (k.startsWith(prefix)) {
          state.fs.set(`${dst}/${k.slice(prefix.length)}`, { ...v });
        }
      }
      return { stdout: "", stderr: "", code: 0 };
    }

    case "mv": {
      const paths = args.filter((a) => !a.startsWith("-"));
      if (paths.length < 2) return { stdout: "", stderr: "mv: faltando destino\n", code: 1 };
      const src = normalizePath(state.cwd, paths[0]);
      let dst = normalizePath(state.cwd, paths[1]);
      const srcNode = state.fs.get(src);
      if (!srcNode) return { stdout: "", stderr: `mv: '${paths[0]}': Arquivo inexistente\n`, code: 1 };
      const dstNode = state.fs.get(dst);
      if (dstNode?.type === "dir") {
        dst = normalizePath(dst, baseName(src));
      }
      ensureDir(state.fs, parentPath(dst));
      if (srcNode.type === "file") {
        state.fs.set(dst, srcNode);
        state.fs.delete(src);
      } else {
        const prefix = `${src}/`;
        state.fs.set(dst, srcNode);
        state.fs.delete(src);
        for (const [k, v] of [...state.fs.entries()]) {
          if (k.startsWith(prefix)) {
            state.fs.set(`${dst}/${k.slice(prefix.length)}`, v);
            state.fs.delete(k);
          }
        }
      }
      return { stdout: "", stderr: "", code: 0 };
    }

    case "rm": {
      const recursive = args.some((a) => a.startsWith("-") && (a.includes("r") || a.includes("R")));
      const force = args.some((a) => a.startsWith("-") && a.includes("f"));
      const targets = args.filter((a) => !a.startsWith("-"));
      for (const t of targets) {
        const abs = normalizePath(state.cwd, t);
        const node = state.fs.get(abs);
        if (!node) {
          if (force) continue;
          return { stdout: "", stderr: `rm: não foi possível remover '${t}': Arquivo inexistente\n`, code: 1 };
        }
        if (node.type === "dir" && !recursive) {
          return { stdout: "", stderr: `rm: não foi possível remover '${t}': É um diretório\n`, code: 1 };
        }
        state.fs.delete(abs);
        if (node.type === "dir") {
          const prefix = `${abs}/`;
          for (const k of [...state.fs.keys()]) {
            if (k.startsWith(prefix)) state.fs.delete(k);
          }
        }
      }
      return { stdout: "", stderr: "", code: 0 };
    }

    case "cat": {
      const numbered = args.includes("-n");
      const files = args.filter((a) => !a.startsWith("-"));
      const { content, stderr, code } = readInputFiles(files, stdin, state);
      if (code !== 0) return { stdout: "", stderr: stderr + "\n", code };
      if (!numbered) return { stdout: content, stderr: "", code: 0 };
      const lines = content.replace(/\n$/, "").split("\n");
      const out = lines.map((l, idx) => `${idx + 1}\t${l}`).join("\n") + "\n";
      return { stdout: out, stderr: "", code: 0 };
    }

    case "head":
    case "tail": {
      let n = 10;
      const files: string[] = [];
      for (let i = 0; i < args.length; i++) {
        if (args[i] === "-n" && i + 1 < args.length) {
          n = Number(args[++i]) || 10;
        } else if (/^-\d+$/.test(args[i])) {
          n = Number(args[i].slice(1)) || 10;
        } else {
          files.push(args[i]);
        }
      }
      const { content, stderr, code } = readInputFiles(files, stdin, state);
      if (code !== 0) return { stdout: "", stderr: stderr + "\n", code };
      const lines = content.replace(/\n$/, "").split("\n");
      const sliced = cmd === "head" ? lines.slice(0, n) : lines.slice(-n);
      return { stdout: sliced.join("\n") + (sliced.length ? "\n" : ""), stderr: "", code: 0 };
    }

    case "wc": {
      const flags = args.filter((a) => a.startsWith("-")).join("");
      const files = args.filter((a) => !a.startsWith("-"));
      const { content, stderr, code } = readInputFiles(files, stdin, state);
      if (code !== 0) return { stdout: "", stderr: stderr + "\n", code };
      const lines = content ? content.split("\n").length - (content.endsWith("\n") ? 1 : 0) : 0;
      const words = content.trim() ? content.trim().split(/\s+/).length : 0;
      const bytes = content.length;
      if (flags.includes("l")) return { stdout: `${lines}\n`, stderr: "", code: 0 };
      if (flags.includes("w")) return { stdout: `${words}\n`, stderr: "", code: 0 };
      if (flags.includes("c")) return { stdout: `${bytes}\n`, stderr: "", code: 0 };
      return { stdout: `${lines} ${words} ${bytes}\n`, stderr: "", code: 0 };
    }

    case "grep": {
      let ignoreCase = false;
      let invert = false;
      let showLineNum = false;
      let countOnly = false;
      let onlyMatching = false;
      let recursive = false;
      let filesOnly = false;
      const positional: string[] = [];

      for (const a of args) {
        if (a.startsWith("-") && a.length > 1) {
          if (a.includes("i")) ignoreCase = true;
          if (a.includes("v")) invert = true;
          if (a.includes("n")) showLineNum = true;
          if (a.includes("c")) countOnly = true;
          if (a.includes("o")) onlyMatching = true;
          if (a.includes("r") || a.includes("R")) recursive = true;
          if (a.includes("l")) filesOnly = true;
        } else {
          positional.push(a);
        }
      }

      if (positional.length === 0) {
        return { stdout: "", stderr: "grep: padrão obrigatório\n", code: 2 };
      }

      const pattern = positional[0];
      const files = positional.slice(1);
      let regex: RegExp;
      try {
        regex = new RegExp(pattern, ignoreCase ? "gi" : "g");
      } catch {
        return { stdout: "", stderr: `grep: regex inválido '${pattern}'\n`, code: 2 };
      }

      const targets: { label: string; content: string }[] = [];
      if (files.length === 0) {
        targets.push({ label: "", content: stdin });
      } else {
        for (const f of files) {
          const abs = normalizePath(state.cwd, f);
          const node = state.fs.get(abs);
          if (!node) {
            return { stdout: "", stderr: `grep: ${f}: Arquivo inexistente\n`, code: 2 };
          }
          if (node.type === "dir") {
            if (!recursive) {
              return { stdout: "", stderr: `grep: ${f}: É um diretório\n`, code: 2 };
            }
            const prefix = abs === "/" ? "/" : `${abs}/`;
            const sortedKeys = [...state.fs.keys()]
              .filter((k) => k.startsWith(prefix) && state.fs.get(k)?.type === "file")
              .sort();
            for (const k of sortedKeys) {
              const rel = f === "." ? k.slice(state.cwd.length + 1) : `${f.replace(/\/$/, "")}/${k.slice(prefix.length)}`;
              targets.push({ label: rel, content: state.fs.get(k)!.content });
            }
          } else {
            targets.push({ label: f, content: node.content });
          }
        }
      }

      const showPrefix = targets.length > 1 || recursive;
      const outLines: string[] = [];
      let totalMatches = 0;

      for (const t of targets) {
        const lines = t.content.replace(/\n$/, "").split("\n");
        let fileMatches = 0;
        for (let idx = 0; idx < lines.length; idx++) {
          const line = lines[idx];
          if (!line && t.content === "") continue;
          regex.lastIndex = 0;
          const matched = regex.test(line);
          const keep = invert ? !matched : matched;
          if (!keep) continue;

          fileMatches++;
          totalMatches++;
          if (countOnly || filesOnly) continue;

          const prefix =
            (showPrefix && t.label ? `${t.label}:` : "") +
            (showLineNum ? `${idx + 1}:` : "");

          if (onlyMatching && !invert) {
            regex.lastIndex = 0;
            const matches = line.match(regex) ?? [];
            for (const m of matches) outLines.push(`${prefix}${m}`);
          } else {
            outLines.push(`${prefix}${line}`);
          }
        }

        if (filesOnly && fileMatches > 0) {
          outLines.push(t.label);
        } else if (countOnly) {
          outLines.push(showPrefix && t.label ? `${t.label}:${fileMatches}` : String(fileMatches));
        }
      }

      return {
        stdout: outLines.length ? outLines.join("\n") + "\n" : "",
        stderr: "",
        code: totalMatches > 0 ? 0 : 1,
      };
    }

    case "cut": {
      let delim = "\t";
      let fieldsSpec = "1";
      const files: string[] = [];
      for (let i = 0; i < args.length; i++) {
        if (args[i] === "-d" && i + 1 < args.length) delim = args[++i];
        else if (args[i].startsWith("-d") && args[i].length > 2) delim = args[i].slice(2);
        else if (args[i] === "-f" && i + 1 < args.length) fieldsSpec = args[++i];
        else if (args[i].startsWith("-f") && args[i].length > 2) fieldsSpec = args[i].slice(2);
        else files.push(args[i]);
      }
      const { content, stderr, code } = readInputFiles(files, stdin, state);
      if (code !== 0) return { stdout: "", stderr: stderr + "\n", code };

      const indices: number[] = [];
      for (const part of fieldsSpec.split(",")) {
        if (part.includes("-")) {
          const [a, b] = part.split("-").map(Number);
          for (let k = a; k <= b; k++) indices.push(k - 1);
        } else {
          indices.push(Number(part) - 1);
        }
      }

      const lines = content.replace(/\n$/, "").split("\n");
      const out = lines.map((line) => {
        const cols = line.split(delim);
        return indices.map((idx) => cols[idx] ?? "").join(delim);
      });
      return { stdout: out.join("\n") + "\n", stderr: "", code: 0 };
    }

    case "tr": {
      const del = args.includes("-d");
      const sets = args.filter((a) => !a.startsWith("-"));
      const expandSet = (s: string) =>
        s
          .replace(/\[:lower:\]/g, "abcdefghijklmnopqrstuvwxyz")
          .replace(/\[:upper:\]/g, "ABCDEFGHIJKLMNOPQRSTUVWXYZ")
          .replace(/a-z/g, "abcdefghijklmnopqrstuvwxyz")
          .replace(/A-Z/g, "ABCDEFGHIJKLMNOPQRSTUVWXYZ")
          .replace(/0-9/g, "0123456789");
      const set1 = expandSet(sets[0] ?? "");
      const set2 = expandSet(sets[1] ?? "");

      if (del) {
        const out = [...stdin].filter((ch) => !set1.includes(ch)).join("");
        return { stdout: out, stderr: "", code: 0 };
      }
      const out = [...stdin]
        .map((ch) => {
          const idx = set1.indexOf(ch);
          if (idx === -1) return ch;
          return set2[Math.min(idx, set2.length - 1)] ?? ch;
        })
        .join("");
      return { stdout: out, stderr: "", code: 0 };
    }

    case "sort": {
      let reverse = false;
      let numeric = false;
      let unique = false;
      let keyCol = 0;
      const files: string[] = [];
      for (let i = 0; i < args.length; i++) {
        const a = args[i];
        if (a === "-k" && i + 1 < args.length) {
          keyCol = Number(args[++i].split(",")[0]) || 0;
        } else if (a.startsWith("-")) {
          if (a.includes("r")) reverse = true;
          if (a.includes("n")) numeric = true;
          if (a.includes("u")) unique = true;
        } else {
          files.push(a);
        }
      }
      const { content, stderr, code } = readInputFiles(files, stdin, state);
      if (code !== 0) return { stdout: "", stderr: stderr + "\n", code };
      let lines = content ? content.replace(/\n$/, "").split("\n") : [];
      const extractKey = (l: string) =>
        keyCol > 0 ? (l.trim().split(/\s+/)[keyCol - 1] ?? "") : l;
      lines.sort((a, b) => {
        const ka = extractKey(a);
        const kb = extractKey(b);
        const cmp = numeric
          ? (parseFloat(ka) || 0) - (parseFloat(kb) || 0)
          : ka.localeCompare(kb);
        return reverse ? -cmp : cmp;
      });
      if (unique) lines = [...new Set(lines)];
      return { stdout: lines.length ? lines.join("\n") + "\n" : "", stderr: "", code: 0 };
    }

    case "uniq": {
      const count = args.includes("-c");
      const files = args.filter((a) => !a.startsWith("-"));
      const { content, stderr, code } = readInputFiles(files, stdin, state);
      if (code !== 0) return { stdout: "", stderr: stderr + "\n", code };
      const lines = content ? content.replace(/\n$/, "").split("\n") : [];
      const groups: { line: string; n: number }[] = [];
      for (const l of lines) {
        const last = groups[groups.length - 1];
        if (last && last.line === l) last.n++;
        else groups.push({ line: l, n: 1 });
      }
      const out = groups.map((g) => (count ? `${g.n} ${g.line}` : g.line));
      return { stdout: out.length ? out.join("\n") + "\n" : "", stderr: "", code: 0 };
    }

    case "sed": {
      const quiet = args.includes("-n");
      const positional = args.filter((a) => a !== "-n" && a !== "-e" && a !== "-E");
      const expr = positional[0] ?? "";
      const files = positional.slice(1);
      const { content, stderr, code } = readInputFiles(files, stdin, state);
      if (code !== 0) return { stdout: "", stderr: stderr + "\n", code };

      const lines = content.replace(/\n$/, "").split("\n");
      // Substitution s/pat/rep/flags or s|pat|rep|flags
      if (expr.startsWith("s") && expr.length > 3) {
        const sep = expr[1];
        const parts = expr.slice(2).split(sep);
        const pat = parts[0] ?? "";
        const rep = parts[1] ?? "";
        const flags = parts[2] ?? "";
        const re = new RegExp(pat, (flags.includes("g") ? "g" : "") + (flags.includes("i") ? "i" : ""));
        const out = lines.map((l) => l.replace(re, rep));
        return { stdout: out.join("\n") + "\n", stderr: "", code: 0 };
      }
      // Line print e.g. 2p or 1,3p
      const rangeP = expr.match(/^(\d+)(?:,(\d+))?p$/);
      if (rangeP) {
        const start = Number(rangeP[1]) - 1;
        const end = rangeP[2] ? Number(rangeP[2]) : start + 1;
        const out = lines.slice(start, end);
        return { stdout: out.join("\n") + "\n", stderr: "", code: 0 };
      }
      // Delete matching /pat/d
      const delMatch = expr.match(/^\/(.+)\/d$/);
      if (delMatch) {
        const re = new RegExp(delMatch[1]);
        const out = lines.filter((l) => !re.test(l));
        return { stdout: out.join("\n") + "\n", stderr: "", code: 0 };
      }
      return { stdout: quiet ? "" : content, stderr: "", code: 0 };
    }

    case "awk": {
      let sep: string | RegExp = /\s+/;
      const positional: string[] = [];
      for (let i = 0; i < args.length; i++) {
        if (args[i] === "-F" && i + 1 < args.length) sep = args[++i];
        else if (args[i].startsWith("-F") && args[i].length > 2) sep = args[i].slice(2);
        else positional.push(args[i]);
      }
      const prog = (positional[0] ?? "").trim();
      const files = positional.slice(1);
      const { content, stderr, code } = readInputFiles(files, stdin, state);
      if (code !== 0) return { stdout: "", stderr: stderr + "\n", code };

      const lines = content ? content.replace(/\n$/, "").split("\n") : [];
      const outLines: string[] = [];

      // Pattern 1: sum aggregator e.g. {sum += $2} END {print sum}
      const sumMatch = prog.match(/\{?\s*(\w+)\s*\+=\s*\$(\d+)\s*\}?\s*END\s*\{\s*print\s+(.*?)\s*\}/);
      if (sumMatch) {
        const colIdx = Number(sumMatch[2]) - 1;
        let total = 0;
        for (const l of lines) {
          const cols = typeof sep === "string" ? l.split(sep) : l.trim().split(sep);
          total += parseFloat(cols[colIdx] ?? "0") || 0;
        }
        const printArg = sumMatch[3];
        const formatted = printArg
          .split(",")
          .map((p) => {
            const trimmed = p.trim();
            if (trimmed === sumMatch[1]) return String(total);
            return trimmed.replace(/^["']|["']$/g, "");
          })
          .join(" ");
        return { stdout: `${formatted}\n`, stderr: "", code: 0 };
      }

      // Pattern 2: optional condition + {print ...}
      const condPrint = prog.match(/^(?:\/([^/]+)\/\s*|NR\s*([><=!]+)\s*(\d+)\s*)?\{\s*print(?:\s+(.*))?\s*\}$/);
      if (condPrint) {
        const regexCond = condPrint[1] ? new RegExp(condPrint[1]) : null;
        const nrOp = condPrint[2];
        const nrVal = condPrint[3] ? Number(condPrint[3]) : null;
        const printExpr = (condPrint[4] ?? "$0").trim();

        for (let idx = 0; idx < lines.length; idx++) {
          const line = lines[idx];
          const nr = idx + 1;
          if (regexCond && !regexCond.test(line)) continue;
          if (nrOp && nrVal !== null) {
            if (nrOp === ">" && !(nr > nrVal)) continue;
            if (nrOp === ">=" && !(nr >= nrVal)) continue;
            if (nrOp === "<" && !(nr < nrVal)) continue;
            if (nrOp === "==" && !(nr === nrVal)) continue;
            if (nrOp === "!=" && !(nr !== nrVal)) continue;
          }

          const cols = typeof sep === "string" ? line.split(sep) : line.trim().split(sep);
          const parts = printExpr.split(",").map((part) => {
            const p = part.trim();
            if (p === "$0") return line;
            if (p === "NR") return String(nr);
            if (p === "NF") return String(cols.length);
            if (p === "$NF") return cols[cols.length - 1] ?? "";
            const m = p.match(/^\$(\d+)$/);
            if (m) return cols[Number(m[1]) - 1] ?? "";
            return p.replace(/^["']|["']$/g, "");
          });
          outLines.push(parts.join(" "));
        }
        return { stdout: outLines.length ? outLines.join("\n") + "\n" : "", stderr: "", code: 0 };
      }

      return { stdout: "", stderr: `awk: expressão não suportada neste simulador: ${prog}\n`, code: 1 };
    }

    case "find": {
      const rootArg = args[0] && !args[0].startsWith("-") ? args[0] : ".";
      let namePat: RegExp | null = null;
      let typeFilter: "f" | "d" | null = null;
      for (let i = 0; i < args.length; i++) {
        if ((args[i] === "-name" || args[i] === "-iname") && i + 1 < args.length) {
          const pat = args[++i];
          const re = globToRegex(pat);
          namePat = args[i - 1] === "-iname" ? new RegExp(re.source, "i") : re;
        } else if (args[i] === "-type" && i + 1 < args.length) {
          const t = args[++i];
          if (t === "f" || t === "d") typeFilter = t;
        }
      }
      const absRoot = normalizePath(state.cwd, rootArg);
      const prefix = absRoot === "/" ? "/" : `${absRoot}/`;
      const results: string[] = [];
      for (const [k, node] of [...state.fs.entries()].sort(([a], [b]) => a.localeCompare(b))) {
        if (k !== absRoot && !k.startsWith(prefix)) continue;
        if (typeFilter === "f" && node.type !== "file") continue;
        if (typeFilter === "d" && node.type !== "dir") continue;
        const name = baseName(k);
        if (namePat && !namePat.test(name)) continue;
        const rel =
          k === absRoot
            ? rootArg
            : `${rootArg.replace(/\/$/, "")}/${k.slice(prefix.length)}`;
        results.push(rel);
      }
      return { stdout: results.length ? results.join("\n") + "\n" : "", stderr: "", code: 0 };
    }

    case "chmod": {
      if (args.length < 2) return { stdout: "", stderr: "chmod: uso: chmod MODO ARQUIVO\n", code: 1 };
      const spec = args[0];
      for (const f of args.slice(1)) {
        const abs = normalizePath(state.cwd, f);
        const node = state.fs.get(abs);
        if (!node) return { stdout: "", stderr: `chmod: '${f}': Arquivo inexistente\n`, code: 1 };
        const nextMode = applyChmod(node.mode, spec);
        if (nextMode === null) return { stdout: "", stderr: `chmod: modo inválido '${spec}'\n`, code: 1 };
        node.mode = nextMode;
      }
      return { stdout: "", stderr: "", code: 0 };
    }

    case "stat": {
      let fmt = "%a %n";
      const files: string[] = [];
      for (let i = 0; i < args.length; i++) {
        if (args[i] === "-c" && i + 1 < args.length) fmt = args[++i];
        else files.push(args[i]);
      }
      const out: string[] = [];
      for (const f of files) {
        const abs = normalizePath(state.cwd, f);
        const node = state.fs.get(abs);
        if (!node) return { stdout: "", stderr: `stat: '${f}': Arquivo inexistente\n`, code: 1 };
        const oct = node.mode.toString(8).padStart(3, "0");
        const sym = formatMode(node.type, node.mode);
        out.push(fmt.replace(/%a/g, oct).replace(/%A/g, sym).replace(/%n/g, f));
      }
      return { stdout: out.join("\n") + "\n", stderr: "", code: 0 };
    }

    case "basename":
      return { stdout: `${baseName(args[0] ?? "")}\n`, stderr: "", code: 0 };

    case "dirname":
      return { stdout: `${parentPath(args[0] ?? ".")}\n`, stderr: "", code: 0 };

    case "seq": {
      const start = args.length >= 2 ? Number(args[0]) : 1;
      const end = args.length >= 2 ? Number(args[1]) : Number(args[0] ?? 1);
      const out: string[] = [];
      for (let n = start; n <= end && out.length < 200; n++) out.push(String(n));
      return { stdout: out.join("\n") + (out.length ? "\n" : ""), stderr: "", code: 0 };
    }

    case "jq": {
      let rawOutput = false;
      const positional: string[] = [];
      for (const a of args) {
        if (a === "-r") rawOutput = true;
        else positional.push(a);
      }
      const query = (positional[0] ?? ".").trim();
      const files = positional.slice(1);
      const { content, stderr, code } = readInputFiles(files, stdin, state);
      if (code !== 0) return { stdout: "", stderr: stderr + "\n", code };

      // Support NDJSON (one JSON object per line) or single JSON document
      const trimmed = content.trim();
      let docs: unknown[] = [];
      try {
        docs = [JSON.parse(trimmed)];
      } catch {
        const lines = trimmed.split("\n").filter(Boolean);
        try {
          docs = lines.map((l) => JSON.parse(l));
        } catch {
          return { stdout: "", stderr: "jq: JSON inválido\n", code: 1 };
        }
      }

      const evalJq = (val: unknown, expr: string): unknown[] => {
        const stages = expr.split("|").map((s) => s.trim());
        let cur: unknown[] = [val];
        for (const stage of stages) {
          const next: unknown[] = [];
          for (const item of cur) {
            if (stage === ".") {
              next.push(item);
            } else if (stage === ".[]") {
              if (Array.isArray(item)) next.push(...item);
            } else if (stage === "length") {
              if (Array.isArray(item) || typeof item === "string") next.push(item.length);
              else if (item && typeof item === "object") next.push(Object.keys(item).length);
            } else if (stage.startsWith("select(") && stage.endsWith(")")) {
              const cond = stage.slice(7, -1).trim();
              const m = cond.match(/^\.(\w+)\s*(==|!=)\s*"([^"]*)"$/);
              if (m && item && typeof item === "object") {
                const fieldVal = String((item as Record<string, unknown>)[m[1]] ?? "");
                const ok = m[2] === "==" ? fieldVal === m[3] : fieldVal !== m[3];
                if (ok) next.push(item);
              }
            } else if (stage.startsWith(".")) {
              const keys = stage.slice(1).split(".");
              let v: unknown = item;
              for (const k of keys) {
                if (v && typeof v === "object") v = (v as Record<string, unknown>)[k];
                else v = null;
              }
              next.push(v);
            }
          }
          cur = next;
        }
        return cur;
      };

      const outLines: string[] = [];
      for (const doc of docs) {
        for (const r of evalJq(doc, query)) {
          if (rawOutput && typeof r === "string") outLines.push(r);
          else outLines.push(JSON.stringify(r));
        }
      }
      return { stdout: outLines.length ? outLines.join("\n") + "\n" : "", stderr: "", code: 0 };
    }

    case "test":
    case "[": {
      const expr = cmd === "[" && args[args.length - 1] === "]" ? args.slice(0, -1) : args;
      const ok = evaluateTestExpr(expr, state);
      return { stdout: "", stderr: "", code: ok ? 0 : 1 };
    }

    default:
      return {
        stdout: "",
        stderr: `bash: ${cmd}: comando não encontrado no simulador\n`,
        code: 127,
      };
  }
}

function evaluateTestExpr(expr: string[], state: ShellState): boolean {
  if (expr.length === 0) return false;
  if (expr[0] === "!") return !evaluateTestExpr(expr.slice(1), state);

  if (expr.length === 2) {
    const [op, val] = expr;
    if (op === "-z") return val.length === 0;
    if (op === "-n") return val.length > 0;
    const abs = normalizePath(state.cwd, val);
    const node = state.fs.get(abs);
    if (op === "-e") return Boolean(node);
    if (op === "-f") return node?.type === "file";
    if (op === "-d") return node?.type === "dir";
    return false;
  }

  if (expr.length === 3) {
    const [a, op, b] = expr;
    switch (op) {
      case "=":
      case "==":
        return a === b;
      case "!=":
        return a !== b;
      case "-eq":
        return Number(a) === Number(b);
      case "-ne":
        return Number(a) !== Number(b);
      case "-gt":
        return Number(a) > Number(b);
      case "-ge":
        return Number(a) >= Number(b);
      case "-lt":
        return Number(a) < Number(b);
      case "-le":
        return Number(a) <= Number(b);
      default:
        return false;
    }
  }

  return expr[0].length > 0;
}

function execPipeline(segment: string, state: ShellState): BashExecResult {
  const { parts } = splitTopLevel(segment, ["|"]);
  let stdin = "";
  let stderrAcc = "";
  let lastCode = 0;

  for (const part of parts) {
    if (!part) continue;
    const res = runSingleCommand(part, stdin, state);
    stdin = res.stdout;
    stderrAcc += res.stderr;
    lastCode = res.code;
    if (state.exited || state.returned) break;
  }

  return { stdout: stdin, stderr: stderrAcc, code: lastCode };
}

function execLine(line: string, state: ShellState): BashExecResult {
  const clean = stripComment(line).trim();
  if (!clean) return { stdout: "", stderr: "", code: state.lastExitCode };

  const { parts, ops } = splitTopLevel(clean, ["&&", "||", ";"]);
  let stdout = "";
  let stderr = "";
  let code = state.lastExitCode;

  for (let i = 0; i < parts.length; i++) {
    if (i > 0) {
      const prevOp = ops[i - 1];
      if (prevOp === "&&" && code !== 0) continue;
      if (prevOp === "||" && code === 0) continue;
    }
    if (!parts[i]) continue;
    const res = execPipeline(parts[i], state);
    stdout += res.stdout;
    stderr += res.stderr;
    code = res.code;
    state.lastExitCode = code;
    if (state.exited || state.returned) break;
  }

  return { stdout, stderr, code };
}

function execBlock(lines: string[], state: ShellState): BashExecResult {
  let stdout = "";
  let stderr = "";
  let code = 0;

  let i = 0;
  while (i < lines.length) {
    if (state.exited || state.returned) break;
    const raw = stripComment(lines[i]).trim();
    if (!raw) {
      i++;
      continue;
    }

    // Function definition: name() { ... }
    const fnMatch = raw.match(/^(?:function\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*\(\)\s*\{$/);
    if (fnMatch) {
      const fnName = fnMatch[1];
      const body: string[] = [];
      let depth = 1;
      i++;
      while (i < lines.length && depth > 0) {
        const l = stripComment(lines[i]).trim();
        if (l.endsWith("{")) depth++;
        if (l === "}") {
          depth--;
          if (depth === 0) break;
        }
        body.push(lines[i]);
        i++;
      }
      state.functions[fnName] = body;
      i++;
      continue;
    }

    // If / Elif / Else / Fi block
    if (/^if\s+/.test(raw)) {
      const branches: { cond: string | null; body: string[] }[] = [];
      let currentCond: string | null = raw.replace(/^if\s+/, "").replace(/;\s*then$/, "").trim();
      let currentBody: string[] = [];
      let depth = 1;
      i++;

      while (i < lines.length && depth > 0) {
        const l = stripComment(lines[i]).trim();
        if (l === "then" && depth === 1) {
          i++;
          continue;
        }
        if (/^if\s+/.test(l)) depth++;
        if (l === "fi") {
          depth--;
          if (depth === 0) {
            branches.push({ cond: currentCond, body: currentBody });
            break;
          }
        }
        if (depth === 1 && /^elif\s+/.test(l)) {
          branches.push({ cond: currentCond, body: currentBody });
          currentCond = l.replace(/^elif\s+/, "").replace(/;\s*then$/, "").trim();
          currentBody = [];
          i++;
          continue;
        }
        if (depth === 1 && l === "else") {
          branches.push({ cond: currentCond, body: currentBody });
          currentCond = null;
          currentBody = [];
          i++;
          continue;
        }
        currentBody.push(lines[i]);
        i++;
      }
      i++;

      for (const b of branches) {
        if (b.cond === null) {
          const r = execBlock(b.body, state);
          stdout += r.stdout;
          stderr += r.stderr;
          code = r.code;
          break;
        }
        const condRes = execLine(b.cond, state);
        stdout += condRes.stdout;
        stderr += condRes.stderr;
        if (condRes.code === 0) {
          const r = execBlock(b.body, state);
          stdout += r.stdout;
          stderr += r.stderr;
          code = r.code;
          break;
        }
      }
      continue;
    }

    // For loop: for var in ...; do ... done
    const forMatch = raw.match(/^for\s+([A-Za-z_][A-Za-z0-9_]*)\s+in\s+(.+?)(?:;\s*do)?$/);
    if (forMatch) {
      const varName = forMatch[1];
      const itemsExpr = forMatch[2].trim();
      const body: string[] = [];
      let depth = 1;
      i++;
      while (i < lines.length && depth > 0) {
        const l = stripComment(lines[i]).trim();
        if (l === "do" && depth === 1) {
          i++;
          continue;
        }
        if (/^(for|while)\s+/.test(l)) depth++;
        if (l === "done") {
          depth--;
          if (depth === 0) break;
        }
        body.push(lines[i]);
        i++;
      }
      i++;

      const items = tokenizeCommand(itemsExpr, state).map((t) => t.value);
      for (const item of items) {
        state.env[varName] = item;
        const r = execBlock(body, state);
        stdout += r.stdout;
        stderr += r.stderr;
        code = r.code;
        if (state.exited || state.returned) break;
      }
      continue;
    }

    // While loop
    const whileMatch = raw.match(/^while\s+(.+?)(?:;\s*do)?$/);
    if (whileMatch) {
      const condExpr = whileMatch[1].trim();
      const body: string[] = [];
      let depth = 1;
      i++;
      while (i < lines.length && depth > 0) {
        const l = stripComment(lines[i]).trim();
        if (l === "do" && depth === 1) {
          i++;
          continue;
        }
        if (/^(for|while)\s+/.test(l)) depth++;
        if (l === "done") {
          depth--;
          if (depth === 0) break;
        }
        body.push(lines[i]);
        i++;
      }
      i++;

      let guard = 0;
      while (guard++ < 300) {
        const condRes = execLine(condExpr, state);
        if (condRes.code !== 0) break;
        const r = execBlock(body, state);
        stdout += r.stdout;
        stderr += r.stderr;
        code = r.code;
        if (state.exited || state.returned) break;
      }
      continue;
    }

    const r = execLine(raw, state);
    stdout += r.stdout;
    stderr += r.stderr;
    code = r.code;
    i++;
  }

  return { stdout, stderr, code };
}

export function runBashScript(
  script: string,
  fixtures?: Record<string, string>
): BashExecResult {
  const state = createInitialState(fixtures);
  const lines = script.replace(/\r\n/g, "\n").split("\n");
  const result = execBlock(lines, state);
  return {
    stdout: result.stdout,
    stderr: result.stderr,
    code: result.code,
  };
}
