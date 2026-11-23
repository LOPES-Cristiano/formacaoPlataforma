"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Editor, { type OnMount } from "@monaco-editor/react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Code2,
  Eye,
  Maximize2,
  Minimize2,
  Minus,
  Play,
  Plus,
  RotateCcw,
  Save,
  SplitSquareHorizontal,
  Terminal,
} from "lucide-react";
import { Badge, Button, Confirm, Kbd, KbdGroup, toast, useTheme } from "lopes-ui";
import { usePlatform } from "@/context/PlatformContext";

interface CodePlaygroundProps {
  language: "java" | "javascript" | "html";
  starterCode: string;
  starterCss?: string;
  starterJs?: string;
  expectedOutput?: string;
  nextExerciseHref?: string | null;
  trilhaSlug?: string;
  exercicioSlug?: string;
  exercicioTitulo?: string;
}

type WebTab = "html" | "css" | "js";

const QUICK_SYMBOLS = ["{", "}", "(", ")", ";", "=", '"', "'", "<", ">", "=>"];
const FONT_SIZE_KEY = "formacao_editor_fontsize_v1";

function normalizeOutput(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trim();
}

function formatExecutionError(raw: string): string {
  const cleaned = raw
    .replace(/\/tmp\/sandbox-[^/]+\//g, "")
    .replace(/[A-Za-z]:\\[^\s:]+\\formacao-exec-[^\\]+\\/g, "")
    .trim();

  const lower = cleaned.toLowerCase();
  let tip = "";

  if (lower.includes("reached end of file while parsing")) {
    tip = "💡 Dica: Faltou fechar alguma chave `}` no seu código. Confira se toda `{` tem uma `}` correspondente.";
  } else if (lower.includes("';' expected")) {
    tip = "💡 Dica: Faltou ponto e vírgula `;` no final da instrução na linha indicada.";
  } else if (lower.includes("cannot find symbol")) {
    tip = "💡 Dica: Variável, método ou classe não encontrada. Verifique a ortografia (Java diferencia maiúsculas de minúsculas).";
  } else if (lower.includes("unexpected token") || lower.includes("syntaxerror")) {
    tip = "💡 Dica: Erro de sintaxe. Verifique parênteses `()`, chaves `{}` ou aspas abertas.";
  }

  return tip ? `${cleaned}\n\n${tip}` : cleaned;
}

export function CodePlayground({
  language,
  starterCode,
  starterCss,
  starterJs,
  expectedOutput,
  nextExerciseHref,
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
  const [execDurationMs, setExecDurationMs] = useState<number | null>(null);
  const [showCompare, setShowCompare] = useState(false);
  const [running, setRunning] = useState(false);
  const [saving, setSaving] = useState(false);
  const [mobileOutputOpen, setMobileOutputOpen] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fontSize, setFontSize] = useState(14);
  const [draftSavedAt, setDraftSavedAt] = useState<string | null>(null);
  const [hydratedKey, setHydratedKey] = useState<string | null>(null);

  const runRef = useRef<() => void>(() => {});

  const exerciseKey = trilhaSlug && exercicioSlug ? `${trilhaSlug}:${exercicioSlug}` : null;
  const draftStorageKey = exerciseKey ? `formacao_draft_v1_${exerciseKey}` : null;
  const savedProgress =
    trilhaSlug && exercicioSlug ? getExerciseProgress(trilhaSlug, exercicioSlug) : undefined;

  // Hidrata preferência de fonte do editor
  useEffect(() => {
    try {
      const savedSize = Number(window.localStorage.getItem(FONT_SIZE_KEY));
      if (savedSize >= 12 && savedSize <= 22) {
        setFontSize(savedSize);
      }
    } catch {
      // ignore
    }
  }, []);

  function changeFontSize(delta: number) {
    setFontSize((prev) => {
      const next = Math.max(12, Math.min(22, prev + delta));
      try {
        window.localStorage.setItem(FONT_SIZE_KEY, String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  // Hidrata rascunho local ou código enviado anteriormente
  useEffect(() => {
    if (!exerciseKey) {
      setCode(starterCode);
      setCssCode(starterCss ?? "");
      setJsCode(starterJs ?? "");
      return;
    }
    if (hydratedKey === exerciseKey) return;

    let rawSource = savedProgress?.codigo_enviado ?? null;
    if (!rawSource && draftStorageKey) {
      try {
        rawSource = window.localStorage.getItem(draftStorageKey);
      } catch {
        rawSource = null;
      }
    }

    if (rawSource) {
      if (isWeb && rawSource.includes("<!-- FORMACAO_CSS -->")) {
        const [savedHtml, rest] = rawSource.split("<!-- FORMACAO_CSS -->");
        const [savedCssPart, savedJsPart] = (rest ?? "").split("<!-- FORMACAO_JS -->");
        setCode(savedHtml ?? starterCode);
        if (savedCssPart !== undefined) setCssCode(savedCssPart);
        if (savedJsPart !== undefined) setJsCode(savedJsPart);
      } else {
        setCode(rawSource);
      }
      setHydratedKey(exerciseKey);
    } else {
      setCode(starterCode);
      setCssCode(starterCss ?? "");
      setJsCode(starterJs ?? "");
      setHydratedKey(exerciseKey);
    }
  }, [
    draftStorageKey,
    exerciseKey,
    hydratedKey,
    isWeb,
    savedProgress?.codigo_enviado,
    starterCode,
    starterCss,
    starterJs,
  ]);

  const serializedSubmission = useMemo(() => {
    if (!isWeb) return code;
    if (!hasCssTab && !hasJsTab) return code;
    return `${code}<!-- FORMACAO_CSS -->${cssCode}<!-- FORMACAO_JS -->${jsCode}`;
  }, [code, cssCode, hasCssTab, hasJsTab, isWeb, jsCode]);

  // Auto-save contínuo de rascunho local (debounced 650ms)
  useEffect(() => {
    if (!draftStorageKey) return;
    const isUnchanged =
      code === starterCode &&
      cssCode === (starterCss ?? "") &&
      jsCode === (starterJs ?? "");
    if (isUnchanged) return;

    const timer = setTimeout(() => {
      try {
        window.localStorage.setItem(draftStorageKey, serializedSubmission);
        setDraftSavedAt(
          new Date().toLocaleTimeString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit",
          })
        );
      } catch {
        // ignore
      }
    }, 650);

    return () => clearTimeout(timer);
  }, [code, cssCode, draftStorageKey, jsCode, serializedSubmission, starterCode, starterCss, starterJs]);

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
    setExecDurationMs(null);
    setMobileOutputOpen(true);
    setOutput("Compilando e executando no Sandbox...");
    const t0 = performance.now();

    try {
      const res = await fetch("/api/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language, code }),
      });
      const data = await res.json();
      setExecDurationMs(Math.round(performance.now() - t0));

      if (data.error) {
        setHasError(true);
        setOutput(formatExecutionError(`Erro: ${data.error}`));
      } else if (data.code && data.code !== 0) {
        setHasError(true);
        const rawErr = [data.stdout, data.stderr].filter(Boolean).join("\n") || "Erro na execução.";
        setOutput(formatExecutionError(rawErr));
      } else {
        setHasError(Boolean(data.stderr));
        const cleanOut = data.stderr
          ? `${data.stdout}\n${data.stderr}`.trim()
          : data.stdout || "(Sem saída no console)";
        setOutput(cleanOut);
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

  useEffect(() => {
    runRef.current = handleRun;
  }, [handleRun]);

  // Atalho global Ctrl+Enter fora do editor e Esc para sair da tela cheia
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        runRef.current();
      } else if (e.key === "Escape" && isFullscreen) {
        setIsFullscreen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isFullscreen]);

  const handleEditorMount: OnMount = (editor, monaco) => {
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      runRef.current();
    });
  };

  async function handleSaveSolution() {
    if (!trilhaSlug || !exercicioSlug) {
      toast.success("Código pronto no Playground!");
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
    setExecDurationMs(null);
    setDraftSavedAt(null);
    if (draftStorageKey) {
      try {
        window.localStorage.removeItem(draftStorageKey);
      } catch {
        // ignore
      }
    }
    toast.info("Código restaurado para o modelo original.");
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

  const outputMatchesExpected = useMemo(() => {
    if (!expectedOutput || !output || hasError || running) return null;
    if (output.startsWith("Compilando")) return null;
    return normalizeOutput(output) === normalizeOutput(expectedOutput);
  }, [expectedOutput, hasError, output, running]);

  const isCompleted = savedProgress?.situacao === "concluido";

  return (
    <div
      className={`flex flex-col overflow-hidden border border-border bg-card shadow-[var(--shadow-card)] ${
        isFullscreen
          ? "fixed inset-0 z-50 h-dvh w-dvw rounded-none"
          : "h-full min-h-[460px] rounded-xl"
      }`}
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-3 py-2">
        <div className="flex items-center gap-2 overflow-x-auto">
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
              <Code2 className="mr-1 h-3 w-3 inline" aria-hidden="true" />
              {language === "java" ? "Java 25" : language === "javascript" ? "Node.js" : "HTML5"}
            </Badge>
          )}

          {/* Font Size Controls */}
          <div className="hidden sm:inline-flex items-center rounded-lg border border-border bg-surface px-1 py-0.5">
            <button
              type="button"
              onClick={() => changeFontSize(-1)}
              aria-label="Diminuir fonte do editor"
              className="p-1 text-muted-foreground hover:text-foreground transition cursor-pointer"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="px-1.5 font-mono text-[10px] text-muted-foreground tabular-nums">
              {fontSize}px
            </span>
            <button
              type="button"
              onClick={() => changeFontSize(1)}
              aria-label="Aumentar fonte do editor"
              className="p-1 text-muted-foreground hover:text-foreground transition cursor-pointer"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>

          {draftSavedAt && (
            <span className="hidden xl:inline-flex items-center gap-1 text-[11px] text-muted-foreground">
              <Check className="h-3 w-3 text-success" aria-hidden="true" />
              Salvo {draftSavedAt}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {/* Confirmação antes de resetar código */}
          <Confirm
            mode="popover"
            tone="warning"
            title="Restaurar código inicial?"
            description="Suas alterações neste exercício serão descartadas."
            confirmLabel="Restaurar"
            cancelLabel="Cancelar"
            onConfirm={handleReset}
          >
            <Button
              variant="outline"
              size="sm"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
            >
              <span className="hidden sm:inline">Resetar</span>
            </Button>
          </Confirm>

          {!isWeb && (
            <Button
              variant="brand"
              size="sm"
              loading={running}
              loadingText="Rodando..."
              leftIcon={<Play className="h-3.5 w-3.5" />}
              onClick={handleRun}
              tooltip="Atalho: Ctrl + Enter"
            >
              <span>Executar</span>
              <span className="hidden lg:inline-flex ml-1">
                <KbdGroup>
                  <Kbd size="xs" variant="ghost">
                    Mod
                  </Kbd>
                  <Kbd size="xs" variant="ghost">
                    ↵
                  </Kbd>
                </KbdGroup>
              </span>
            </Button>
          )}

          {trilhaSlug && exercicioSlug && (
            <Button
              variant={isCompleted ? "outline" : "success"}
              size="sm"
              loading={saving}
              leftIcon={
                isCompleted ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                ) : (
                  <Save className="h-3.5 w-3.5" />
                )
              }
              onClick={handleSaveSolution}
            >
              {isCompleted ? "Salvo" : "Concluir"}
            </Button>
          )}

          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            aria-label={isFullscreen ? "Sair da tela cheia" : "Expandir editor em tela cheia"}
            title={isFullscreen ? "Sair da tela cheia (Esc)" : "Tela cheia"}
            className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:text-foreground hover:bg-surface-hover transition cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </button>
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
            className="shrink-0 min-h-7 min-w-7 rounded border border-border bg-surface-muted px-2 py-0.5 font-mono text-xs font-medium text-foreground active:bg-brand active:text-brand-foreground"
          >
            {sym}
          </button>
        ))}
      </div>

      {/* Split Area: Editor (Esquerda) + Console / Preview (Direita) */}
      <div className="flex flex-1 min-h-0 flex-col lg:grid lg:grid-cols-2">
        {/* Monaco Editor */}
        <div className="relative w-full h-[360px] sm:h-[420px] lg:h-full lg:min-h-[360px]">
          <div className="absolute inset-0">
            <Editor
              height="100%"
              language={activeEditorLanguage}
              theme={theme === "dark" ? "vs-dark" : "light"}
              value={activeEditorValue}
              onChange={handleEditorChange}
              onMount={handleEditorMount}
              options={{
                minimap: { enabled: false },
                fontSize,
                lineNumbersMinChars: 3,
                padding: { top: 12, bottom: 12 },
                scrollBeyondLastLine: false,
                wordWrap: "on",
                automaticLayout: true,
              }}
            />
          </div>
        </div>

        {/* Console / Live Web Preview + Smart Output Validation */}
        <div className="flex flex-col border-t lg:border-t-0 lg:border-l border-border bg-surface-muted/60 min-h-0">
          <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileOutputOpen((v) => !v)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground transition cursor-pointer"
            >
              {isWeb ? (
                <>
                  <Eye className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  <span>Preview ao Vivo</span>
                </>
              ) : (
                <>
                  <Terminal className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  <span>Saída do Console</span>
                </>
              )}
              {execDurationMs !== null && !isWeb && (
                <span className="rounded bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground border border-border">
                  {execDurationMs}ms
                </span>
              )}
              {outputMatchesExpected === true && (
                <Badge variant="success" className="px-2 py-0.5 text-[10px]">
                  Saída Exata ✓
                </Badge>
              )}
            </button>

            <div className="flex items-center gap-2">
              {expectedOutput && !isWeb && output && !running && (
                <button
                  type="button"
                  onClick={() => setShowCompare((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-muted-foreground hover:text-foreground transition cursor-pointer"
                >
                  <SplitSquareHorizontal className="h-3 w-3" aria-hidden="true" />
                  <span>{showCompare ? "Ver só console" : "Comparar esperado"}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setMobileOutputOpen((v) => !v)}
                className="text-[11px] text-muted-foreground hover:text-foreground cursor-pointer lg:hidden"
              >
                {mobileOutputOpen ? "Ocultar" : "Expandir"}
              </button>
            </div>
          </div>

          {mobileOutputOpen && (
            <div className="h-44 sm:h-48 lg:h-auto lg:flex-1 min-h-0 border-t border-border p-3 bg-surface dark:bg-zinc-950/90 flex flex-col gap-2">
              {outputMatchesExpected === true && trilhaSlug && exercicioSlug && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-success-border bg-success-soft px-3 py-1.5 text-xs text-success-soft-foreground shrink-0">
                  <span className="font-medium">
                    Excelente! A saída corresponde exatamente ao exemplo esperado.
                  </span>
                  <div className="flex items-center gap-2">
                    {!isCompleted && (
                      <button
                        type="button"
                        onClick={handleSaveSolution}
                        className="font-bold underline cursor-pointer"
                      >
                        Salvar +25 XP
                      </button>
                    )}
                    {nextExerciseHref && (
                      <Link
                        href={nextExerciseHref}
                        className="inline-flex items-center gap-1 font-bold underline"
                      >
                        Próximo
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    )}
                  </div>
                </div>
              )}

              <div className="flex-1 min-h-0 overflow-auto">
                {isWeb ? (
                  <iframe
                    title="Preview do Exercício Web"
                    sandbox="allow-scripts"
                    srcDoc={webSrcDoc}
                    className="h-full w-full rounded-lg border border-border bg-white"
                  />
                ) : showCompare && expectedOutput ? (
                  <div className="grid h-full grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="rounded-lg border border-border bg-surface-muted/50 p-2.5 overflow-auto">
                      <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        Sua Saída
                      </p>
                      <pre
                        className={`font-mono text-xs whitespace-pre-wrap ${
                          hasError ? "text-danger" : "text-foreground"
                        }`}
                      >
                        {output || "(Vazio)"}
                      </pre>
                    </div>
                    <div className="rounded-lg border border-brand-border/60 bg-brand-soft/20 p-2.5 overflow-auto">
                      <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-brand">
                        Exemplo Esperado
                      </p>
                      <pre className="font-mono text-xs whitespace-pre-wrap text-foreground">
                        {expectedOutput}
                      </pre>
                    </div>
                  </div>
                ) : (
                  <pre
                    className={`font-mono text-xs leading-relaxed whitespace-pre-wrap ${
                      hasError ? "text-danger" : "text-foreground"
                    }`}
                  >
                    {output ||
                      "Pressione Ctrl+Enter ou clique em 'Executar' para testar seu código no Sandbox."}
                  </pre>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
