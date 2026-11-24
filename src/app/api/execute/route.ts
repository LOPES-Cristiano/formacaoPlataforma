import { NextRequest, NextResponse } from "next/server";
import { execFile } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { JAVA_DEBUG_DRIVER_SOURCE } from "@/lib/java-debugger";

const execFileAsync = promisify(execFile);

const MAX_PAYLOAD_CHARS = 65_536; // 64 KB
const MAX_FILES = 20;
const MAX_OUTPUT_BYTES = 64 * 1024; // 64 KB
const MAX_DEBUG_OUTPUT_BYTES = 2 * 1024 * 1024; // 2 MB

// Rate limiter em memória por IP (janela deslizante: 20 req/min)
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 20;
const rateLimitStore = new Map<string, number[]>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return req.headers.get("x-real-ip")?.trim() || "local";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_WINDOW_MS;

  // Limpeza periódica para evitar crescimento ilimitado em memória
  if (rateLimitStore.size > 2000) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const recent = timestamps.filter((ts) => ts > windowStart);
      if (recent.length === 0) rateLimitStore.delete(key);
      else rateLimitStore.set(key, recent);
    }
  }

  const timestamps = (rateLimitStore.get(ip) ?? []).filter((ts) => ts > windowStart);
  if (timestamps.length >= RATE_LIMIT_MAX) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_WINDOW_MS - now) / 1000));
    rateLimitStore.set(ip, timestamps);
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return { allowed: true, retryAfterSec: 0 };
}

/**
 * Ambiente mínimo e sanitizado para execução local de fallback.
 * Impede vazamento de SUPABASE_SERVICE_ROLE_KEY, SANDBOX_SECRET e demais variáveis do .env.
 */
function buildSafeEnv(tmpDir: string): NodeJS.ProcessEnv {
  const safe: NodeJS.ProcessEnv = {
    PATH: process.env.PATH ?? "",
    HOME: tmpDir,
    TMPDIR: tmpDir,
    TEMP: tmpDir,
    TMP: tmpDir,
    LANG: "C.UTF-8",
    NODE_ENV: "production",
  };
  if (process.platform === "win32") {
    safe.SystemRoot = process.env.SystemRoot;
    safe.ComSpec = process.env.ComSpec;
    safe.USERPROFILE = tmpDir;
  }
  return safe;
}

async function ensureDebugDriverCompiled(): Promise<string> {
  const driverDir = path.join(os.tmpdir(), "formacao-jdi-driver-v2");
  const classFile = path.join(driverDir, "__FormacaoDebugDriver.class");
  if (fs.existsSync(/*turbopackIgnore: true*/ classFile)) {
    return driverDir;
  }
  fs.mkdirSync(/*turbopackIgnore: true*/ driverDir, { recursive: true });
  const javaFile = path.join(driverDir, "__FormacaoDebugDriver.java");
  fs.writeFileSync(/*turbopackIgnore: true*/ javaFile, JAVA_DEBUG_DRIVER_SOURCE, "utf-8");
  await execFileAsync("javac", [javaFile], { timeout: 10000 });
  return driverDir;
}

interface VirtualFilePayload {
  path: string;
  content: string;
}

function sanitizeRelativePath(rawPath: string): string | null {
  const normalized = rawPath.replace(/\\/g, "/").replace(/^\/+/, "").trim();
  if (!normalized || normalized.includes("..") || path.isAbsolute(normalized)) {
    return null;
  }
  const parts = normalized.split("/").filter((p) => p && p !== ".");
  if (parts.length === 0 || parts.some((p) => p === "..")) {
    return null;
  }
  return parts.join("/");
}

function collectJavaFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(/*turbopackIgnore: true*/ dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectJavaFiles(full));
    } else if (entry.name.endsWith(".java")) {
      results.push(full);
    }
  }
  return results;
}

