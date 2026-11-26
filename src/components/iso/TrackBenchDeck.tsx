"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Filter, Pause, Play, RotateCcw } from "lucide-react";
import { BenchFigure } from "./BenchFigure";
import { useStillness } from "./kit/live";
import type { TrackBenchSpec } from "./scenes/types";
import s from "./IsoHome.module.css";

export interface TrackBenchDeckProps {
  spec: TrackBenchSpec;
  /** Passo inicial (ex: índice da missão atual) */
  initialStep?: number;
  /** Passo controlado externamente (opcional) */
  activeStep?: number;
  /** Callback disparado ao mudar o passo */
  onStepChange?: (stepIndex: number, topicId: string) => void;
  /** Se fornecido, exibe botão para filtrar exercícios da missão ativa na página da trilha */
  onSelectTopicFilter?: (topicId: string) => void;
  /** Topic ID atualmente filtrado na listagem (para feedback visual do botão) */
  selectedTopicId?: string;
  /** Slug da trilha para montar link direto para `/trilha/[slug]/modulo/[topicId]` */
  trackSlug?: string;
  /** Modo compacto para caber dentro de abas laterais (ex: ExerciseWorkspace ou Sidebar) */
  compact?: boolean;
  /** Auto-reproduzir ao montar (default: false em compact, true no overview) */
  autoPlay?: boolean;
  /** Duração de cada passo no autoplay (ms) */
  stepMs?: number;
}

