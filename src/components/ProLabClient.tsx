"use client";

import { useEffect, useMemo, useState } from "react";
import Editor from "@monaco-editor/react";
import {
  Briefcase,
  CheckCircle2,
  Code2,
  Lightbulb,
  Play,
  RotateCcw,
  Terminal,
  XCircle,
} from "lucide-react";
import { Badge, Button, Progress, SegmentedControl, toast, useTheme } from "lopes-ui";
import {
  PRO_LAB_STORAGE_KEY,
  PRO_LAB_TICKETS,
  type ProLabTicket,
  type TicketType,
} from "@/lib/pro-lab-tickets";
import { SpotlightCard } from "@/components/tech/SpotlightCard";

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

export function ProLabClient() {
  const { mode } = useTheme();
  const [filterType, setFilterType] = useState<string>("todos");
  const [selectedId, setSelectedId] = useState(PRO_LAB_TICKETS[0].id);
  const [codeByTicket, setCodeByTicket] = useState<Record<string, string>>({});
  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [output, setOutput] = useState<{ passed: boolean; log: string } | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(PRO_LAB_STORAGE_KEY);
      if (raw) setSolvedIds(JSON.parse(raw) as string[]);
    } catch {
      // ignore
    }
  }, []);

  const filteredTickets = useMemo(() => {
    if (filterType === "todos") return PRO_LAB_TICKETS;
    return PRO_LAB_TICKETS.filter((t) => t.type === filterType);
  }, [filterType]);

  const ticket: ProLabTicket =
    PRO_LAB_TICKETS.find((t) => t.id === selectedId) ?? PRO_LAB_TICKETS[0];
  const currentCode = codeByTicket[ticket.id] ?? ticket.starterCode;
  const isSolved = solvedIds.includes(ticket.id);
  const overallPct = Math.round((solvedIds.length / PRO_LAB_TICKETS.length) * 100);
  const virtualFileName =
    ticket.language === "java" ? "EstoqueService.java" : "solucao.js";
  const isDarkTheme = mode === "dark";

  function handleSelectTicket(id: string) {
    setSelectedId(id);
    setOutput(null);
    setShowHint(false);
  }

  async function handleRunTests() {
    setRunning(true);
    setOutput(null);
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

      const stdout = data.stdout ?? "";
      const stderr = data.stderr ?? data.error ?? "";
      const passed = data.code === 0 && stdout.includes(ticket.expectedMarker);

      setOutput({
        passed,
        log: passed
          ? "Todos os critérios de aceite foram validados pelos testes automatizados!"
          : stderr || stdout || "Os testes falharam. Revise os critérios de aceite.",
      });

      if (passed && !solvedIds.includes(ticket.id)) {
        const next = [...solvedIds, ticket.id];
        setSolvedIds(next);
        try {
          window.localStorage.setItem(PRO_LAB_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        toast.success(`Demanda ${ticket.code} concluída!`, {
          description: `+${ticket.xp} XP de referência no Laboratório Profissional`,
        });
      }
    } catch {
      setOutput({
        passed: false,
        log: "Erro ao comunicar com o executor de testes.",
      });
    } finally {
      setRunning(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Cabeçalho limpo + progresso */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary" className="gap-1.5 px-2.5 py-0.5 text-xs">
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              Etapa 5 — Experiência Profissional
            </Badge>
            <Badge variant="neutral" className="px-2.5 py-0.5 text-xs tabular-nums">
              {solvedIds.length}/{PRO_LAB_TICKETS.length} entregues
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Laboratório Profissional
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
            Resolva tickets reais simulados com contexto de negócio, critérios de aceite e validação automática via testes unitários.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:items-end">
          <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
            <span>Progresso do backlog</span>
            <div className="w-28">
              <Progress
                value={overallPct}
                size="sm"
                tone={overallPct === 100 ? "success" : "primary"}
              />
            </div>
            <span className="font-bold text-foreground tabular-nums">{overallPct}%</span>
          </div>
          <div className="overflow-x-auto max-w-full">
            <SegmentedControl
              size="sm"
              value={filterType}
              onChange={(val) => setFilterType(val)}
              data={[
                { value: "todos", label: "Todos" },
                { value: "Bugfix", label: "Bugfix" },
                { value: "Security", label: "Security" },
                { value: "Performance", label: "Performance" },
                { value: "Feature", label: "Feature" },
              ]}
            />
          </div>
        </div>
      </div>

      {/* Workbench em 2 colunas */}
      <div className="grid gap-5 lg:grid-cols-12 items-start">
        {/* Backlog de Tickets */}
        <aside className="lg:col-span-4 space-y-2.5">
          {filteredTickets.map((t) => {
            const active = t.id === ticket.id;
            const done = solvedIds.includes(t.id);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handleSelectTicket(t.id)}
                className={`w-full text-left rounded-2xl border p-4 transition cursor-pointer ${
                  active
                    ? "border-brand bg-brand-soft/35 shadow-xs"
                    : "border-border bg-card hover:border-brand/40 hover:bg-surface-hover"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-xs font-bold text-brand">
                      {t.code}
                    </span>
                    <Badge variant={TYPE_VARIANTS[t.type]} className="text-[10px]">
                      {t.type}
                    </Badge>
                    <Badge variant="neutral" className="text-[10px] font-mono">
                      {t.language.toUpperCase()}
                    </Badge>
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
                <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{t.difficulty}</span>
                  <span>•</span>
                  <span className="font-semibold text-foreground/80">{t.xp} XP</span>
                </div>
              </button>
            );
          })}
        </aside>

        {/* Área do Ticket Ativo + Editor Monaco */}
        <div className="lg:col-span-8 space-y-4">
          {/* Briefing e Critérios de Aceite */}
          <SpotlightCard className="rounded-2xl border-border bg-card p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-sm font-extrabold text-brand">
                  {ticket.code}
                </span>
                <Badge variant={TYPE_VARIANTS[ticket.type]}>{ticket.type}</Badge>
                <Badge variant="neutral">{ticket.difficulty}</Badge>
                <Badge variant="neutral">{ticket.xp} XP</Badge>
              </div>
              {isSolved && (
                <Badge variant="success" className="gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Entregue & Aprovado
                </Badge>
              )}
            </div>

            <div className="space-y-1.5">
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                {ticket.title}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {ticket.context}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-surface-muted/40 p-4 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Critérios de aceite
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-foreground">
                {ticket.acceptanceCriteria.map((c, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 mt-0.5 ${
                        isSolved ? "text-emerald-500" : "text-muted-foreground/45"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </SpotlightCard>

          {/* Editor de Código com Monaco integrado ao Tema */}
          <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <Code2 className="h-4 w-4 text-brand" aria-hidden="true" />
                <span className="font-mono">{virtualFileName}</span>
                <Badge variant="neutral" className="text-[10px]">
                  {ticket.language}
                </Badge>
              </div>

              <div className="flex items-center gap-1.5">
                <Button
                  variant="ghost"
                  size="sm"
                  leftIcon={<Lightbulb className="h-3.5 w-3.5" />}
                  onClick={() => setShowHint((v) => !v)}
                >
                  {showHint ? "Ocultar dica" : "Dica"}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                  onClick={() => {
                    setCodeByTicket((p) => ({ ...p, [ticket.id]: ticket.starterCode }));
                    setOutput(null);
                  }}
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

            {showHint && (
              <div className="border-b border-amber-500/25 bg-amber-500/8 px-4 py-3 text-xs sm:text-sm text-foreground flex items-start gap-2">
                <Lightbulb
                  className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  <strong>Dica:</strong> {ticket.hint}
                </span>
              </div>
            )}

            <div className="h-[320px] w-full">
              <Editor
                height="100%"
                language={ticket.language === "java" ? "java" : "javascript"}
                theme={isDarkTheme ? "vs-dark" : "vs"}
                value={currentCode}
                onChange={(val) =>
                  setCodeByTicket((p) => ({ ...p, [ticket.id]: val ?? "" }))
                }
                options={{
                  minimap: { enabled: false },
                  fontSize: 13,
                  lineHeight: 22,
                  scrollBeyondLastLine: false,
                  padding: { top: 14, bottom: 14 },
                  tabSize: 2,
                  automaticLayout: true,
                }}
              />
            </div>

            {/* Saída dos testes */}
            <div className="border-t border-border bg-surface-muted/35 px-4 py-3.5">
              {!output ? (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Terminal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    Clique em <strong>Rodar Testes</strong> para validar sua solução contra os critérios de aceite.
                  </span>
                </div>
              ) : (
                <div
                  className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                    output.passed
                      ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold mb-1">
                    {output.passed ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {output.passed ? "Todos os testes passaram!" : "Testes falharam"}
                    </span>
                  </div>
                  <pre className="font-mono whitespace-pre-wrap text-[12px]">
                    {output.log}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
