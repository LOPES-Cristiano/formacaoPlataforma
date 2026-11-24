"use client";

import { useEffect, useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  Lightbulb,
  Play,
  RotateCcw,
  Terminal,
  XCircle,
} from "lucide-react";
import { Badge, Button, Card, toast } from "lopes-ui";
import {
  PRO_LAB_STORAGE_KEY,
  PRO_LAB_TICKETS,
  type ProLabTicket,
  type TicketType,
} from "@/lib/pro-lab-tickets";

const TYPE_VARIANTS: Record<TicketType, "danger" | "info" | "warning" | "primary" | "success"> = {
  Bugfix: "danger",
  Feature: "info",
  Refactoring: "warning",
  Performance: "primary",
  Security: "danger",
  Testing: "success",
};

export function ProLabClient() {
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

  const ticket: ProLabTicket =
    PRO_LAB_TICKETS.find((t) => t.id === selectedId) ?? PRO_LAB_TICKETS[0];
  const currentCode = codeByTicket[ticket.id] ?? ticket.starterCode;
  const isSolved = solvedIds.includes(ticket.id);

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
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Badge variant="primary" className="gap-1">
              <Briefcase className="h-3.5 w-3.5" />
              Etapa 5 — Experiência Profissional
            </Badge>
            <Badge variant="neutral">
              {solvedIds.length}/{PRO_LAB_TICKETS.length} demandas entregues
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Laboratório Profissional
          </h1>
          <p className="mt-1 text-sm text-muted-foreground max-w-2xl">
            Simule o dia a dia de uma equipe de engenharia: receba tickets com contexto de negócio, critérios de aceite, código existente e valide sua solução com testes automatizados.
          </p>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Backlog de Tickets */}
        <div className="lg:col-span-4 space-y-2.5">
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
                    ? "border-brand bg-brand-soft/40 shadow-2xs"
                    : "border-border bg-surface hover:bg-surface-hover"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-xs font-bold text-brand">{t.code}</span>
                    <Badge variant={TYPE_VARIANTS[t.type]}>{t.type}</Badge>
                    <Badge variant="neutral">{t.language.toUpperCase()}</Badge>
                  </div>
                  {done && <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />}
                </div>
                <div className="text-sm font-semibold text-foreground">{t.title}</div>
                <div className="mt-1 flex items-center gap-2 text-[11px] text-muted-foreground">
                  <span>{t.difficulty}</span>
                  <span>•</span>
                  <span>{t.xp} XP</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detalhe do Ticket + Editor */}
        <div className="lg:col-span-8 space-y-4">
          <Card className="p-5 bg-surface space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold text-brand">{ticket.code}</span>
                <Badge variant={TYPE_VARIANTS[ticket.type]}>{ticket.type}</Badge>
                <Badge variant="neutral">{ticket.difficulty}</Badge>
              </div>
              {isSolved && (
                <Badge variant="success" className="gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Entregue & Aprovado
                </Badge>
              )}
            </div>

            <div>
              <h2 className="text-lg font-bold text-foreground">{ticket.title}</h2>
              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                {ticket.context}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-surface-muted/40 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                Critérios de aceite
              </div>
              <ul className="space-y-1.5 text-xs text-foreground">
                {ticket.acceptanceCriteria.map((c, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2
                      className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
                        isSolved ? "text-emerald-500" : "text-muted-foreground/50"
                      }`}
                    />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5 text-brand" />
                  <span>Código da demanda ({ticket.language})</span>
                </label>
                <div className="flex items-center gap-1.5">
                  <Button
                    variant="ghost"
                    size="sm"
                    leftIcon={<Lightbulb className="h-3.5 w-3.5" />}
                    onClick={() => setShowHint((v) => !v)}
                  >
                    {showHint ? "Ocultar dica" : "Ver dica"}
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
                </div>
              </div>

              {showHint && (
                <div className="rounded-lg border border-amber-500/35 bg-amber-500/10 p-3 text-xs text-foreground">
                  <strong>Dica:</strong> {ticket.hint}
                </div>
              )}

              <textarea
                rows={13}
                spellCheck={false}
                value={currentCode}
                onChange={(e) =>
                  setCodeByTicket((p) => ({ ...p, [ticket.id]: e.target.value }))
                }
                className="w-full rounded-xl border border-border bg-zinc-950 p-4 font-mono text-xs text-zinc-100 leading-relaxed focus:outline-none focus:ring-2 focus:ring-brand/40"
              />
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="brand"
                loading={running}
                leftIcon={<Play className="h-4 w-4" />}
                onClick={() => void handleRunTests()}
              >
                Rodar Testes dos Critérios de Aceite
              </Button>
            </div>

            {output && (
              <div
                className={`rounded-xl border p-4 text-xs font-mono whitespace-pre-wrap ${
                  output.passed
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                    : "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                }`}
              >
                <div className="flex items-center gap-2 font-sans font-bold mb-1">
                  {output.passed ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                  ) : (
                    <XCircle className="h-4 w-4 shrink-0" />
                  )}
                  <span>{output.passed ? "Testes aprovados!" : "Testes falharam"}</span>
                </div>
                {output.log}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
