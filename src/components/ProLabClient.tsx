"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import Editor, { type OnMount } from "@monaco-editor/react";
import {
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  Columns2,
  Copy,
  FileCode2,
  FlaskConical,
  Lightbulb,
  ListTodo,
  Maximize2,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  XCircle,
} from "lucide-react";
import {
  Button,
  Drawer,
  Progress,
  SplitPane,
  toast,
  useTheme,
} from "lopes-ui";
import {
  PRO_LAB_DRAFTS_STORAGE_KEY,
  PRO_LAB_STORAGE_KEY,
  PRO_LAB_TICKETS,
  type ProLabTicket,
  type TicketPriority,
  type TicketType,
} from "@/lib/pro-lab-tickets";
import { Pill } from "@/components/tech/Pill";

const TYPE_VARIANTS: Record<
  TicketType,
  "danger" | "info" | "warning" | "primary" | "success"
> = {
  Bugfix: "danger",
  Feature: "info",
  Refactoring: "warning",
  Performance: "primary",
  Security: "danger",
  Testing: "success",
};

const PRIORITY_STYLES: Record<TicketPriority, string> = {
  "P0 Crítico":
    "border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300",
  "P1 Alta":
    "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  "P2 Média":
    "border-sky-500/35 bg-sky-500/10 text-sky-700 dark:text-sky-300",
};

const FILTER_OPTIONS: Array<{ value: string; label: string }> = [
  { value: "todos", label: "Todos" },
  { value: "Bugfix", label: "Bugfix" },
  { value: "Security", label: "Security" },
  { value: "Performance", label: "Performance" },
  { value: "Feature", label: "Feature" },
];

type SpecTab = "spec" | "tests";
type MobileView = "spec" | "editor";

interface TestRunOutput {
  passed: boolean;
  log: string;
  durationMs: number;
}

