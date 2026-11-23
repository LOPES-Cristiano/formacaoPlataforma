import { NextRequest, NextResponse } from "next/server";
import { execFile } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

export async function POST(req: NextRequest) {
  let tmpDir = "";
  try {
    const { language, code } = (await req.json()) as {
      language: "java" | "javascript";
      code: string;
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
        body: JSON.stringify({ language, code }),
      });
      const data = await res.json();
      return NextResponse.json(data, { status: res.ok ? 200 : 502 });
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

    // Java: extrai o nome da classe pública e remove declaração package para rodar isolado
    const classMatch = code.match(/public\s+class\s+(\w+)/);
    const className = classMatch?.[1] ?? "Main";
    const cleanCode = code.replace(/^\s*package\s+[\w.]+;\s*/m, "");
    const javaFile = path.join(tmpDir, `${className}.java`);
    fs.writeFileSync(javaFile, cleanCode, "utf-8");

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
