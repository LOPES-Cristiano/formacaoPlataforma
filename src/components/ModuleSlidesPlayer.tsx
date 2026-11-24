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
  Play,
  XCircle,
} from "lucide-react";
import { Badge, Button, toast } from "lopes-ui";
import type { TrackMeta } from "@/lib/track-meta";
import {
  isModuleIntroDone,
  markModuleIntroDone,
  type ModuleSlideDeck,
} from "@/lib/module-slides";
import { usePlatform } from "@/context/PlatformContext";

interface ModuleSlidesPlayerProps {
  track: TrackMeta;
  deck: ModuleSlideDeck;
  firstExerciseHref: string;
  firstExerciseLabel: string;
}

const SLIDE_LABELS = [
  "Capa",
  "Cenário",
  "Conceitos",
  "Na Prática",
  "Check",
] as const;

const SLIDE_BEATS = [
  { label: "CONTEXTO", cls: "border-sky-500/30 bg-sky-500/12 text-sky-700 dark:text-sky-300" },
  { label: "FLUXO", cls: "border-violet-500/30 bg-violet-500/12 text-violet-700 dark:text-violet-300" },
  { label: "PEÇAS-CHAVE", cls: "border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300" },
  { label: "CASO & ARMADILHA", cls: "border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-300" },
  { label: "RESUMO", cls: "border-brand-border bg-brand-soft text-brand" },
] as const;

const TOTAL_SLIDES = SLIDE_LABELS.length;
const SWIPE_THRESHOLD_PX = 50;
const OPTION_LETTERS = ["A", "B", "C", "D", "E"];

