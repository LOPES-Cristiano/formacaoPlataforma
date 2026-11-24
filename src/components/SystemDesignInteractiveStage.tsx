"use client";

import { useCallback, useEffect, useId, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Code2,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { Badge, Button } from "lopes-ui";
import type {
  PedagogicalBeat,
  SdDiagramNode,
  SdPacketKind,
  SystemDesignLesson,
} from "@/lib/system-design-lessons";

interface SystemDesignInteractiveStageProps {
  lesson: SystemDesignLesson;
  nextExerciseHref?: string | null;
  nextExerciseTitle?: string | null;
  onSwitchToCode?: () => void;
}

const BEAT_STYLES: Record<
  PedagogicalBeat,
  { bg: string; text: string; border: string }
> = {
  CONTEXTO: {
    bg: "bg-sky-500/12",
    text: "text-sky-700 dark:text-sky-300",
    border: "border-sky-500/30",
  },
  PROBLEMA: {
    bg: "bg-rose-500/12",
    text: "text-rose-700 dark:text-rose-300",
    border: "border-rose-500/30",
  },
  SOLUÇÃO: {
    bg: "bg-emerald-500/12",
    text: "text-emerald-700 dark:text-emerald-300",
    border: "border-emerald-500/30",
  },
  TÉCNICA: {
    bg: "bg-violet-500/12",
    text: "text-violet-700 dark:text-violet-300",
    border: "border-violet-500/30",
  },
  CASO: {
    bg: "bg-amber-500/12",
    text: "text-amber-700 dark:text-amber-300",
    border: "border-amber-500/30",
  },
  RESUMO: {
    bg: "bg-brand-soft",
    text: "text-brand",
    border: "border-brand-border",
  },
};

const PACKET_META: Record<
  SdPacketKind,
  { color: string; label: string }
> = {
  request: { color: "#0ea5e9", label: "Requisição" },
  response: { color: "#10b981", label: "Resposta / HIT" },
  miss: { color: "#f59e0b", label: "Cache MISS" },
  error: { color: "#f43f5e", label: "Erro / Falha" },
  async: { color: "#8b5cf6", label: "Evento Assíncrono" },
  sync: { color: "#64748b", label: "Leitura / Escrita DB" },
};

const NODE_COLORS: Record<
  SdDiagramNode["kind"],
  { fill: string; stroke: string; badge: string }
> = {
  users: { fill: "rgba(14,165,233,0.12)", stroke: "#0ea5e9", badge: "CLI" },
  lb: { fill: "rgba(245,158,11,0.14)", stroke: "#d97706", badge: "LB" },
  server: { fill: "rgba(59,130,246,0.14)", stroke: "#2563eb", badge: "API" },
  cache: { fill: "rgba(16,185,129,0.14)", stroke: "#059669", badge: "RAM" },
  cdn: { fill: "rgba(20,184,166,0.14)", stroke: "#0d9488", badge: "CDN" },
  db: { fill: "rgba(139,92,246,0.14)", stroke: "#7c3aed", badge: "DB" },
  queue: { fill: "rgba(249,115,22,0.14)", stroke: "#ea580c", badge: "MQ" },
  worker: { fill: "rgba(99,102,241,0.14)", stroke: "#4f46e5", badge: "WRK" },
  limiter: { fill: "rgba(236,72,153,0.14)", stroke: "#db2777", badge: "RL" },
  breaker: { fill: "rgba(245,158,11,0.16)", stroke: "#b45309", badge: "CB" },
  ring: { fill: "rgba(168,85,247,0.14)", stroke: "#9333ea", badge: "RING" },
  analytics: { fill: "rgba(34,197,94,0.14)", stroke: "#16a34a", badge: "BI" },
};

function RichInlineText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
          return (
            <code
              key={i}
              className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[0.9em] text-foreground border border-border/60"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
          return (
            <strong key={i} className="font-semibold text-foreground">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

export function SystemDesignInteractiveStage({
  lesson,
  nextExerciseHref,
  nextExerciseTitle,
  onSwitchToCode,
}: SystemDesignInteractiveStageProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [maxReachedStep, setMaxReachedStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);
  const tableCaptionId = useId();
  const gridPatternId = useId();

  useEffect(() => {
    setStepIdx(0);
    setMaxReachedStep(0);
    setPaused(false);
    setReplayNonce(0);
  }, [lesson.exSlug]);

  const goToStep = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(lesson.steps.length - 1, idx));
      setStepIdx(clamped);
      setMaxReachedStep((prev) => Math.max(prev, clamped));
    },
    [lesson.steps.length]
  );

  const handleReplay = useCallback(() => {
    setPaused(false);
    setReplayNonce((n) => n + 1);
  }, []);

  // Atalhos de teclado (← → passo, R repetir, Space pausar) quando fora de inputs
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable ||
          target.closest(".monaco-editor"))
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goToStep(stepIdx + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToStep(stepIdx - 1);
      } else if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        handleReplay();
      } else if (e.key === " ") {
        e.preventDefault();
        setPaused((p) => !p);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goToStep, handleReplay, stepIdx]);

  const step = lesson.steps[stepIdx] ?? lesson.steps[0];
  const prevStep = stepIdx > 0 ? lesson.steps[stepIdx - 1] : null;
  const nextStep =
    stepIdx < lesson.steps.length - 1 ? lesson.steps[stepIdx + 1] : null;

  const nodeById = useMemo(
    () => new Map(step.nodes.map((n) => [n.id, n])),
    [step.nodes]
  );

  const activePacketKinds = useMemo(() => {
    const kinds = new Set<SdPacketKind>();
    for (const edge of step.edges) {
      if (edge.packet) kinds.add(edge.packet);
    }
    return Array.from(kinds);
  }, [step.edges]);

  const beatStyle = BEAT_STYLES[step.beat];

  return (
    <div className="flex flex-col gap-4">
      {/* Cabeçalho da Lição */}
      <div className="rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand">
              {lesson.chapter}
            </span>
            <Badge variant="neutral" className="text-[10px]">
              ~{lesson.estimatedMinutes} min
            </Badge>
            <Badge variant="neutral" className="text-[10px]">
              {lesson.difficulty}
            </Badge>
            <Badge variant="neutral" className="text-[10px]">
              {lesson.steps.length} passos
            </Badge>
          </div>

          {onSwitchToCode && (
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Code2 className="h-3.5 w-3.5" />}
              onClick={onSwitchToCode}
            >
              Praticar no Código
            </Button>
          )}
        </div>

        <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-foreground">
          {lesson.title}
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          {lesson.hook}
        </p>
      </div>

      {/* Grade Principal: Palco Visual + Narrativa */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        {/* Coluna Central: KPIs + Diagrama SVG + Stepper */}
        <div className="xl:col-span-7 flex flex-col gap-3">
          {/* Faixa de KPIs Vivos */}
          <div
            className="grid gap-2"
            style={{
              gridTemplateColumns: `repeat(${Math.min(step.kpis.length, 5)}, minmax(0, 1fr))`,
            }}
          >
            {step.kpis.map((kpi) => {
              const toneClass =
                kpi.tone === "good"
                  ? "text-emerald-600 dark:text-emerald-400"
                  : kpi.tone === "warn"
                  ? "text-amber-600 dark:text-amber-400"
                  : kpi.tone === "bad"
                  ? "text-rose-600 dark:text-rose-400"
                  : "text-foreground";
              return (
                <div
                  key={kpi.label}
                  className="rounded-xl border border-border bg-card px-3 py-2.5 shadow-2xs"
                >
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground truncate">
                    {kpi.label}
                  </p>
                  <p
                    className={`mt-0.5 text-sm sm:text-base font-extrabold tabular-nums truncate ${toneClass}`}
                  >
                    {kpi.value}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Palco SVG Interativo */}
          <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 bg-surface-muted/45 px-3.5 py-2">
              <div className="flex flex-wrap items-center gap-3">
                {activePacketKinds.map((kind) => (
                  <span
                    key={kind}
                    className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: PACKET_META[kind].color }}
                      aria-hidden="true"
                    />
                    {PACKET_META[kind].label}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-1 text-[11px] font-medium text-foreground hover:bg-surface-hover transition cursor-pointer"
                  title="Repetir animação (R)"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Repetir
                </button>
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-1 text-[11px] font-medium text-foreground hover:bg-surface-hover transition cursor-pointer"
                  title={paused ? "Retomar animação (Space)" : "Pausar animação (Space)"}
                >
                  {paused ? (
                    <>
                      <Play className="h-3 w-3" aria-hidden="true" />
                      Retomar
                    </>
                  ) : (
                    <>
                      <Pause className="h-3 w-3" aria-hidden="true" />
                      Pausar
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="relative bg-surface-muted/25">
              <svg
                key={`${lesson.exSlug}-${stepIdx}-${replayNonce}`}
                viewBox="0 0 800 360"
                role="img"
                aria-label={`Diagrama arquitetural: ${step.title}`}
                className={`w-full h-auto block select-none ${
                  paused ? "sd-stage-paused" : ""
                }`}
              >
                <defs>
                  <pattern
                    id={gridPatternId}
                    width="32"
                    height="32"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 16 0 L 32 16 L 16 32 L 0 16 Z"
                      fill="none"
                      stroke="currentColor"
                      strokeOpacity="0.06"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>

                {/* Fundo com grade isométrica sutil */}
                <rect
                  x="0"
                  y="0"
                  width="800"
                  height="360"
                  fill={`url(#${gridPatternId})`}
                  className="text-foreground"
                />

                {/* Conexões e pacotes animados */}
                {step.edges.map((edge, idx) => {
                  const from = nodeById.get(edge.from);
                  const to = nodeById.get(edge.to);
                  if (!from || !to) return null;

                  const packetColor = edge.packet
                    ? PACKET_META[edge.packet].color
                    : "#94a3b8";
                  const pathD = `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
                  const midX = (from.x + to.x) / 2;
                  const midY = (from.y + to.y) / 2 - 8;

                  return (
                    <g key={`${edge.from}-${edge.to}-${idx}`}>
                      <path
                        d={pathD}
                        fill="none"
                        stroke={packetColor}
                        strokeOpacity="0.38"
                        strokeWidth="2.25"
                        strokeDasharray={edge.dashed ? "6 5" : undefined}
                      />
                      {edge.packet && (
                        <path
                          d={pathD}
                          fill="none"
                          stroke={packetColor}
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeDasharray="10 54"
                          className="sd-packet-flow"
                          style={{
                            animationDelay: `${(idx % 4) * 0.28}s`,
                          }}
                        />
                      )}
                      {edge.label && (
                        <g transform={`translate(${midX}, ${midY})`}>
                          <rect
                            x="-30"
                            y="-10"
                            width="60"
                            height="18"
                            rx="5"
                            className="fill-card stroke-border"
                            strokeWidth="1"
                          />
                          <text
                            textAnchor="middle"
                            y="3"
                            className="fill-muted-foreground text-[9px] font-bold"
                          >
                            {edge.label}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Nós arquiteturais */}
                {step.nodes.map((node) => {
                  const palette = NODE_COLORS[node.kind];
                  const statusStroke =
                    node.status === "error"
                      ? "#f43f5e"
                      : node.status === "warn"
                      ? "#f59e0b"
                      : node.status === "muted"
                      ? "#94a3b8"
                      : palette.stroke;
                  const opacity = node.status === "muted" ? 0.5 : 1;

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      opacity={opacity}
                    >
                      {/* Anel de destaque */}
                      {node.highlight && (
                        <rect
                          x="-66"
                          y="-34"
                          width="132"
                          height="68"
                          rx="16"
                          fill="none"
                          stroke={statusStroke}
                          strokeOpacity="0.35"
                          strokeWidth="3"
                        />
                      )}

                      {/* Barra de CPU acima do nó */}
                      {typeof node.cpuPct === "number" && (
                        <g transform="translate(-44, -44)">
                          <rect
                            x="0"
                            y="0"
                            width="88"
                            height="8"
                            rx="4"
                            className="fill-surface-muted stroke-border"
                            strokeWidth="0.75"
                          />
                          <rect
                            x="0"
                            y="0"
                            width={Math.max(4, Math.min(88, (node.cpuPct / 100) * 88))}
                            height="8"
                            rx="4"
                            fill={
                              node.cpuPct >= 90
                                ? "#f43f5e"
                                : node.cpuPct >= 75
                                ? "#f59e0b"
                                : "#10b981"
                            }
                          />
                          <text
                            x="44"
                            y="-3"
                            textAnchor="middle"
                            className="fill-muted-foreground text-[9px] font-bold"
                          >
                            CPU {node.cpuPct}%
                          </text>
                        </g>
                      )}

                      {/* Caixa principal do nó */}
                      <rect
                        x="-60"
                        y="-28"
                        width="120"
                        height="56"
                        rx="12"
                        className="fill-card"
                        stroke={statusStroke}
                        strokeWidth={node.highlight ? "2.25" : "1.5"}
                      />
                      <rect
                        x="-60"
                        y="-28"
                        width="120"
                        height="56"
                        rx="12"
                        fill={palette.fill}
                      />

                      {/* Tag de tipo */}
                      <rect
                        x="-52"
                        y="-21"
                        width="32"
                        height="14"
                        rx="4"
                        fill={statusStroke}
                      />
                      <text
                        x="-36"
                        y="-11"
                        textAnchor="middle"
                        fill="#ffffff"
                        className="text-[8px] font-extrabold tracking-wider"
                      >
                        {palette.badge}
                      </text>

                      {/* Rótulo principal */}
                      <text
                        x="0"
                        y="6"
                        textAnchor="middle"
                        className="fill-foreground text-[11px] font-bold"
                      >
                        {node.label}
                      </text>

                      {/* Sub-rótulo */}
                      {node.sublabel && (
                        <text
                          x="0"
                          y="20"
                          textAnchor="middle"
                          className="fill-muted-foreground text-[9.5px] font-medium"
                        >
                          {node.sublabel}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Card de cálculo (ex.: Contas de Guardanapo) */}
                {step.calcCard && (
                  <g transform="translate(22, 242)">
                    <rect
                      x="0"
                      y="0"
                      width="275"
                      height={34 + step.calcCard.lines.length * 18}
                      rx="10"
                      className="fill-card stroke-brand-border"
                      strokeWidth="1.5"
                    />
                    <text
                      x="12"
                      y="19"
                      className="fill-brand text-[10px] font-extrabold uppercase tracking-wider"
                    >
                      {step.calcCard.title}
                    </text>
                    {step.calcCard.lines.map((line, i) => (
                      <text
                        key={i}
                        x="12"
                        y={38 + i * 18}
                        className="fill-foreground text-[11px] font-mono font-semibold"
                      >
                        {line}
                      </text>
                    ))}
                  </g>
                )}
              </svg>
            </div>
          </div>

          {/* Stepper Horizontal da Lição */}
          <nav
            aria-label="Passos desta lição"
            className="rounded-xl border border-border bg-card p-3 space-y-2"
          >
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              <span>Nesta lição</span>
              <span className="tabular-nums">
                Passo {stepIdx + 1} / {lesson.steps.length}
              </span>
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {lesson.steps.map((s, idx) => {
                const isActive = idx === stepIdx;
                const isVisited = idx <= maxReachedStep && !isActive;
                return (
                  <button
                    key={s.shortLabel}
                    type="button"
                    onClick={() => goToStep(idx)}
                    aria-current={isActive ? "step" : undefined}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      isActive
                        ? "border-brand bg-brand text-brand-foreground shadow-2xs"
                        : isVisited
                        ? "border-emerald-500/35 bg-emerald-500/10 text-foreground hover:border-brand-border"
                        : "border-border bg-surface-muted/50 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                        isActive
                          ? "bg-white/20 text-brand-foreground"
                          : isVisited
                          ? "bg-emerald-500 text-white"
                          : "bg-border/80 text-muted-foreground"
                      }`}
                    >
                      {isVisited ? (
                        <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
                      ) : (
                        idx + 1
                      )}
                    </span>
                    <span>{s.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Tabela Comparativa Responsiva (no passo RESUMO) */}
          {step.summaryTable && (
            <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
              <h3
                id={tableCaptionId}
                className="text-sm font-bold text-foreground"
              >
                {step.summaryTable.caption}
              </h3>

              <div
                tabIndex={0}
                role="region"
                aria-labelledby={tableCaptionId}
                className="sd-table-wrapper rounded-xl border border-border"
              >
                <table className="w-full text-left text-xs">
                  <thead className="bg-surface-muted/80 text-[11px] uppercase tracking-wider text-muted-foreground">
                    <tr>
                      {step.summaryTable.headers.map((header) => (
                        <th key={header} scope="col" className="px-3 py-2.5 font-bold">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/70">
                    {step.summaryTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="bg-card hover:bg-surface-muted/30">
                        {row.map((cell, cIdx) =>
                          cIdx === 0 ? (
                            <th
                              key={cIdx}
                              scope="row"
                              className="px-3 py-2.5 font-semibold text-foreground align-top"
                            >
                              {cell}
                            </th>
                          ) : (
                            <td
                              key={cIdx}
                              data-label={step.summaryTable?.headers[cIdx] ?? ""}
                              className="px-3 py-2.5 text-muted-foreground align-top"
                            >
                              {cell}
                            </td>
                          )
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl border border-brand-border bg-brand-soft/45 px-3.5 py-2.5 text-xs font-medium text-foreground leading-relaxed">
                {step.summaryTable.ruleOfThumb}
              </div>
            </div>
          )}
        </div>

        {/* Coluna Direita: Narrativa do Passo + VOCÊ VAI APRENDER */}
        <div className="xl:col-span-5 flex flex-col gap-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${lesson.exSlug}-narrative-${stepIdx}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-4 shadow-2xs"
            >
              {/* Meta do passo + Beat Badge */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground tabular-nums">
                  PASSO {stepIdx + 1} / {lesson.steps.length}
                </span>
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${beatStyle.bg} ${beatStyle.text} ${beatStyle.border}`}
                >
                  {step.beat}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug">
                {step.title}
              </h3>

              <div className="space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-foreground/90">
                {step.paragraphs.map((p, idx) => (
                  <p key={idx}>
                    <RichInlineText text={p} />
                  </p>
                ))}
              </div>

              {/* Callout IDEIA-CHAVE */}
              {step.keyIdea && (
                <div className="rounded-xl border border-violet-500/30 bg-violet-500/10 p-3.5 space-y-1">
                  <p className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Ideia-Chave
                  </p>
                  <p className="text-xs leading-relaxed text-foreground">
                    <RichInlineText text={step.keyIdea} />
                  </p>
                </div>
              )}

              {/* Callout BOM SABER */}
              {step.goodToKnow && (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 space-y-1">
                  <p className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                    Bom Saber
                  </p>
                  <p className="text-xs leading-relaxed text-foreground">
                    <RichInlineText text={step.goodToKnow} />
                  </p>
                </div>
              )}

              {/* Bloco O QUE MUDOU */}
              {step.changes && step.changes.length > 0 && (
                <div className="rounded-xl border border-border bg-surface-muted/45 p-3.5 space-y-2">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground">
                    O que mudou
                  </p>
                  <ul className="space-y-1.5">
                    {step.changes.map((c, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-foreground"
                      >
                        <span
                          className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded font-mono text-[11px] font-bold ${
                            c.type === "add"
                              ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                              : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                          }`}
                          aria-hidden="true"
                        >
                          {c.type === "add" ? "+" : "~"}
                        </span>
                        <span>{c.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Navegação com preview do próximo passo */}
              <div className="space-y-2 pt-2 border-t border-border/80">
                <div className="flex items-center justify-between gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={!prevStep}
                    leftIcon={<ArrowLeft className="h-3.5 w-3.5" />}
                    onClick={() => goToStep(stepIdx - 1)}
                  >
                    Anterior
                  </Button>

                  {nextStep ? (
                    <Button
                      variant="brand"
                      size="sm"
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                      onClick={() => goToStep(stepIdx + 1)}
                    >
                      Próximo: {nextStep.shortLabel}
                    </Button>
                  ) : onSwitchToCode ? (
                    <Button
                      variant="brand"
                      size="sm"
                      leftIcon={<Code2 className="h-3.5 w-3.5" />}
                      onClick={onSwitchToCode}
                    >
                      Implementar no Código
                    </Button>
                  ) : nextExerciseHref ? (
                    <Link href={nextExerciseHref}>
                      <Button
                        variant="brand"
                        size="sm"
                        rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                      >
                        Próxima: {nextExerciseTitle ?? "Lição"}
                      </Button>
                    </Link>
                  ) : null}
                </div>

                <p className="text-[10px] text-center text-muted-foreground">
                  Atalhos: <kbd className="font-mono">← →</kbd> passo ·{" "}
                  <kbd className="font-mono">R</kbd> repetir ·{" "}
                  <kbd className="font-mono">Space</kbd> pausar
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Checklist dinâmico VOCÊ VAI APRENDER */}
          <div className="rounded-2xl border border-border bg-card p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground">
                <BookOpen className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                Você vai aprender
              </p>
              <span className="text-[11px] font-bold tabular-nums text-muted-foreground">
                {
                  lesson.learningGoals.filter((g) => maxReachedStep >= g.unlockAtStep)
                    .length
                }
                /{lesson.learningGoals.length}
              </span>
            </div>

            <ul className="space-y-2">
              {lesson.learningGoals.map((goal, idx) => {
                const unlocked = maxReachedStep >= goal.unlockAtStep;
                return (
                  <li
                    key={idx}
                    className={`flex items-start gap-2 text-xs leading-snug transition-colors ${
                      unlocked ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    <CheckCircle2
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 transition-colors ${
                        unlocked
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-border"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{goal.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