export async function POST(req: NextRequest) {
  const clientIp = getClientIp(req);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Muitas execuções em sequência. Aguarde ${rate.retryAfterSec}s antes de tentar novamente.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      }
    );
  }

  let tmpDir = "";
  try {
    const { language, code, mode, files, entryFile } = (await req.json()) as {
      language: "java" | "javascript";
      code: string;
      mode?: "run" | "debug";
      files?: VirtualFilePayload[];
      entryFile?: string;
    };

    if ((!code && (!files || files.length === 0)) || !language) {
      return NextResponse.json(
        { error: "Código e linguagem são obrigatórios." },
        { status: 400 }
      );
    }

    if (language !== "java" && language !== "javascript") {
      return NextResponse.json(
        { error: "Linguagem não suportada neste endpoint." },
        { status: 400 }
      );
    }

    if (Array.isArray(files) && files.length > MAX_FILES) {
      return NextResponse.json(
        { error: `Limite máximo de ${MAX_FILES} arquivos por execução excedido.` },
        { status: 400 }
      );
    }

    const totalChars =
      (typeof code === "string" ? code.length : 0) +
      (Array.isArray(files)
        ? files.reduce((acc, f) => acc + (typeof f?.content === "string" ? f.content.length : 0), 0)
        : 0);

    if (totalChars > MAX_PAYLOAD_CHARS) {
      return NextResponse.json(
        { error: "O código enviado excede o limite de 64 KB por execução." },
        { status: 413 }
      );
    }

    const sandboxUrl = process.env.SANDBOX_API_URL;
    if (sandboxUrl) {
      const res = await fetch(sandboxUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-sandbox-secret": process.env.SANDBOX_SECRET ?? "",
        },
        body: JSON.stringify({ language, code, mode: mode ?? "run", files, entryFile }),
        signal: AbortSignal.timeout(18_000),
      });
      const data = await res.json();
      // Se estiver em modo debug e o sandbox remoto ainda estiver na versão antiga (sem `steps`),
      // faz fallback automático para o JDK local (jdk.jdi)
      if (mode !== "debug" || Array.isArray(data.steps) || data.error) {
        return NextResponse.json(data, { status: res.ok ? 200 : res.status === 429 ? 429 : 502 });
      }
    }

    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "formacao-exec-"));
    const safeEnv = buildSafeEnv(tmpDir);
    const inputFiles: VirtualFilePayload[] =
      Array.isArray(files) && files.length > 0
        ? files
        : [{ path: language === "java" ? "Main.java" : "index.js", content: code }];

    if (language === "javascript") {
      let resolvedEntry = "index.js";
      const sanitizedEntry = entryFile ? sanitizeRelativePath(entryFile) : null;

      for (const f of inputFiles) {
        const rel = sanitizeRelativePath(f.path);
        if (!rel) continue;
        const target = path.join(/*turbopackIgnore: true*/ tmpDir, rel);
        fs.mkdirSync(/*turbopackIgnore: true*/ path.dirname(target), { recursive: true });
        fs.writeFileSync(/*turbopackIgnore: true*/ target, f.content, "utf-8");
        if (sanitizedEntry && rel === sanitizedEntry) {
          resolvedEntry = rel;
        }
      }

      const entryPath = path.join(/*turbopackIgnore: true*/ tmpDir, resolvedEntry);
      if (!fs.existsSync(/*turbopackIgnore: true*/ entryPath)) {
        fs.writeFileSync(/*turbopackIgnore: true*/ entryPath, code ?? "", "utf-8");
      }

      const { stdout, stderr } = await execFileAsync(
        "node",
        ["--max-old-space-size=96", entryPath],
        {
          cwd: tmpDir,
          env: safeEnv,
          timeout: 5000,
          maxBuffer: MAX_OUTPUT_BYTES,
          killSignal: "SIGKILL",
        }
      );
      return NextResponse.json({ stdout, stderr, code: 0 });
    }

    // Java: escreve todos os arquivos preservando subpastas (pacotes) e compila com javac -d
    const outDir = path.join(tmpDir, "__out");
    fs.mkdirSync(/*turbopackIgnore: true*/ outDir, { recursive: true });

    const sanitizedEntry = entryFile ? sanitizeRelativePath(entryFile) : null;
    let mainClassName = "Main";
    let mainFileFound = false;

    for (const f of inputFiles) {
      const rel = sanitizeRelativePath(f.path);
      if (!rel || !rel.endsWith(".java")) continue;

      const isRootFile = !rel.includes("/");
      const isEntry = sanitizedEntry ? rel === sanitizedEntry : !mainFileFound;

      // Arquivos na raiz têm `package ...;` comentado (preservando linhas para o debugger)
      const processedContent = isRootFile
        ? f.content.replace(/^(\s*)package\s+[\w.]+;/m, "$1// package")
        : f.content;

      let targetRel = rel;
      if (isEntry) {
        mainFileFound = true;
        const classMatch = processedContent.match(/public\s+class\s+(\w+)/);
        const rawClass = classMatch?.[1] ?? path.basename(rel, ".java");
        const pkgMatch = !isRootFile ? processedContent.match(/^\s*package\s+([\w.]+)\s*;/m) : null;
        mainClassName = pkgMatch ? `${pkgMatch[1]}.${rawClass}` : rawClass;

        if (isRootFile && classMatch?.[1]) {
          targetRel = `${classMatch[1]}.java`;
        }
      }

      const target = path.join(/*turbopackIgnore: true*/ tmpDir, targetRel);
      fs.mkdirSync(/*turbopackIgnore: true*/ path.dirname(target), { recursive: true });
      fs.writeFileSync(/*turbopackIgnore: true*/ target, processedContent, "utf-8");
    }

    const javaFiles = collectJavaFiles(tmpDir);
    if (javaFiles.length === 0) {
      const classMatch = code.match(/public\s+class\s+(\w+)/);
      mainClassName = classMatch?.[1] ?? "Main";
      const cleanCode = code.replace(/^(\s*)package\s+[\w.]+;/m, "$1// package");
      const javaFile = path.join(tmpDir, `${mainClassName}.java`);
      fs.writeFileSync(/*turbopackIgnore: true*/ javaFile, cleanCode, "utf-8");
      javaFiles.push(javaFile);
    }

    if (mode === "debug") {
      await execFileAsync("javac", ["-J-Xmx192m", "-g", "-d", outDir, ...javaFiles], {
        cwd: tmpDir,
        env: safeEnv,
        timeout: 10000,
        maxBuffer: MAX_OUTPUT_BYTES,
        killSignal: "SIGKILL",
      });
      const driverDir = await ensureDebugDriverCompiled();
      const { stdout, stderr } = await execFileAsync(
        "java",
        [
          "-Xmx128m",
          `-Djava.io.tmpdir=${tmpDir}`,
          "-cp",
          driverDir,
          "__FormacaoDebugDriver",
          mainClassName,
          outDir,
        ],
        {
          cwd: tmpDir,
          env: safeEnv,
          timeout: 10000,
          maxBuffer: MAX_DEBUG_OUTPUT_BYTES,
          killSignal: "SIGKILL",
        }
      );
      const markerIdx = stdout.indexOf("__DEBUG_JSON__");
      if (markerIdx !== -1) {
        const jsonRaw = stdout.slice(markerIdx + "__DEBUG_JSON__".length).trim();
        const parsed = JSON.parse(jsonRaw);
        return NextResponse.json(parsed);
      }
      return NextResponse.json({
        steps: [],
        stdout,
        stderr: stderr || "Não foi possível capturar os passos do debugger.",
        code: 1,
      });
    }

    await execFileAsync("javac", ["-J-Xmx192m", "-d", outDir, ...javaFiles], {
      cwd: tmpDir,
      env: safeEnv,
      timeout: 10000,
      maxBuffer: MAX_OUTPUT_BYTES,
      killSignal: "SIGKILL",
    });
    const { stdout, stderr } = await execFileAsync(
      "java",
      ["-Xmx128m", `-Djava.io.tmpdir=${tmpDir}`, "-cp", outDir, mainClassName],
      {
        cwd: tmpDir,
        env: safeEnv,
        timeout: 5000,
        maxBuffer: MAX_OUTPUT_BYTES,
        killSignal: "SIGKILL",
      }
    );
    return NextResponse.json({ stdout, stderr, code: 0 });
  } catch (err: unknown) {
    const e = err as { stderr?: string; stdout?: string; message?: string; killed?: boolean; signal?: string };
    const isMaxBuffer = typeof e.message === "string" && e.message.includes("maxBuffer");
    const isTimedOut = Boolean(e.killed && e.signal === "SIGKILL");
    const friendlyStderr = isMaxBuffer
      ? "Saída do programa excedeu o limite máximo permitido (64 KB). Verifique se há loops imprimindo demais."
      : isTimedOut
      ? "Tempo limite de execução excedido. Verifique se há loops infinitos no código."
      : e.stderr || e.message || "Erro ao executar código.";

    return NextResponse.json({
      stdout: e.stdout ?? "",
      stderr: friendlyStderr,
      code: 1,
    });
  } finally {
    if (tmpDir && fs.existsSync(/*turbopackIgnore: true*/ tmpDir)) {
      fs.rmSync(/*turbopackIgnore: true*/ tmpDir, { recursive: true, force: true });
    }
  }
}
