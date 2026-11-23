"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Editor from "@monaco-editor/react";
import {
  CheckCircle2,
  Code2,
  Eye,
  Play,
  RotateCcw,
  Save,
  Terminal,
} from "lucide-react";
import { Badge, Button, toast, useTheme } from "lopes-ui";
import { usePlatform } from "@/context/PlatformContext";

interface CodePlaygroundProps {
  language: "java" | "javascript" | "html";
  starterCode: string;
  starterCss?: string;
  starterJs?: string;
  trilhaSlug?: string;
  exercicioSlug?: string;
  exercicioTitulo?: string;
}

type WebTab = "html" | "css" | "js";

const QUICK_SYMBOLS = ["{", "}", "(", ")", ";", "=", '"', "'", "<", ">", "=>"];

export function CodePlayground({
  language,
  starterCode,
  starterCss,
  starterJs,
  trilhaSlug,
  exercicioSlug,
  exercicioTitulo,
}: CodePlaygroundProps) {
  const { theme } = useTheme();
  const { getExerciseProgress, recordCodeExecution, saveExerciseProgress } = usePlatform();

  const isWeb = language === "html";
  const hasCssTab = isWeb && starterCss !== undefined;
  const hasJsTab = isWeb && starterJs !== undefined;

  const [code, setCode] = useState(starterCode);
  const [cssCode, setCssCode] = useState(starterCss ?? "");
  const [jsCode, setJsCode] = useState(starterJs ?? "");
  const [webTab, setWebTab] = useState<WebTab>("html");
  const [output, setOutput] = useState("");
  const [hasError, setHasError] = useState(false);
  const [running, setRunning] = useState(false);
  const [saving, setSaving] = useState(false);
  const [mobileOutputOpen, setMobileOutputOpen] = useState(true);
  const [hydratedKey, setHydratedKey] = useState<string | null>(null);

  const exerciseKey = trilhaSlug && exercicioSlug ? `${trilhaSlug}:${exercicioSlug}` : null;
  const savedProgress =
    trilhaSlug && exercicioSlug ? getExerciseProgress(trilhaSlug, exercicioSlug) : undefined;

  // Hidrata código salvo anteriormente pelo usuário quando troca de exercício
  useEffect(() => {
    if (!exerciseKey) return;
    if (hydratedKey === exerciseKey) return;

    if (savedProgress?.codigo_enviado) {
      if (isWeb && savedProgress.codigo_enviado.includes("<!-- FORMACAO_CSS -->")) {
        const [savedHtml, rest] = savedProgress.codigo_enviado.split("<!-- FORMACAO_CSS -->");
        const [savedCssPart, savedJsPart] = (rest ?? "").split("<!-- FORMACAO_JS -->");
        setCode(savedHtml ?? starterCode);
        if (savedCssPart !== undefined) setCssCode(savedCssPart);
        if (savedJsPart !== undefined) setJsCode(savedJsPart);
      } else {
        setCode(savedProgress.codigo_enviado);
      }
      setHydratedKey(exerciseKey);
    } else {
      setCode(starterCode);
      setCssCode(starterCss ?? "");
      setJsCode(starterJs ?? "");
    }
  }, [exerciseKey, hydratedKey, isWeb, savedProgress?.codigo_enviado, starterCode, starterCss, starterJs]);

  const serializedSubmission = useMemo(() => {
    if (!isWeb) return code;
    if (!hasCssTab && !hasJsTab) return code;
    return `${code}<!-- FORMACAO_CSS -->${cssCode}<!-- FORMACAO_JS -->${jsCode}`;
  }, [code, cssCode, hasCssTab, hasJsTab, isWeb, jsCode]);

  const handleRun = useCallback(async () => {
    if (isWeb) {
      setMobileOutputOpen(true);
      if (trilhaSlug && exercicioSlug) {
        recordCodeExecution(trilhaSlug, exercicioSlug, serializedSubmission);
      }
      toast.info("Preview atualizado!");
      return;
    }

    setRunning(true);
    setHasError(false);
    setMobileOutputOpen(true);
    setOutput("Compilando e executando no Sandbox...");

    try {
      const res = await fetch("/api/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language, code }),
      });
      const data = await res.json();
      if (data.error) {
        setHasError(true);
        setOutput(`Erro: ${data.error}`);
      } else if (data.code && data.code !== 0) {
        setHasError(true);
        setOutput([data.stdout, data.stderr].filter(Boolean).join("\n") || "Erro na execução.");
      } else {
        setHasError(Boolean(data.stderr));
        setOutput(
          data.stderr ? `${data.stdout}\n${data.stderr}`.trim() : data.stdout || "(Sem saída no console)"
        );
        if (trilhaSlug && exercicioSlug) {
          recordCodeExecution(trilhaSlug, exercicioSlug, code);
        }
      }
    } catch {
      setHasError(true);
      setOutput("Erro ao conectar com o servidor de execução.");
    } finally {
      setRunning(false);
    }
  }, [code, exercicioSlug, isWeb, language, recordCodeExecution, serializedSubmission, trilhaSlug]);

  async function handleSaveSolution() {
    if (!trilhaSlug || !exercicioSlug) {
      toast.success("Código validado no Playground!");
      return;
    }
    setSaving(true);
    try {
      await saveExerciseProgress({
        trilhaSlug,
        exercicioSlug,
        exercicioTitulo,
        codigoEnviado: serializedSubmission,
        concluir: true,
      });
    } finally {
      setSaving(false);
    }
  }

  function handleReset() {
    setCode(starterCode);
    setCssCode(starterCss ?? "");
    setJsCode(starterJs ?? "");
    setOutput("");
    setHasError(false);
    toast.info("Código restaurado para o modelo inicial.");
  }

  function insertSymbol(sym: string) {
    if (isWeb && webTab === "css") {
      setCssCode((prev) => `${prev}${sym}`);
    } else if (isWeb && webTab === "js") {
      setJsCode((prev) => `${prev}${sym}`);
    } else {
      setCode((prev) => `${prev}${sym}`);
    }
  }

  const activeEditorLanguage =
    !isWeb ? language : webTab === "css" ? "css" : webTab === "js" ? "javascript" : "html";

  const activeEditorValue =
    !isWeb ? code : webTab === "css" ? cssCode : webTab === "js" ? jsCode : code;

  function handleEditorChange(val: string | undefined) {
    const safe = val ?? "";
    if (!isWeb || webTab === "html") setCode(safe);
    else if (webTab === "css") setCssCode(safe);
    else setJsCode(safe);
  }

  const webSrcDoc = useMemo(
    () => `${code}<style>${cssCode}</style><script>${jsCode}</script>`,
    [code, cssCode, jsCode]
  );

  const isCompleted = savedProgress?.situacao === "concluido";

  return (
    <div className="flex h-full min-h-[460px] flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-3 py-2">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {isWeb && (hasCssTab || hasJsTab) ? (
            <div className="inline-flex items-center gap-1 rounded-lg bg-surface p-0.5 border border-border">
              <button
                type="button"
                onClick={() => setWebTab("html")}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                  webTab === "html"
                    ? "bg-brand text-brand-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                index.html
              </button>
              {hasCssTab && (
                <button
                  type="button"
                  onClick={() => setWebTab("css")}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                    webTab === "css"
                      ? "bg-brand text-brand-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  style.css
                </button>
              )}
              {hasJsTab && (
                <button
                  type="button"
                  onClick={() => setWebTab("js")}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                    webTab === "js"
                      ? "bg-brand text-brand-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  script.js
                </button>
              )}
            </div>
          ) : (
            <Badge variant="neutral" className="px-2.5 py-1 text-[11px] uppercase font-mono">
              <Code2 className="mr-1 h-3 w-3 inline" />
              {language === "java" ? "Java 25" : language === "javascript" ? "Node.js" : "HTML5"}
            </Badge>
          )}

          {isCompleted && (
            <Badge variant="success" className="px-2 py-0.5 text-[11px] hidden sm:inline-flex">
              <CheckCircle2 className="mr-1 h-3 w-3" />
              Resolvido
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
            onClick={handleReset}
            title="Restaurar código inicial"
          >
            <span className="hidden sm:inline">Resetar</span>
          </Button>

          {!isWeb && (
            <Button
              variant="brand"
              size="sm"
              loading={running}
              loadingText="Rodando..."
              leftIcon={<Play className="h-3.5 w-3.5" />}
              onClick={handleRun}
            >
              Executar
            </Button>
          )}

          {trilhaSlug && exercicioSlug && (
            <Button
              variant={isCompleted ? "outline" : "success"}
              size="sm"
              loading={saving}
              leftIcon={<Save className="h-3.5 w-3.5" />}
              onClick={handleSaveSolution}
            >
              {isCompleted ? "Atualizar" : "Concluir"}
            </Button>
          )}
        </div>
      </div>

      {/* Mobile Quick-Insert Symbols Bar */}
      <div className="flex items-center gap-1 overflow-x-auto border-b border-border bg-surface px-2.5 py-1.5 md:hidden">
        <span className="text-[10px] font-medium text-muted-foreground pr-1 shrink-0">
          Inserir:
        </span>
        {QUICK_SYMBOLS.map((sym) => (
          <button
            key={sym}
            type="button"
            onClick={() => insertSymbol(sym)}
            className="shrink-0 rounded border border-border bg-surface-muted px-2 py-0.5 font-mono text-xs font-medium text-foreground active:bg-brand active:text-brand-foreground"
          >
            {sym}
          </button>
        ))}
      </div>

      {/* Monaco Editor */}
      <div className="min-h-[240px] sm:min-h-[300px] flex-1">
        <Editor
          height="100%"
          language={activeEditorLanguage}
          theme={theme === "dark" ? "vs-dark" : "light"}
          value={activeEditorValue}
          onChange={handleEditorChange}
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            lineNumbersMinChars: 3,
            padding: { top: 12, bottom: 12 },
            scrollBeyondLastLine: false,
            wordWrap: "on",
            automaticLayout: true,
          }}
        />
      </div>

      {/* Console / Live Web Preview */}
      <div className="border-t border-border bg-surface-muted/60">
        <button
          type="button"
          onClick={() => setMobileOutputOpen((v) => !v)}
          className="flex w-full items-center justify-between px-3.5 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground transition cursor-pointer"
        >
          <span className="inline-flex items-center gap-1.5">
            {isWeb ? (
              <>
                <Eye className="h-3.5 w-3.5 text-brand" />
                <span>Preview ao Vivo</span>
              </>
            ) : (
              <>
                <Terminal className="h-3.5 w-3.5 text-brand" />
                <span>Saída do Console</span>
              </>
            )}
          </span>
          <span className="text-[11px] text-muted-foreground">
            {mobileOutputOpen ? "Ocultar" : "Expandir"}
          </span>
        </button>

        {mobileOutputOpen && (
          <div className="h-44 sm:h-48 border-t border-border p-3 bg-surface dark:bg-zinc-950/90">
            {isWeb ? (
              <iframe
                title="Preview do Exercício Web"
                sandbox="allow-scripts"
                srcDoc={webSrcDoc}
                className="h-full w-full rounded-lg border border-border bg-white"
              />
            ) : (
              <pre
                className={`h-full overflow-auto font-mono text-xs leading-relaxed whitespace-pre-wrap ${
                  hasError ? "text-danger" : "text-foreground"
                }`}
              >
                {output || "Clique em 'Executar' para compilar e testar seu código no Sandbox."}
              </pre>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