export function TrackBenchDeck({
  spec,
  initialStep = 0,
  activeStep,
  onStepChange,
  onSelectTopicFilter,
  selectedTopicId,
  trackSlug,
  compact = false,
  autoPlay,
  stepMs = 5800,
}: TrackBenchDeckProps) {
  const reduced = useStillness();
  const total = spec.steps.length;
  const safeInit = Math.max(0, Math.min(total - 1, initialStep));

  const [internalStep, setInternalStep] = useState(safeInit);
  const [playing, setPlaying] = useState(autoPlay ?? !compact);
  const [cycle, setCycle] = useState(0);

  const step = activeStep !== undefined ? Math.max(0, Math.min(total - 1, activeStep)) : internalStep;

  useEffect(() => {
    setInternalStep(Math.max(0, Math.min(total - 1, initialStep)));
  }, [initialStep, spec.slug, total]);

  useEffect(() => {
    if (reduced) setPlaying(false);
  }, [reduced]);

  const go = useCallback(
    (next: number) => {
      if (total === 0) return;
      const normalized = ((next % total) + total) % total;
      setInternalStep(normalized);
      setCycle((c) => c + 1);
      const targetStep = spec.steps[normalized];
      if (targetStep && onStepChange) {
        onStepChange(normalized, targetStep.topicId);
      }
    },
    [onStepChange, spec.steps, total],
  );

  useEffect(() => {
    if (!playing || total <= 1) return;
    const timer = window.setTimeout(() => go(step + 1), stepMs);
    return () => window.clearTimeout(timer);
  }, [playing, step, cycle, go, stepMs, total]);

  const current = spec.steps[step] ?? spec.steps[0];
  if (!current) return null;

  const nextStepObj = spec.steps[(step + 1) % total] ?? current;
  const isTopicFiltered = selectedTopicId === current.topicId;

  if (compact) {
    return (
      <div className={`${s.root} flex flex-col gap-3`} style={{ minHeight: "auto", background: "transparent" }}>
        <div className={`${s.stage} flex flex-col overflow-hidden`}>
          <div className={`flex flex-wrap items-center justify-between gap-2 border-b ${s.line} px-3 py-2`}>
            <div className="flex min-w-0 items-center gap-2">
              <span className={s.pillBrand}>Bancada 3D</span>
              <span className={`${s.mono} ${s.muted} truncate text-[11px]`}>{spec.benchTitle}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                className={s.mini}
                onClick={() => go(step - 1)}
                aria-label="Passo anterior da bancada"
                title="Passo anterior"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className={`${s.mono} ${s.muted} text-[11px] tabular-nums`}>
                {step + 1}/{total}
              </span>
              <button
                type="button"
                className={s.mini}
                onClick={() => go(step + 1)}
                aria-label="Próximo passo da bancada"
                title="Próximo passo"
              >
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="relative flex items-center justify-center px-2 py-2">
            <BenchFigure
              key={spec.slug}
              scene={spec.scene}
              step={step}
              tilt
              className="max-h-[250px]"
              label={`${spec.benchTitle}, passo ${step + 1}: ${current.title}`}
              onPartClick={
                spec.partToStep
                  ? (partId) => {
                      const idx = spec.partToStep?.[partId];
                      if (idx !== undefined) {
                        setPlaying(false);
                        go(idx);
                      }
                    }
                  : undefined
              }
            />
          </div>

          <ol
            className={`grid gap-1.5 border-t ${s.line} px-3 py-2`}
            style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
            aria-label="Módulos na bancada"
          >
            {spec.steps.map((st, i) => (
              <li key={`${st.topicId}-${i}`}>
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    go(i);
                  }}
                  className="w-full cursor-pointer text-left"
                  aria-current={i === step ? "step" : undefined}
                >
                  <div className={s.step}>
                    <div
                      className={s.stepFill}
                      style={{
                        transform: i <= step ? "scaleX(1)" : "scaleX(0)",
                        transition: "transform 0.32s cubic-bezier(0.23, 1, 0.32, 1)",
                      }}
                    />
                  </div>
                  <span
                    className={`${s.mono} mt-1 block truncate text-[9.5px] font-bold uppercase tracking-[0.08em] ${
                      i === step ? "" : s.muted
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")} {st.tag}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div key={step} className={`${s.card} ${s.fadeIn} space-y-2.5 p-3.5`}>
          <div className="flex items-center justify-between gap-2">
            <span className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.1em]`}>
              Módulo {String(step + 1).padStart(2, "0")} · {current.tag}
            </span>
          </div>
          <h3 className="text-sm font-extrabold leading-snug tracking-tight">{current.title}</h3>
          <p className={`${s.muted} text-xs leading-relaxed`}>{current.text}</p>
          <div className={`${s.note} px-3 py-2`}>
            <p className={`${s.mono} text-[10px] font-bold uppercase tracking-[0.1em]`} style={{ color: "var(--iso-brand-left)" }}>
              Repare na bancada
            </p>
            <p className="mt-0.5 text-xs leading-relaxed">{current.note}</p>
          </div>
          {current.code ? <pre className={`${s.mono} ${s.code}`}>{current.code}</pre> : null}
        </div>
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-[minmax(0,1fr)] gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]"
      aria-label={spec.benchTitle}
    >
      {/* Palco Isométrico */}
      <div className={`${s.stage} flex min-w-0 flex-col overflow-hidden`}>
        <div className={`flex flex-wrap items-center justify-between gap-3 border-b ${s.line} px-4 py-3`}>
          <div className="flex min-w-0 items-center gap-2.5">
            <span className={s.pillBrand}>Bancada Interativa</span>
            <div className="min-w-0">
              <p className="truncate text-xs font-bold">{spec.benchTitle}</p>
              <p className={`${s.muted} hidden truncate text-[11px] sm:block`}>{spec.benchSubtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className={s.btn}
              onClick={() => {
                setPlaying(false);
                go(0);
              }}
              aria-label="Reiniciar bancada no módulo 1"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Início</span>
            </button>
            <button
              type="button"
              className={s.btn}
              onClick={() => {
                setPlaying((p) => !p);
                setCycle((c) => c + 1);
              }}
              aria-pressed={!playing}
            >
              {playing ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{playing ? "Pausar" : "Animar"}</span>
            </button>
          </div>
        </div>

        <div className="relative flex flex-1 items-center justify-center px-3 py-4 min-h-[290px] sm:min-h-[340px]">
          <BenchFigure
            key={spec.slug}
            scene={spec.scene}
            step={step}
            tilt
            className="max-h-[380px]"
            label={`${spec.benchTitle}, módulo ${step + 1}: ${current.title}`}
            onPartClick={
              spec.partToStep
                ? (partId) => {
                    const idx = spec.partToStep?.[partId];
                    if (idx !== undefined) {
                      setPlaying(false);
                      go(idx);
                    }
                  }
                : undefined
            }
          />
        </div>

        <ol
          className={`grid gap-2 border-t ${s.line} px-4 py-3 overflow-x-auto`}
          style={{
            gridTemplateColumns: `repeat(${total}, minmax(${total > 6 ? "84px" : "0"}, 1fr))`,
          }}
          aria-label="Etapas dos módulos na bancada"
        >
          {spec.steps.map((st, i) => (
            <li key={`${st.topicId}-${i}`}>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  go(i);
                }}
                className="group w-full cursor-pointer text-left"
                aria-current={i === step ? "step" : undefined}
              >
                <div className={s.step}>
                  <div
                    key={i === step ? `${cycle}-${playing}` : "idle"}
                    className={`${s.stepFill} ${i === step && playing ? s.stepPlaying : ""}`}
                    style={{
                      transform:
                        i < step || (i === step && !playing)
                          ? "scaleX(1)"
                          : i > step
                            ? "scaleX(0)"
                            : undefined,
                      ["--step-ms" as string]: `${stepMs}ms`,
                    }}
                  />
                </div>
                <span
                  className={`${s.mono} mt-1.5 block truncate text-[10px] font-bold uppercase tracking-[0.09em] ${
                    i === step ? "" : s.muted
                  }`}
                >
                  {String(i + 1).padStart(2, "0")} {st.tag}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      {/* Inspetor Explicativo do Módulo */}
      <aside className="flex min-w-0 flex-col gap-3">
        <div key={step} className={`${s.card} ${s.fadeIn} flex flex-1 flex-col gap-3.5 p-5`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`${s.mono} ${s.muted} text-[11px] font-bold tracking-[0.12em]`}>
              MISSÃO {String(step + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <span className={s.pillBrand}>{current.tag}</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-extrabold leading-tight tracking-tight">
            {current.title}
          </h3>
          <p className={`${s.muted} text-sm leading-relaxed`}>{current.text}</p>

          <div className={`${s.note} px-3.5 py-2.5`}>
            <p
              className={`${s.mono} text-[10.5px] font-bold uppercase tracking-[0.12em]`}
              style={{ color: "var(--iso-brand-left)" }}
            >
              Repare na bancada
            </p>
            <p className="mt-1 text-xs sm:text-[13.5px] leading-relaxed">{current.note}</p>
          </div>

          {current.code ? (
            <div>
              <p className={`${s.mono} ${s.muted} mb-1.5 text-[10px] font-bold uppercase tracking-[0.12em]`}>
                No código real
              </p>
              <pre className={`${s.mono} ${s.code}`}>{current.code}</pre>
            </div>
          ) : null}

          <div>
            <p className={`${s.mono} ${s.muted} text-[10px] font-bold uppercase tracking-[0.12em]`}>
              O que acontece nesta etapa
            </p>
            <ul className="mt-1.5 space-y-1">
              {current.changes.map(([sign, txt]) => (
                <li key={txt} className={`${s.mono} flex gap-2 text-[12px]`}>
                  <span style={{ color: sign === "+" ? "var(--iso-ok-left)" : "var(--iso-warn-left)" }}>
                    {sign}
                  </span>
                  <span>{txt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto space-y-2 pt-2">
            {(trackSlug || onSelectTopicFilter) && (
              <div className="flex flex-wrap gap-2">
                {trackSlug && (
                  <Link
                    href={`/trilha/${trackSlug}/modulo/${current.topicId}`}
                    className={`${s.btn} flex-1 text-xs`}
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Abrir aula da Missão {String(step + 1).padStart(2, "0")}</span>
                  </Link>
                )}
                {onSelectTopicFilter && (
                  <button
                    type="button"
                    onClick={() =>
                      onSelectTopicFilter(isTopicFiltered ? "todos" : current.topicId)
                    }
                    className={`${isTopicFiltered ? s.btnBrand : s.btn} cursor-pointer text-xs`}
                  >
                    <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isTopicFiltered ? "Mostrando missão" : "Filtrar exercícios"}</span>
                  </button>
                )}
              </div>
            )}

            <div className="flex gap-2">
              <button
                type="button"
                className={`${s.btn} cursor-pointer`}
                onClick={() => {
                  setPlaying(false);
                  go(step - 1);
                }}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                className={`${s.btnBrand} min-w-0 flex-1 cursor-pointer`}
                onClick={() => {
                  setPlaying(false);
                  go(step + 1);
                }}
              >
                <span className="truncate">Próxima: {nextStepObj.tag}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
