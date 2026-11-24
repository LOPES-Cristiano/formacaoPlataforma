"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Maximize2,
  Pause,
  Play,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";
import { Badge, Button, Progress, toast } from "lopes-ui";
import type { ExerciseSummary, TrackMeta } from "@/lib/track-meta";
import {
  isModuleIntroDone,
  markModuleIntroDone,
  type ModuleSlideDeck,
} from "@/lib/module-slides";
import { usePlatform } from "@/context/PlatformContext";
import { SpotlightCard } from "@/components/tech/SpotlightCard";

interface ModuleSlidesPlayerProps {
  track: TrackMeta;
  deck: ModuleSlideDeck;
  firstExerciseHref: string;
  firstExerciseLabel: string;
  moduleExercises?: ExerciseSummary[];
  embedded?: boolean;
  onClose?: () => void;
  onCompleted?: () => void;
}

const SLIDE_LABELS = [
  "Visão Geral",
  "Mundo Real",
  "Peças-Chave",
  "Na Prática",
  "Micro-Check",
] as const;

const SLIDE_BEATS = [
  {
    label: "CONTEXTO",
    cls: "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  },
  {
    label: "APLICAÇÃO",
    cls: "border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-violet-300",
  },
  {
    label: "CONCEITOS",
    cls: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
  {
    label: "NA PRÁTICA",
    cls: "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  },
  {
    label: "CHECK",
    cls: "border-brand-border bg-brand-soft text-brand",
  },
] as const;

const TOTAL_SLIDES = SLIDE_LABELS.length;
const SWIPE_THRESHOLD_PX = 50;
const OPTION_LETTERS = ["A", "B", "C", "D", "E"];

function InlineRichText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
          return (
            <code
              key={i}
              className="rounded-md bg-surface-muted px-1.5 py-0.5 font-mono text-[0.9em] text-foreground border border-border/70"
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
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

/**
 * Conector animado horizontal (desktop) com pacote luminoso fluindo entre os passos.
 */
function AnimatedFlowConnector({ color, delay = 0 }: { color: string; delay?: number }) {
  return (
    <div
      className="hidden md:flex items-center justify-center w-10 shrink-0"
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 20" className="w-10 h-5 overflow-visible">
        <line
          x1="2"
          y1="10"
          x2="34"
          y2="10"
          stroke="currentColor"
          className="text-border"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <path
          d="M31 6 L37 10 L31 14"
          fill="none"
          stroke="currentColor"
          className="text-muted-foreground/70"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <motion.circle
          r="3.5"
          cy="10"
          fill={color}
          initial={{ cx: 2, opacity: 0 }}
          animate={{ cx: [2, 34], opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            delay,
            ease: "easeInOut",
          }}
        />
      </svg>
    </div>
  );
}

/**
 * Palco visual animado usando tokens nativos do Design System (funciona perfeitamente em Light e Dark mode)
 * com tipografia legível e espaçamento generoso.
 */
function AnimatedFlowStage({
  steps,
  activeNode,
  onSelectNode,
  isPlaying,
}: {
  steps: [string, string, string];
  activeNode: number;
  onSelectNode: (idx: number) => void;
  isPlaying: boolean;
}) {
  const nodes = [
    {
      badge: "01",
      title: "Entrada / Início",
      color: "#0ea5e9",
      activeRing: "border-sky-500/60 bg-sky-500/8 shadow-sm",
      badgeCls: "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30",
      desc: steps[0],
    },
    {
      badge: "02",
      title: "Processamento",
      color: "#8b5cf6",
      activeRing: "border-violet-500/60 bg-violet-500/8 shadow-sm",
      badgeCls: "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30",
      desc: steps[1],
    },
    {
      badge: "03",
      title: "Resultado",
      color: "#10b981",
      activeRing: "border-emerald-500/60 bg-emerald-500/8 shadow-sm",
      badgeCls: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
      desc: steps[2],
    },
  ];

  return (
    <div className="rounded-2xl border border-border bg-surface-muted/35 p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
          <span
            className="h-2 w-2 rounded-full bg-brand animate-pulse"
            aria-hidden="true"
          />
          Fluxo Mental da Missão
        </span>
        <span className="text-[11px] font-medium text-muted-foreground">
          {isPlaying ? "Avanço automático ativo" : "Clique em uma etapa para destacar"}
        </span>
      </div>

      <div className="flex flex-col md:flex-row items-stretch gap-2.5 md:gap-0">
        {nodes.map((node, idx) => {
          const isCurrent = idx === activeNode;
          return (
            <Fragment key={node.badge}>
              <motion.button
                type="button"
                onClick={() => onSelectNode(idx)}
                animate={{ y: isCurrent ? -2 : 0 }}
                transition={{ duration: 0.2 }}
                className={`flex-1 text-left rounded-xl border p-4 transition cursor-pointer ${
                  isCurrent
                    ? node.activeRing
                    : "border-border bg-card hover:border-brand/40"
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`inline-flex items-center justify-center rounded-md border px-2 py-0.5 font-mono text-xs font-bold ${node.badgeCls}`}
                  >
                    {node.badge}
                  </span>
                  <span className="text-sm font-bold text-foreground">
                    {node.title}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed text-muted-foreground">
                  {node.desc}
                </p>
              </motion.button>

              {idx < nodes.length - 1 && (
                <AnimatedFlowConnector color={node.color} delay={idx * 0.6} />
              )}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}

export function ModuleSlidesPlayer({
  track,
  deck,
  firstExerciseHref,
  firstExerciseLabel,
  moduleExercises = [],
  embedded = false,
  onClose,
  onCompleted,
}: ModuleSlidesPlayerProps) {
  const { awardFocusSessionXp, getExerciseProgress } = usePlatform();
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [introDone, setIntroDone] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [activeFlowNode, setActiveFlowNode] = useState(0);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    setIntroDone(isModuleIntroDone(deck.trackSlug, deck.topicId));
  }, [deck.trackSlug, deck.topicId]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveFlowNode((prev) => (prev + 1) % 3);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  const goToSlide = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= TOTAL_SLIDES || nextIndex === slideIndex) {
        return;
      }
      setDirection(nextIndex > slideIndex ? 1 : -1);
      setSlideIndex(nextIndex);
    },
    [slideIndex]
  );

  const goPrev = useCallback(() => {
    setAutoPlay(false);
    goToSlide(slideIndex - 1);
  }, [goToSlide, slideIndex]);

  const goNext = useCallback(() => {
    goToSlide(slideIndex + 1);
  }, [goToSlide, slideIndex]);

  useEffect(() => {
    if (!autoPlay) return;
    if (slideIndex >= TOTAL_SLIDES - 1) {
      setAutoPlay(false);
      return;
    }
    const timer = window.setTimeout(() => {
      goToSlide(slideIndex + 1);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [autoPlay, goToSlide, slideIndex]);

  useEffect(() => {
    if (embedded) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [embedded, goNext, goPrev]);

  function handleTouchStart(event: React.TouchEvent<HTMLDivElement>) {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(event: React.TouchEvent<HTMLDivElement>) {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD_PX || Math.abs(dx) <= Math.abs(dy)) return;
    if (dx < 0) goNext();
    else goPrev();
  }

  function handleSelectOption(optionIndex: number) {
    setSelectedOption(optionIndex);
    if (optionIndex === deck.microCheck.correctIndex) {
      const newlyMarked = markModuleIntroDone(deck.trackSlug, deck.topicId);
      setIntroDone(true);
      onCompleted?.();
      if (newlyMarked) {
        awardFocusSessionXp(10, true);
        toast.success("+10 XP! Introdução do módulo concluída");
      }
    }
  }

  const missionCode = String(deck.order).padStart(2, "0");
  const isCorrectAnswer = selectedOption === deck.microCheck.correctIndex;
  const currentBeat = SLIDE_BEATS[slideIndex];
  const progressPct = Math.round(((slideIndex + 1) / TOTAL_SLIDES) * 100);

  const stageContent = (
    <SpotlightCard
      className={`rounded-2xl border-border bg-card ${
        embedded ? "p-5 sm:p-6" : "p-6 sm:p-8"
      }`}
    >
      {/* Topbar limpa */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border/80">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand border border-brand-border/60">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Missão {missionCode}
          </span>
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${currentBeat.cls}`}
          >
            {currentBeat.label}
          </span>
          {introDone && (
            <Badge variant="success" className="gap-1 text-xs">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Concluído
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoPlay((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              autoPlay
                ? "border-brand bg-brand text-brand-foreground"
                : "border-border bg-surface text-muted-foreground hover:text-foreground hover:bg-surface-hover"
            }`}
          >
            {autoPlay ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pausar</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Auto</span>
              </>
            )}
          </button>

          {embedded && (
            <>
              <Link
                href={`/trilha/${track.slug}/modulo/${deck.topicId}`}
                title="Abrir em tela cheia"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:text-foreground hover:bg-surface-hover transition"
              >
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              </Link>
              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Recolher slides"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:text-foreground hover:bg-surface-hover transition cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Barra de abas segmentada com indicador spring */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-border/80 bg-surface-muted/60 p-1">
          {SLIDE_LABELS.map((label, idx) => {
            const active = idx === slideIndex;
            return (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  goToSlide(idx);
                }}
                className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`slide-tab-pill-${deck.topicId}`}
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-card border border-border/80 shadow-xs"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span className="font-mono text-[11px] text-brand">{idx + 1}.</span>
                  <span>{label}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="hidden sm:flex items-center gap-2.5 text-xs text-muted-foreground">
          <div className="w-24">
            <Progress value={progressPct} size="sm" />
          </div>
          <span className="tabular-nums font-semibold text-foreground">
            {slideIndex + 1}/{TOTAL_SLIDES}
          </span>
        </div>
      </div>

      {/* Conteúdo animado do slide */}
      <div
        className="mt-6 min-h-[290px]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={slideIndex}
            initial={{ opacity: 0, x: direction * 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -20 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="space-y-5"
          >
            {/* SLIDE 0: VISÃO GERAL + FLUXO ANIMADO EM LARGURA TOTAL */}
            {slideIndex === 0 && (
              <div className="space-y-5">
                <div className="space-y-2 max-w-3xl">
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
                    {deck.title}
                  </h2>
                  <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                    {deck.subtitle}
                  </p>
                </div>

                <AnimatedFlowStage
                  steps={deck.flowSteps}
                  activeNode={activeFlowNode}
                  onSelectNode={setActiveFlowNode}
                  isPlaying={autoPlay}
                />
              </div>
            )}

            {/* SLIDE 1: MUNDO REAL */}
            {slideIndex === 1 && (
              <div className="space-y-5">
                <div className="rounded-2xl border border-brand-border/60 bg-brand-soft/20 p-5 sm:p-6 flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand border border-brand-border/60">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand">
                      Onde isso aparece no mundo real
                    </p>
                    <p className="text-sm sm:text-base text-foreground leading-relaxed">
                      <InlineRichText text={deck.realWorldUse} />
                    </p>
                  </div>
                </div>

                <AnimatedFlowStage
                  steps={deck.flowSteps}
                  activeNode={activeFlowNode}
                  onSelectNode={setActiveFlowNode}
                  isPlaying={autoPlay}
                />
              </div>
            )}

            {/* SLIDE 2: PEÇAS-CHAVE */}
            {slideIndex === 2 && (
              <div className="grid gap-4 sm:grid-cols-2">
                {deck.pillars.map((pillar, idx) => (
                  <motion.div
                    key={pillar.term}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.06 }}
                    className="rounded-2xl border border-border bg-surface-muted/35 p-5 space-y-2.5 hover:border-brand/50 transition"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-foreground">
                        {pillar.term}
                      </h3>
                      <Badge variant="neutral" className="text-[11px]">
                        {pillar.category}
                      </Badge>
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      <InlineRichText text={pillar.summary} />
                    </p>
                    {pillar.snippet && (
                      <pre className="rounded-xl border border-border bg-card p-3 font-mono text-xs text-foreground overflow-x-auto leading-relaxed">
                        {pillar.snippet}
                      </pre>
                    )}
                  </motion.div>
                ))}
              </div>
            )}

            {/* SLIDE 3: NA PRÁTICA & ARMADILHA */}
            {slideIndex === 3 && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-border bg-surface-muted/40 overflow-hidden">
                  <div className="flex items-center gap-2 border-b border-border/80 bg-surface-muted/70 px-4 py-2.5 text-xs font-semibold text-foreground">
                    <Code2 className="h-4 w-4 text-brand" aria-hidden="true" />
                    <span>{deck.codeTitle}</span>
                  </div>
                  <pre className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] text-foreground overflow-x-auto leading-relaxed bg-card">
                    {deck.codeExample}
                  </pre>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-rose-500/30 bg-rose-500/6 p-4 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400">
                      <XCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Evite</span>
                    </div>
                    <pre className="rounded-xl border border-rose-500/20 bg-card p-3.5 font-mono text-xs sm:text-[13px] text-foreground overflow-x-auto leading-relaxed">
                      {deck.avoidSnippet}
                    </pre>
                  </div>

                  <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/6 p-4 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Prefira</span>
                    </div>
                    <pre className="rounded-xl border border-emerald-500/20 bg-card p-3.5 font-mono text-xs sm:text-[13px] text-foreground overflow-x-auto leading-relaxed">
                      {deck.preferSnippet}
                    </pre>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/8 p-4 text-xs sm:text-sm text-foreground leading-relaxed">
                  <AlertTriangle
                    className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-amber-700 dark:text-amber-300">
                      Armadilha comum:{" "}
                    </strong>
                    <InlineRichText text={deck.commonMistake} />
                  </span>
                </div>
              </div>
            )}

            {/* SLIDE 4: MICRO-CHECK */}
            {slideIndex === 4 && (
              <div className="space-y-4 max-w-3xl">
                <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug">
                  <InlineRichText text={deck.microCheck.question} />
                </h3>
                <div className="space-y-2.5">
                  {deck.microCheck.options.map((opt, idx) => {
                    const picked = selectedOption === idx;
                    const right = idx === deck.microCheck.correctIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectOption(idx)}
                        className={`w-full text-left flex items-center gap-3.5 rounded-xl border px-4 py-3.5 text-sm transition cursor-pointer ${
                          picked
                            ? right
                              ? "border-emerald-500 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 font-semibold"
                              : "border-rose-500 bg-rose-500/12 text-rose-700 dark:text-rose-300"
                            : "border-border bg-surface hover:bg-surface-hover text-foreground"
                        }`}
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-surface-muted border border-border/70 font-mono text-xs font-bold">
                          {OPTION_LETTERS[idx]}
                        </span>
                        <span className="leading-relaxed">
                          <InlineRichText text={opt} />
                        </span>
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-xl border p-4 text-xs sm:text-sm leading-relaxed ${
                      isCorrectAnswer
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        : "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                    }`}
                  >
                    <strong>{isCorrectAnswer ? "Acertou! " : "Quase lá! "}</strong>
                    <InlineRichText text={deck.microCheck.explanation} />
                  </motion.div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Rodapé de navegação */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-4">
        <Button
          variant="outline"
          size="sm"
          disabled={slideIndex === 0}
          leftIcon={<ChevronLeft className="h-4 w-4" />}
          onClick={goPrev}
        >
          Anterior
        </Button>

        <div className="flex items-center gap-2">
          {slideIndex < TOTAL_SLIDES - 1 ? (
            <Button
              variant="brand"
              size="sm"
              rightIcon={<ChevronRight className="h-4 w-4" />}
              onClick={goNext}
            >
              Próximo: {SLIDE_LABELS[slideIndex + 1]}
            </Button>
          ) : (
            <Link href={firstExerciseHref}>
              <Button
                variant="brand"
                size="sm"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Ir para {firstExerciseLabel}
              </Button>
            </Link>
          )}
        </div>
      </div>
    </SpotlightCard>
  );

  if (embedded) {
    return stageContent;
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 pb-24 sm:px-6 lg:px-8 md:pb-12 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/trilha/${track.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-brand transition"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Voltar para {track.title}</span>
        </Link>
        <Badge variant="neutral">
          Missão {missionCode} · {deck.exerciseCount} exercícios práticos
        </Badge>
      </div>

      <div className="grid gap-5 lg:grid-cols-12 items-start">
        <div className={moduleExercises.length > 0 ? "lg:col-span-8" : "lg:col-span-12"}>
          {stageContent}
        </div>

        {moduleExercises.length > 0 && (
          <aside className="lg:col-span-4 rounded-2xl border border-border bg-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Exercícios desta Missão
              </h2>
              <Badge variant="neutral" className="text-[11px]">
                {moduleExercises.length} aulas
              </Badge>
            </div>
            <div className="space-y-2">
              {moduleExercises.map((ex) => {
                const done =
                  getExerciseProgress(track.slug, ex.slug)?.situacao === "concluido";
                return (
                  <Link
                    key={ex.slug}
                    href={`/trilha/${track.slug}/${ex.slug}`}
                    className={`flex items-center justify-between gap-2.5 rounded-xl border px-3.5 py-3 text-xs sm:text-sm transition ${
                      done
                        ? "border-success-border/60 bg-success-soft/20 text-foreground"
                        : "border-border bg-surface-muted/40 text-foreground hover:border-brand"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {done ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                      ) : (
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-card border border-border text-[11px] font-bold text-muted-foreground">
                          {String(ex.number).padStart(2, "0")}
                        </span>
                      )}
                      <span className="truncate font-medium">{ex.title}</span>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                  </Link>
                );
              })}
            </div>
          </aside>
        )}
      </div>
    </main>
  );
}