/** Renderiza crases inline (`código`) e negrito (**texto**) de forma limpa */
function InlineRichText({ text }: { text: string }) {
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
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

export function ModuleSlidesPlayer({
  track,
  deck,
  firstExerciseHref,
  firstExerciseLabel,
}: ModuleSlidesPlayerProps) {
  const { awardFocusSessionXp } = usePlatform();
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [introDone, setIntroDone] = useState(false);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    setIntroDone(isModuleIntroDone(deck.trackSlug, deck.topicId));
  }, [deck.trackSlug, deck.topicId]);

  const goToSlide = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= TOTAL_SLIDES || nextIndex === slideIndex) {
        return;
      }
      setSlideIndex(nextIndex);
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [slideIndex]
  );

  const goPrev = useCallback(() => {
    goToSlide(slideIndex - 1);
  }, [goToSlide, slideIndex]);

  const goNext = useCallback(() => {
    goToSlide(slideIndex + 1);
  }, [goToSlide, slideIndex]);

  useEffect(() => {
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
  }, [goNext, goPrev]);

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

    if (Math.abs(dx) < SWIPE_THRESHOLD_PX || Math.abs(dx) <= Math.abs(dy)) {
      return;
    }

    if (dx < 0) {
      goNext();
    } else {
      goPrev();
    }
  }

  function handleSelectOption(optionIndex: number) {
    setSelectedOption(optionIndex);
    if (optionIndex === deck.microCheck.correctIndex) {
      const newlyMarked = markModuleIntroDone(deck.trackSlug, deck.topicId);
      setIntroDone(true);
      if (newlyMarked) {
        awardFocusSessionXp(10, true);
        toast.success("+10 XP! Introdução concluída");
      }
    }
  }

  const missionCode = String(deck.order).padStart(2, "0");
  const isCorrectAnswer = selectedOption === deck.microCheck.correctIndex;

  const learningOutcomes: string[] = [
    deck.pillars[0]
      ? `Dominar ${deck.pillars[0].term}: ${deck.pillars[0].summary}`
      : deck.flowSteps[0],
    deck.pillars[1]
      ? `Aplicar ${deck.pillars[1].term} na prática com código limpo`
      : deck.flowSteps[1],
    `Evitar erros comuns e resolver os ${deck.exerciseCount} exercícios da missão`,
  ];

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6 pb-24 sm:px-6 md:pb-12">
      {/* Navegação superior limpa */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <Link
          href={`/trilha/${track.slug}`}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Voltar para {track.title}</span>
        </Link>

        <div className="flex items-center gap-2">
          {introDone && (
            <Badge variant="success" className="px-2 py-0.5 text-[11px]">
              Concluída
            </Badge>
          )}
          <span
            className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${SLIDE_BEATS[slideIndex].cls}`}
          >
            {SLIDE_BEATS[slideIndex].label}
          </span>
          <Badge variant="neutral" className="px-2.5 py-0.5 text-[11px] tabular-nums">
            Slide {slideIndex + 1}/{TOTAL_SLIDES}
          </Badge>
        </div>
      </div>

      {/* Barra de progresso segmentada (estilo Stories) */}
      <nav
        aria-label="Progresso dos slides"
        className="mb-5 grid grid-cols-5 gap-1.5"
      >
        {SLIDE_LABELS.map((label, idx) => {
          const isFilled = idx <= slideIndex;
          const isCurrent = idx === slideIndex;
          return (
            <button
              key={label}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`Ir para slide ${idx + 1}: ${label}`}
              aria-current={isCurrent ? "step" : undefined}
              className="group flex flex-col gap-1.5 text-left cursor-pointer focus:outline-none"
            >
              <span
                className={`h-[3px] w-full rounded-full transition-colors ${
                  isFilled
                    ? "bg-brand"
                    : "bg-border group-hover:bg-muted-foreground/40"
                }`}
              />
              <span
                className={`hidden sm:block text-[11px] font-medium truncate transition-colors ${
                  isCurrent
                    ? "text-foreground font-semibold"
                    : "text-muted-foreground group-hover:text-foreground"
                }`}
              >
                {idx + 1}. {label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Card principal do Slide */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="rounded-2xl border border-border bg-card shadow-[var(--shadow-card)] overflow-hidden"
      >
        <div className="p-5 sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.section
              key={slideIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="space-y-5"
            >
              {/* SLIDE 1: CAPA */}
              {slideIndex === 0 && (
                <>
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="primary" className="px-2.5 py-0.5 text-[11px]">
                        Missão {missionCode} · ~{deck.estimatedMinutes} min
                      </Badge>
                      <Badge variant="neutral" className="px-2.5 py-0.5 text-[11px]">
                        {deck.exerciseCount}{" "}
                        {deck.exerciseCount === 1 ? "exercício" : "exercícios"}
                      </Badge>
                    </div>
                    <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                      {deck.title}
                    </h1>
                    <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                      {deck.subtitle}
                    </p>
                  </div>

                  <div className="rounded-xl border border-border bg-surface-muted/45 p-4 space-y-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      O que você vai aprender nesta missão
                    </p>
                    <ul className="space-y-2">
                      {learningOutcomes.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground leading-relaxed"
                        >
                          <CheckCircle2
                            className="h-4 w-4 text-brand shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>
                            <InlineRichText text={item} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-[11px] text-muted-foreground">
                    Dica: use as setas do teclado (← →) ou deslize a tela no celular para avançar.
                  </p>
                </>
              )}

              {/* SLIDE 2: CENÁRIO REAL */}
              {slideIndex === 1 && (
                <>
                  <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand">
                      Cenário Real
                    </p>
                    <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-foreground">
                      Como pensar o fluxo deste módulo
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {(
                      [
                        { label: "1. Entrada", text: deck.flowSteps[0] },
                        { label: "2. Regra", text: deck.flowSteps[1] },
                        { label: "3. Saída", text: deck.flowSteps[2] },
                      ] as const
                    ).map((step) => (
                      <div
                        key={step.label}
                        className="rounded-xl border border-border bg-surface-muted/45 p-3.5 space-y-1.5"
                      >
                        <span className="inline-block rounded-md bg-brand-soft px-2 py-0.5 text-[11px] font-bold text-brand">
                          {step.label}
                        </span>
                        <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                          <InlineRichText text={step.text} />
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border-l-4 border-brand bg-brand-soft/35 px-4 py-3 space-y-1">
                    <p className="inline-flex items-center gap-1.5 text-xs font-bold text-brand">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      Onde isso aparece no dia a dia
                    </p>
                    <p className="text-xs sm:text-sm text-foreground/95 leading-relaxed">
                      <InlineRichText text={deck.realWorldUse} />
                    </p>
                  </div>
                </>
              )}

              {/* SLIDE 3: CONCEITOS-CHAVE */}
              {slideIndex === 2 && (
                <>
                  <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand">
                      Conceitos-Chave
                    </p>
                    <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-foreground">
                      Peças essenciais desta missão
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {deck.pillars.slice(0, 4).map((pillar) => (
                      <article
                        key={pillar.term}
                        className="flex flex-col justify-between gap-2.5 rounded-xl border border-border bg-surface-muted/35 p-4"
                      >
                        <div className="space-y-1.5">
                          <Badge variant="primary" className="px-2 py-0.5 text-[10px]">
                            {pillar.category}
                          </Badge>
                          <h3 className="text-sm font-bold text-foreground">
                            {pillar.term}
                          </h3>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            <InlineRichText text={pillar.summary} />
                          </p>
                        </div>

                        {pillar.snippet && (
                          <pre className="thin-scrollbar overflow-x-auto rounded-lg border border-border bg-[#16181d] px-3 py-2 text-[11px] font-mono text-zinc-100 leading-relaxed">
                            <code>{pillar.snippet}</code>
                          </pre>
                        )}
                      </article>
                    ))}
                  </div>
                </>
              )}

              {/* SLIDE 4: NA PRÁTICA & ARMADILHA */}
              {slideIndex === 3 && (
                <>
                  <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand">
                      Na Prática & Armadilha
                    </p>
                    <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-foreground">
                      {deck.codeTitle}
                    </h2>
                  </div>

                  <div className="overflow-hidden rounded-xl border border-border bg-[#16181d]">
                    <div className="flex items-center gap-1.5 border-b border-white/10 px-3.5 py-2 text-[11px] font-medium text-zinc-400">
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Exemplo de referência</span>
                    </div>
                    <pre className="thin-scrollbar overflow-x-auto p-3.5 text-xs font-mono text-zinc-100 leading-relaxed">
                      <code>{deck.codeExample}</code>
                    </pre>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-xl border border-red-500/30 bg-red-500/8 p-3.5 space-y-2">
                      <p className="text-xs font-bold text-red-700 dark:text-red-400">
                        Evite ❌
                      </p>
                      <pre className="thin-scrollbar overflow-x-auto rounded-lg bg-[#16181d] p-2.5 text-[11px] font-mono text-zinc-100 leading-relaxed">
                        <code>{deck.avoidSnippet}</code>
                      </pre>
                    </div>

                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/8 p-3.5 space-y-2">
                      <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        Prefira ✅
                      </p>
                      <pre className="thin-scrollbar overflow-x-auto rounded-lg bg-[#16181d] p-2.5 text-[11px] font-mono text-zinc-100 leading-relaxed">
                        <code>{deck.preferSnippet}</code>
                      </pre>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/8 p-3.5 text-xs leading-relaxed text-foreground">
                    <AlertTriangle
                      className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p>
                      <strong className="font-semibold text-amber-700 dark:text-amber-400">
                        Armadilha comum:{" "}
                      </strong>
                      <InlineRichText text={deck.commonMistake} />
                    </p>
                  </div>
                </>
              )}

              {/* SLIDE 5: MICRO-CHECK + LARGADA */}
              {slideIndex === 4 && (
                <>
                  <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand">
                      Micro-Check · +10 XP
                    </p>
                    <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-foreground">
                      Aquecimento rápido antes de codar
                    </h2>
                  </div>

                  <p className="text-xs sm:text-sm font-medium text-foreground leading-relaxed">
                    <InlineRichText text={deck.microCheck.question} />
                  </p>

                  <div className="space-y-2" role="radiogroup">
                    {deck.microCheck.options.map((option, idx) => {
                      const isSelected = selectedOption === idx;
                      const isOptionCorrect = idx === deck.microCheck.correctIndex;

                      let rowClass =
                        "border-border bg-surface hover:border-brand-border hover:bg-surface-hover text-foreground";
                      let badgeClass =
                        "border-border bg-surface-muted text-muted-foreground";

                      if (isSelected && isOptionCorrect) {
                        rowClass =
                          "border-emerald-500/50 bg-emerald-500/10 text-foreground";
                        badgeClass =
                          "border-emerald-600 bg-emerald-600 text-white";
                      } else if (isSelected && !isOptionCorrect) {
                        rowClass =
                          "border-red-500/50 bg-red-500/10 text-foreground";
                        badgeClass =
                          "border-red-600 bg-red-600 text-white";
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => handleSelectOption(idx)}
                          className={`flex w-full items-start justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition cursor-pointer ${rowClass}`}
                        >
                          <span className="flex items-start gap-3">
                            <span
                              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-bold ${badgeClass}`}
                            >
                              {OPTION_LETTERS[idx] ?? idx + 1}
                            </span>
                            <span className="text-xs sm:text-sm leading-relaxed">
                              <InlineRichText text={option} />
                            </span>
                          </span>
                          {isSelected && isOptionCorrect && (
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400 mt-1"
                              aria-hidden="true"
                            />
                          )}
                          {isSelected && !isOptionCorrect && (
                            <XCircle
                              className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400 mt-1"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {selectedOption !== null && (
                    <div
                      className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                        isCorrectAnswer
                          ? "border-emerald-500/30 bg-emerald-500/10 text-foreground"
                          : "border-red-500/30 bg-red-500/10 text-foreground"
                      }`}
                    >
                      {isCorrectAnswer ? (
                        <p>
                          <strong className="font-semibold text-emerald-700 dark:text-emerald-400">
                            Mandou bem!{" "}
                          </strong>
                          <InlineRichText text={deck.microCheck.explanation} />
                        </p>
                      ) : (
                        <p>
                          <strong className="font-semibold text-red-700 dark:text-red-400">
                            Quase lá!{" "}
                          </strong>
                          Tente outra alternativa para liberar a explicação e garantir seus +10 XP.
                        </p>
                      )}
                    </div>
                  )}
                </>
              )}
            </motion.section>
          </AnimatePresence>
        </div>

        {/* Rodapé limpo de navegação */}
        <div className="flex items-center justify-between gap-3 border-t border-border bg-surface-muted/40 px-5 sm:px-8 py-3.5">
          <Button
            variant="outline"
            size="sm"
            disabled={slideIndex === 0}
            onClick={goPrev}
            leftIcon={<ChevronLeft className="h-4 w-4" />}
          >
            Anterior
          </Button>

          <div className="flex flex-col items-center gap-1" aria-hidden="true">
            <div className="flex items-center gap-1.5">
              {SLIDE_LABELS.map((label, idx) => (
                <span
                  key={label}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === slideIndex
                      ? "w-5 bg-brand"
                      : "w-1.5 bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
            <span className="hidden sm:inline text-[10px] text-muted-foreground">
              ← → navegar slides
            </span>
          </div>

          {slideIndex < TOTAL_SLIDES - 1 ? (
            <Button
              variant="brand"
              size="sm"
              onClick={goNext}
              rightIcon={<ChevronRight className="h-4 w-4" />}
            >
              Próximo: {SLIDE_LABELS[slideIndex + 1]}
            </Button>
          ) : (
            <Link href={firstExerciseHref}>
              <Button
                variant="brand"
                size="sm"
                leftIcon={<Play className="h-3.5 w-3.5" />}
                rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              >
                Começar {firstExerciseLabel}
              </Button>
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
