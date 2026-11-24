import { NextRequest, NextResponse } from "next/server";
import { execFile } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { JAVA_DEBUG_DRIVER_SOURCE } from "@/lib/java-debugger";

const execFileAsync = promisify(execFile);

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

    const sandboxUrl = process.env.SANDBOX_API_URL;
    if (sandboxUrl) {
      const res = await fetch(sandboxUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-sandbox-secret": process.env.SANDBOX_SECRET ?? "",
        },
        body: JSON.stringify({ language, code, mode: mode ?? "run", files, entryFile }),
      });
      const data = await res.json();
      // Se estiver em modo debug e o sandbox remoto ainda estiver na versão antiga (sem `steps`),
      // faz fallback automático para o JDK local (jdk.jdi)
      if (mode !== "debug" || Array.isArray(data.steps) || data.error) {
        return NextResponse.json(data, { status: res.ok ? 200 : 502 });
      }
    }

    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "formacao-exec-"));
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

      const { stdout, stderr } = await execFileAsync("node", [entryPath], {
        cwd: tmpDir,
        timeout: 5000,
      });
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
      await execFileAsync("javac", ["-g", "-d", outDir, ...javaFiles], { timeout: 10000 });
      const driverDir = await ensureDebugDriverCompiled();
      const { stdout, stderr } = await execFileAsync(
        "java",
        ["-cp", driverDir, "__FormacaoDebugDriver", mainClassName, outDir],
        { timeout: 10000, maxBuffer: 2 * 1024 * 1024 }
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

    await execFileAsync("javac", ["-d", outDir, ...javaFiles], { timeout: 10000 });
    const { stdout, stderr } = await execFileAsync("java", ["-cp", outDir, mainClassName], {
      timeout: 5000,
    });
    return NextResponse.json({ stdout, stderr, code: 0 });
  } catch (err: unknown) {
    const e = err as { stderr?: string; stdout?: string; message?: string };
    return NextResponse.json({
      stdout: e.stdout ?? "",
      stderr: e.stderr || e.message || "Erro ao executar código.",
      code: 1,
    });
  } finally {
    if (tmpDir && fs.existsSync(/*turbopackIgnore: true*/ tmpDir)) {
      fs.rmSync(/*turbopackIgnore: true*/ tmpDir, { recursive: true, force: true });
    }
  }
}