export function ProLabClient() {
  const { mode } = useTheme();
  const baseId = useId();

  const [filterType, setFilterType] = useState<string>("todos");
  const [selectedId, setSelectedId] = useState(PRO_LAB_TICKETS[0].id);
  const [codeByTicket, setCodeByTicket] = useState<Record<string, string>>({});
  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showHarness, setShowHarness] = useState(false);
  const [specTab, setSpecTab] = useState<SpecTab>("spec");
  const [mobileView, setMobileView] = useState<MobileView>("spec");
  const [focusEditor, setFocusEditor] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [liveStatus, setLiveStatus] = useState("");
  const [isDesktop, setIsDesktop] = useState(true);
  const [output, setOutput] = useState<TestRunOutput | null>(null);

  const runTestsRef = useRef<() => void>(() => {});
  const specTabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    try {
      const rawSolved = window.localStorage.getItem(PRO_LAB_STORAGE_KEY);
      if (rawSolved) setSolvedIds(JSON.parse(rawSolved) as string[]);
      const rawDrafts = window.localStorage.getItem(PRO_LAB_DRAFTS_STORAGE_KEY);
      if (rawDrafts) setCodeByTicket(JSON.parse(rawDrafts) as Record<string, string>);
    } catch {
      // ignore storage errors
    }
  }, []);

  const filteredTickets = useMemo(() => {
    if (filterType === "todos") return PRO_LAB_TICKETS;
    return PRO_LAB_TICKETS.filter((t) => t.type === filterType);
  }, [filterType]);

  const ticket: ProLabTicket =
    PRO_LAB_TICKETS.find((t) => t.id === selectedId) ?? PRO_LAB_TICKETS[0];

  const currentCode = codeByTicket[ticket.id] ?? ticket.starterCode;
  const isModified = currentCode.trim() !== ticket.starterCode.trim();
  const isSolved = solvedIds.includes(ticket.id);
  const overallPct = Math.round((solvedIds.length / PRO_LAB_TICKETS.length) * 100);
  const earnedXp = useMemo(
    () =>
      PRO_LAB_TICKETS.filter((t) => solvedIds.includes(t.id)).reduce(
        (sum, t) => sum + t.xp,
        0
      ),
    [solvedIds]
  );
  const totalXp = useMemo(
    () => PRO_LAB_TICKETS.reduce((sum, t) => sum + t.xp, 0),
    []
  );
  const isDarkTheme = mode === "dark";

  const nextTicket = useMemo(() => {
    const currentIdx = PRO_LAB_TICKETS.findIndex((t) => t.id === ticket.id);
    const unsolvedAfter = PRO_LAB_TICKETS.slice(currentIdx + 1).find(
      (t) => !solvedIds.includes(t.id)
    );
    if (unsolvedAfter) return unsolvedAfter;
    const anyUnsolved = PRO_LAB_TICKETS.find(
      (t) => t.id !== ticket.id && !solvedIds.includes(t.id)
    );
    if (anyUnsolved) return anyUnsolved;
    return PRO_LAB_TICKETS[(currentIdx + 1) % PRO_LAB_TICKETS.length];
  }, [ticket.id, solvedIds]);

  const saveDraft = useCallback((ticketId: string, nextCode: string) => {
    setCodeByTicket((prev) => {
      const updated = { ...prev, [ticketId]: nextCode };
      try {
        window.localStorage.setItem(
          PRO_LAB_DRAFTS_STORAGE_KEY,
          JSON.stringify(updated)
        );
      } catch {
        // ignore storage errors
      }
      return updated;
    });
  }, []);

  function handleSelectTicket(id: string) {
    setSelectedId(id);
    setOutput(null);
    setShowHint(false);
    setShowHarness(false);
    setSpecTab("spec");
    setDrawerOpen(false);
    const picked = PRO_LAB_TICKETS.find((t) => t.id === id);
    if (picked) {
      setLiveStatus(`Ticket ${picked.code} selecionado: ${picked.title}`);
    }
  }

  function handleResetCode() {
    saveDraft(ticket.id, ticket.starterCode);
    setOutput(null);
    setLiveStatus("Código restaurado para o estado inicial do ticket.");
  }

  async function handleCopyCode() {
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      setLiveStatus("Código copiado para a área de transferência.");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setLiveStatus("Não foi possível copiar o código.");
    }
  }

  const handleRunTests = useCallback(async () => {
    setRunning(true);
    setOutput(null);
    const startedAt = performance.now();
    try {
      const fullCode = `${currentCode}\n\n${ticket.testHarness}`;
      const res = await fetch("/api/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: ticket.language,
          code: fullCode,
          mode: "run",
        }),
      });
      const data = (await res.json()) as {
        stdout?: string;
        stderr?: string;
        error?: string;
        code?: number;
      };

      const durationMs = Math.max(1, Math.round(performance.now() - startedAt));
      const stdout = data.stdout ?? "";
      const stderr = data.stderr ?? data.error ?? "";
      const passed = data.code === 0 && stdout.includes(ticket.expectedMarker);

      setOutput({
        passed,
        durationMs,
        log: passed
          ? "Todos os critérios de aceite foram validados pelos testes automatizados."
          : stderr || stdout || "Os testes falharam. Revise os critérios de aceite.",
      });

      setLiveStatus(
        passed
          ? `Todos os testes passaram para o ticket ${ticket.code}.`
          : `Os testes falharam para o ticket ${ticket.code}.`
      );

      if (passed && !solvedIds.includes(ticket.id)) {
        const next = [...solvedIds, ticket.id];
        setSolvedIds(next);
        try {
          window.localStorage.setItem(PRO_LAB_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        toast.success(`Demanda ${ticket.code} aprovada!`, {
          description: `+${ticket.xp} XP de referência no Laboratório Profissional`,
        });
      }
    } catch {
      setOutput({
        passed: false,
        durationMs: Math.max(1, Math.round(performance.now() - startedAt)),
        log: "Erro ao comunicar com o executor de testes. Tente novamente.",
      });
      setLiveStatus("Erro ao comunicar com o executor de testes.");
    } finally {
      setRunning(false);
    }
  }, [currentCode, solvedIds, ticket]);

  useEffect(() => {
    runTestsRef.current = () => {
      void handleRunTests();
    };
  }, [handleRunTests]);

  const handleEditorMount: OnMount = (editor, monaco) => {
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      runTestsRef.current();
    });
  };

  function handleSpecTabKeyDown(e: React.KeyboardEvent, idx: number) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const nextIdx = idx === 0 ? 1 : 0;
      setSpecTab(nextIdx === 0 ? "spec" : "tests");
      specTabRefs.current[nextIdx]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      setSpecTab("spec");
      specTabRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      setSpecTab("tests");
      specTabRefs.current[1]?.focus();
    }
  }

  /* -------------------------------------------------------------------------
     PAINEL ESQUERDO: ESPECIFICAÇÃO DO TICKET & CASOS DE TESTE
     ------------------------------------------------------------------------- */
  const specPaneContent = (
    <div className="flex h-full flex-col bg-card overflow-hidden">
      {/* Cabeçalho do Ticket */}
      <div className="border-b border-border px-5 py-4 space-y-3 shrink-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-sm font-extrabold text-brand">
              {ticket.code}
            </span>
            <Pill variant={TYPE_VARIANTS[ticket.type]} className="text-[11px]">
              {ticket.type}
            </Pill>
            <span
              className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-bold ${PRIORITY_STYLES[ticket.priority]}`}
            >
              {ticket.priority}
            </span>
          </div>

          {isSolved ? (
            <Pill variant="success" className="inline-flex items-center gap-1 text-[11px]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Aprovado
            </Pill>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground tabular-nums">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              ~{ticket.estimatedMin} min
            </span>
          )}
        </div>

        <h2 className="text-base sm:text-lg font-extrabold tracking-tight text-foreground leading-snug">
          {ticket.title}
        </h2>

        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <Pill variant="neutral" className="text-[10px] font-mono">
            {ticket.language.toUpperCase()}
          </Pill>
          <span>•</span>
          <span>{ticket.difficulty}</span>
          <span>•</span>
          <span className="font-semibold text-foreground">{ticket.xp} XP</span>
        </div>
      </div>

      {/* Abas da Especificação (WAI-ARIA Tabs com underline em borda) */}
      <div
        role="tablist"
        aria-label="Detalhes da demanda"
        className="flex items-center border-b border-border bg-surface-muted/30 px-3 shrink-0"
      >
        {(
          [
            { id: "spec", label: "Especificação", icon: ListTodo },
            {
              id: "tests",
              label: `Casos de Teste (${ticket.testCases.length})`,
              icon: FlaskConical,
            },
          ] as const
        ).map((tab, idx) => {
          const selected = specTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                specTabRefs.current[idx] = el;
              }}
              id={`${baseId}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setSpecTab(tab.id)}
              onKeyDown={(e) => handleSpecTabKeyDown(e, idx)}
              className={`relative inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand ${
                selected
                  ? "text-brand after:content-[''] after:absolute after:inset-x-2 after:bottom-0 after:border-b-2 after:border-brand"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Conteúdo das Abas */}
      <div className="flex-1 overflow-y-auto thin-scrollbar">
        {/* Painel 1: Especificação */}
        <div
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-spec`}
          hidden={specTab !== "spec"}
          tabIndex={specTab === "spec" ? 0 : undefined}
        >
          <div className="p-5 space-y-5">
            <div className="space-y-1.5">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Contexto de negócio
              </h3>
              <p className="text-sm text-foreground/90 leading-relaxed">
                {ticket.context}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-surface-muted/35 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Critérios de aceite
                </h3>
                <span className="text-[11px] font-semibold text-muted-foreground tabular-nums">
                  {isSolved || output?.passed
                    ? `${ticket.acceptanceCriteria.length}/${ticket.acceptanceCriteria.length} ok`
                    : `${ticket.acceptanceCriteria.length} requisitos`}
                </span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-[13px] text-foreground">
                {ticket.acceptanceCriteria.map((criterion, idx) => {
                  const met = isSolved || Boolean(output?.passed);
                  return (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 mt-0.5 transition-colors ${
                          met ? "text-emerald-500" : "text-muted-foreground/45"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{criterion}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Dica do Tech Lead (Disclosure acessível) */}
            <div className="rounded-xl border border-border overflow-hidden">
              <button
                type="button"
                aria-expanded={showHint}
                onClick={() => setShowHint((v) => !v)}
                className="w-full flex items-center justify-between gap-2 px-4 py-3 text-left text-xs font-semibold text-foreground hover:bg-surface-hover transition cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Lightbulb
                    className="h-4 w-4 text-amber-500 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Dica do Tech Lead</span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-muted-foreground transition-transform ${
                    showHint ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {showHint && (
                <div className="border-t border-amber-500/20 bg-amber-500/8 px-4 py-3 text-xs sm:text-[13px] text-foreground leading-relaxed">
                  {ticket.hint}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Painel 2: Casos de Teste */}
        <div
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-tests`}
          hidden={specTab !== "tests"}
          tabIndex={specTab === "tests" ? 0 : undefined}
        >
          <div className="p-5 space-y-4">
            <p className="text-xs text-muted-foreground leading-relaxed">
              Ao clicar em <strong className="text-foreground">Rodar Testes</strong> (ou{" "}
              <kbd className="rounded border border-border bg-surface-muted px-1 py-0.5 font-mono text-[10px]">
                Ctrl+Enter
              </kbd>
              ), sua implementação é validada automaticamente contra os cenários abaixo:
            </p>

            <ul className="space-y-2">
              {ticket.testCases.map((tc, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl border border-border bg-surface-muted/35 px-3.5 py-2.5 text-xs text-foreground"
                >
                  <span className="font-mono text-[10px] font-bold text-brand mt-0.5 shrink-0">
                    T{idx + 1}
                  </span>
                  <span className="leading-relaxed">{tc}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-xl border border-border overflow-hidden">
              <button
                type="button"
                aria-expanded={showHarness}
                onClick={() => setShowHarness((v) => !v)}
                className="w-full flex items-center justify-between gap-2 px-4 py-2.5 text-left text-xs font-semibold text-foreground hover:bg-surface-hover transition cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <FileCode2 className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  <span>Inspecionar código dos testes</span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-muted-foreground transition-transform ${
                    showHarness ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {showHarness && (
                <pre className="border-t border-border bg-surface-muted/60 p-3.5 font-mono text-[11px] text-foreground overflow-x-auto leading-relaxed">
                  <code>{ticket.testHarness.trim()}</code>
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  /* -------------------------------------------------------------------------
     PAINEL DIREITO: EDITOR MONACO + CONSOLE DE TESTES INTEGRADO
     ------------------------------------------------------------------------- */
  const editorPaneContent = (
    <div className="flex h-full flex-col bg-card overflow-hidden">
      {/* Toolbar do Editor (WAI-ARIA role="toolbar") */}
      <div
        role="toolbar"
        aria-label="Ações do editor de código"
        className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/45 px-3.5 py-2 shrink-0"
      >
        <div className="flex items-center gap-2 min-w-0">
          <Code2 className="h-4 w-4 text-brand shrink-0" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold text-foreground truncate">
            {ticket.fileName}
          </span>
          {isModified && (
            <span
              className="h-2 w-2 rounded-full bg-amber-500 shrink-0"
              title="Alterações salvas localmente"
              aria-label="Arquivo modificado"
            />
          )}
        </div>

        <div className="flex items-center gap-1.5" role="group" aria-label="Controles de execução">
          <Button
            variant="ghost"
            size="sm"
            leftIcon={
              copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )
            }
            onClick={() => void handleCopyCode()}
          >
            {copied ? "Copiado" : "Copiar"}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            disabled={!isModified}
            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
            onClick={handleResetCode}
          >
            Resetar
          </Button>
          <Button
            variant="brand"
            size="sm"
            loading={running}
            leftIcon={<Play className="h-3.5 w-3.5" />}
            onClick={() => void handleRunTests()}
          >
            Rodar Testes
          </Button>
        </div>
      </div>

      {/* Editor Monaco expansível */}
      <div className="flex-1 min-h-[340px] w-full">
        <Editor
          height="100%"
          language={ticket.language === "java" ? "java" : "javascript"}
          theme={isDarkTheme ? "vs-dark" : "vs"}
          value={currentCode}
          onMount={handleEditorMount}
          onChange={(val) => saveDraft(ticket.id, val ?? "")}
          options={{
            minimap: { enabled: false },
            fontSize: 13.5,
            lineHeight: 22,
            scrollBeyondLastLine: false,
            padding: { top: 14, bottom: 14 },
            tabSize: 2,
            automaticLayout: true,
            renderLineHighlight: "line",
          }}
        />
      </div>

      {/* Console Integrado de Testes */}
      <div className="border-t border-border bg-surface-muted/35 px-4 py-3 shrink-0">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            <Terminal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Saída dos Testes</span>
          </div>
          {output ? (
            <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
              {output.durationMs}ms
            </span>
          ) : (
            <span className="hidden sm:inline text-[11px] text-muted-foreground">
              Atalho:{" "}
              <kbd className="rounded border border-border bg-surface px-1 py-0.5 font-mono text-[10px]">
                Ctrl+Enter
              </kbd>
            </span>
          )}
        </div>

        {!output ? (
          <p className="text-xs text-muted-foreground">
            Edite o código acima e clique em{" "}
            <strong className="text-foreground">Rodar Testes</strong> para validar os critérios de
            aceite.
          </p>
        ) : output.passed ? (
          <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5 text-emerald-700 dark:text-emerald-300">
              <div className="flex items-center gap-2 text-xs font-bold">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>PR Aprovado • Todos os testes passaram (+{ticket.xp} XP)</span>
              </div>
              <p className="text-xs opacity-90">{output.log}</p>
            </div>
            {nextTicket && nextTicket.id !== ticket.id && (
              <Button
                variant="brand"
                size="sm"
                rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                onClick={() => handleSelectTicket(nextTicket.id)}
                className="shrink-0"
              >
                Próximo: {nextTicket.code}
              </Button>
            )}
          </div>
        ) : (
          <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 space-y-2 text-rose-700 dark:text-rose-300">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold">
                <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Testes falharam</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSpecTab("spec");
                  setShowHint(true);
                  if (!isDesktop) setMobileView("spec");
                }}
                className="inline-flex items-center gap-1 text-[11px] font-semibold underline hover:opacity-80 cursor-pointer"
              >
                <Lightbulb className="h-3 w-3" aria-hidden="true" />
                Ver dica do Tech Lead
              </button>
            </div>
            <pre className="font-mono whitespace-pre-wrap text-[12px] max-h-28 overflow-y-auto thin-scrollbar">
              {output.log}
            </pre>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <p role="status" aria-live="polite" className="sr-only">
        {liveStatus}
      </p>

      {/* Cabeçalho compacto da Sprint */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <Pill variant="primary" className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs">
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              Lab Pro • Sprint Ativa
            </Pill>
            <Pill variant="neutral" className="px-2.5 py-0.5 text-xs tabular-nums">
              {solvedIds.length}/{PRO_LAB_TICKETS.length} entregues
            </Pill>
            <Pill variant="neutral" className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs tabular-nums">
              <Sparkles className="h-3 w-3 text-amber-500" aria-hidden="true" />
              {earnedXp}/{totalXp} XP
            </Pill>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
            Laboratório Profissional
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground mr-1">
            <div className="w-24">
              <Progress
                value={overallPct}
                size="sm"
                tone={overallPct === 100 ? "success" : "primary"}
              />
            </div>
            <span className="font-bold text-foreground tabular-nums">{overallPct}%</span>
          </div>

          <Button
            variant="outline"
            size="sm"
            leftIcon={<ListTodo className="h-4 w-4" />}
            onClick={() => setDrawerOpen(true)}
          >
            Backlog ({PRO_LAB_TICKETS.length})
          </Button>

          {isDesktop && (
            <Button
              variant="ghost"
              size="sm"
              aria-pressed={focusEditor}
              leftIcon={
                focusEditor ? (
                  <Columns2 className="h-4 w-4" />
                ) : (
                  <Maximize2 className="h-4 w-4" />
                )
              }
              onClick={() => setFocusEditor((v) => !v)}
            >
              {focusEditor ? "Dividir tela" : "Foco no código"}
            </Button>
          )}
        </div>
      </div>

      {/* Faixa rápida de seleção de tickets + filtro */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
        <div
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
          role="group"
          aria-label="Filtrar tickets por categoria"
        >
          {FILTER_OPTIONS.map((opt) => {
            const count =
              opt.value === "todos"
                ? PRO_LAB_TICKETS.length
                : PRO_LAB_TICKETS.filter((t) => t.type === opt.value).length;
            const active = filterType === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilterType(opt.value)}
                className={`shrink-0 inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "border-brand bg-brand-soft/45 text-brand"
                    : "border-border bg-card text-muted-foreground hover:text-foreground hover:bg-surface-hover"
                }`}
              >
                <span>{opt.label}</span>
                <span className="font-mono text-[10px] opacity-75">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="hidden sm:block h-4 w-px bg-border shrink-0" aria-hidden="true" />

        <div className="no-scrollbar scroll-fade-x flex flex-1 items-center gap-1.5 overflow-x-auto pb-0.5">
          {filteredTickets.map((t) => {
            const active = t.id === ticket.id;
            const done = solvedIds.includes(t.id);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handleSelectTicket(t.id)}
                className={`shrink-0 inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs transition cursor-pointer ${
                  active
                    ? "border-brand bg-brand text-brand-foreground font-semibold shadow-2xs"
                    : "border-border bg-card text-foreground/85 hover:border-brand/40 hover:bg-surface-hover"
                }`}
              >
                <span className="font-mono text-[11px] font-bold">{t.code}</span>
                <span className="max-w-[160px] truncate">{t.title}</span>
                {done && (
                  <CheckCircle2
                    className={`h-3.5 w-3.5 shrink-0 ${
                      active ? "text-brand-foreground" : "text-emerald-500"
                    }`}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Seletor Mobile (Especificação vs Código) */}
      {!isDesktop && (
        <div
          role="tablist"
          aria-label="Alternar entre especificação e editor"
          className="grid grid-cols-2 rounded-xl border border-border bg-surface-muted/40 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileView === "spec"}
            onClick={() => setMobileView("spec")}
            className={`rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
              mobileView === "spec"
                ? "bg-card text-foreground shadow-2xs"
                : "text-muted-foreground"
            }`}
          >
            Especificação
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileView === "editor"}
            onClick={() => setMobileView("editor")}
            className={`rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
              mobileView === "editor"
                ? "bg-card text-foreground shadow-2xs"
                : "text-muted-foreground"
            }`}
          >
            Código & Testes
          </button>
        </div>
      )}

      {/* Workbench Principal (SplitPane redimensionável no desktop) */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-xs lg:h-[calc(100vh-15rem)] lg:min-h-[560px]">
        {isDesktop ? (
          focusEditor ? (
            editorPaneContent
          ) : (
            <SplitPane
              direction="horizontal"
              defaultSplit={42}
              minFirst={28}
              maxFirst={60}
              withHandle
              collapsible
              showCollapseButtons
              storageKey="formacao_pro_lab_split_v2"
              className="h-full"
              first={specPaneContent}
              second={editorPaneContent}
            />
          )
        ) : mobileView === "spec" ? (
          specPaneContent
        ) : (
          editorPaneContent
        )}
      </div>

      {/* Drawer do Backlog Completo */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        side="left"
        size="sm"
        title="Backlog da Sprint"
        description={`${solvedIds.length} de ${PRO_LAB_TICKETS.length} demandas entregues (${earnedXp} XP)`}
      >
        <div className="space-y-2.5">
          {PRO_LAB_TICKETS.map((t) => {
            const active = t.id === ticket.id;
            const done = solvedIds.includes(t.id);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handleSelectTicket(t.id)}
                className={`w-full text-left rounded-xl border p-3.5 transition cursor-pointer ${
                  active
                    ? "border-brand bg-brand-soft/35"
                    : "border-border bg-surface hover:border-brand/40 hover:bg-surface-hover"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-xs font-bold text-brand">
                      {t.code}
                    </span>
                    <Pill variant={TYPE_VARIANTS[t.type]} className="text-[10px]">
                      {t.type}
                    </Pill>
                    <Pill variant="neutral" className="text-[10px] font-mono">
                      {t.language.toUpperCase()}
                    </Pill>
                  </div>
                  {done && (
                    <CheckCircle2
                      className="h-4 w-4 text-emerald-500 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="text-sm font-bold text-foreground leading-snug">
                  {t.title}
                </p>
                <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>
                    {t.difficulty} • ~{t.estimatedMin} min
                  </span>
                  <span className="font-semibold text-foreground">{t.xp} XP</span>
                </div>
              </button>
            );
          })}
        </div>
      </Drawer>
    </div>
  );
}
