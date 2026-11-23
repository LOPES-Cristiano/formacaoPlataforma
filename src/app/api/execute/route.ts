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

export async function POST(req: NextRequest) {
  let tmpDir = "";
  try {
    const { language, code, mode } = (await req.json()) as {
      language: "java" | "javascript";
      code: string;
      mode?: "run" | "debug";
    };

    if (!code || !language) {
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
        body: JSON.stringify({ language, code, mode: mode ?? "run" }),
      });
      const data = await res.json();
      // Se estiver em modo debug e o sandbox remoto ainda estiver na versão antiga (sem `steps`),
      // faz fallback automático para o JDK local (jdk.jdi)
      if (mode !== "debug" || Array.isArray(data.steps) || data.error) {
        return NextResponse.json(data, { status: res.ok ? 200 : 502 });
      }
    }

    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "formacao-exec-"));

    if (language === "javascript") {
      const filePath = path.join(tmpDir, "index.js");
      fs.writeFileSync(filePath, code, "utf-8");
      const { stdout, stderr } = await execFileAsync("node", [filePath], {
        timeout: 5000,
      });
      return NextResponse.json({ stdout, stderr, code: 0 });
    }

    // Java: extrai o nome da classe pública e comenta declaração package preservando o nº das linhas
    const classMatch = code.match(/public\s+class\s+(\w+)/);
    const className = classMatch?.[1] ?? "Main";
    const cleanCode = code.replace(/^(\s*)package\s+[\w.]+;/m, "$1// package");
    const javaFile = path.join(tmpDir, `${className}.java`);
    fs.writeFileSync(javaFile, cleanCode, "utf-8");

    if (mode === "debug") {
      await execFileAsync("javac", ["-g", javaFile], { timeout: 8000 });
      const driverDir = await ensureDebugDriverCompiled();
      const { stdout, stderr } = await execFileAsync(
        "java",
        ["-cp", driverDir, "__FormacaoDebugDriver", className, tmpDir],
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

    await execFileAsync("javac", [javaFile], { timeout: 8000 });
    const { stdout, stderr } = await execFileAsync("java", ["-cp", tmpDir, className], {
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
