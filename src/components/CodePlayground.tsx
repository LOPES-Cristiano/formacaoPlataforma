"use client";

import { useState } from "react";
import Editor from "@monaco-editor/react";
import { Play, RotateCcw } from "lucide-react";

interface CodePlaygroundProps {
  language: "java" | "javascript" | "html";
  starterCode: string;
  starterCss?: string;
  starterJs?: string;
}

export function CodePlayground({
  language,
  starterCode,
  starterCss = "",
  starterJs = "",
}: CodePlaygroundProps) {
  const [code, setCode] = useState(starterCode);
  const [output, setOutput] = useState("");
  const [running, setRunning] = useState(false);

  const isWeb = language === "html";

  async function handleRun() {
    if (isWeb) return;
    setRunning(true);
    setOutput("Executando...");
    try {
      const res = await fetch("/api/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language, code }),
      });
      const data = await res.json();
      if (data.error) {
        setOutput(`Erro: ${data.error}`);
      } else {
        setOutput(data.stderr ? `${data.stdout}\n${data.stderr}` : data.stdout || "(Sem saída)");
      }
    } catch {
      setOutput("Erro ao conectar com o servidor de execução.");
    } finally {
      setRunning(false);
    }
  }

  const webSrcDoc = `${code}<style>${starterCss}</style><script>${starterJs}</script>`;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
      <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2">
        <span className="text-xs font-medium uppercase text-zinc-400">{language}</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCode(starterCode)}
            className="flex items-center gap-1 rounded-md border border-zinc-800 px-2.5 py-1 text-xs text-zinc-300 hover:bg-zinc-900"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Resetar
          </button>
          {!isWeb && (
            <button
              type="button"
              onClick={handleRun}
              disabled={running}
              className="flex items-center gap-1 rounded-md bg-emerald-600 px-3 py-1 text-xs font-medium text-white hover:bg-emerald-500 disabled:opacity-50"
            >
              <Play className="h-3.5 w-3.5" />
              {running ? "Rodando..." : "Executar"}
            </button>
          )}
        </div>
      </div>

      <div className="min-h-[320px] flex-1">
        <Editor
          height="100%"
          language={language}
          theme="vs-dark"
          value={code}
          onChange={(val) => setCode(val ?? "")}
          options={{ minimap: { enabled: false }, fontSize: 13 }}
        />
      </div>

      <div className="h-44 border-t border-zinc-800 bg-zinc-900/60 p-3">
        {isWeb ? (
          <iframe
            title="Preview"
            sandbox="allow-scripts"
            srcDoc={webSrcDoc}
            className="h-full w-full rounded bg-white"
          />
        ) : (
          <pre className="h-full overflow-auto font-mono text-xs text-zinc-200">
            {output || "Clique em 'Executar' para ver a saída do seu código."}
          </pre>
        )}
      </div>
    </div>
  );
}
