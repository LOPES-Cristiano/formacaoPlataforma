"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Copy,
  Lightbulb,
  Map as MapIcon,
  Menu,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";
import { Button, Progress, toast } from "lopes-ui";
import type { ExerciseSummary, TrackMeta } from "@/lib/track-meta";
import type { TrackTopic } from "@/lib/track-curriculum";
import type { LessonFlowStep, ModuleLesson } from "@/lib/module-lessons";
import { isModuleIntroDone, markModuleIntroDone } from "@/lib/module-slides";
import { usePlatform } from "@/context/PlatformContext";
import { ModuleAnimatedVisual } from "@/components/ModuleAnimatedVisuals";

interface ModuleLessonReaderProps {
  track: TrackMeta;
  lesson: ModuleLesson;
  allTopics: TrackTopic[];
  moduleExercises: ExerciseSummary[];
  firstExerciseHref: string;
  firstExerciseLabel: string;
}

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
              className="rounded-md bg-surface-muted px-1.5 py-0.5 font-mono text-[0.88em] text-brand border border-border/70"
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

function CopyableCodeBlock({
  title,
  code,
  highlightLines = [],
}: {
  title: string;
  code: string;
  highlightLines?: number[];
}) {
  const [copied, setCopied] = useState(false);
  const lines = code.split("\n");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success("Código copiado!");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Não foi possível copiar.");
    }
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-[#0d1117] text-zinc-100">
      <div className="flex items-center justify-between border-b border-white/10 bg-[#161b22] px-4 py-2">
        <span className="inline-flex items-center gap-2 font-mono text-xs text-emerald-400">
          <Code2 className="h-4 w-4" aria-hidden="true" />
          <span className="text-zinc-200">{title}</span>
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-zinc-200 hover:bg-white/10 transition cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span>Copiado</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copiar código</span>
            </>
          )}
        </button>
      </div>
      <div className="overflow-x-auto p-4 font-mono text-xs sm:text-[13px] leading-relaxed">
        {lines.map((line, idx) => {
          const lineNo = idx + 1;
          const highlighted = highlightLines.includes(lineNo);
          return (
            <div
              key={idx}
              className={`flex gap-4 px-2 py-0.5 rounded ${
                highlighted ? "bg-emerald-500/15 border-l-2 border-emerald-400" : ""
              }`}
            >
              <span className="w-5 shrink-0 select-none text-right text-zinc-500 tabular-nums">
                {lineNo}
              </span>
              <span className="whitespace-pre text-zinc-100">{line || " "}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FlowCarousel({ steps }: { steps: LessonFlowStep[] }) {
  const [index, setIndex] = useState(0);
  const current = steps[index];
  const hasNext = index < steps.length - 1;

  return (
    <div className="rounded-lg border border-border bg-surface-muted/35 p-4 sm:p-5 space-y-4">
      {/* Barra de passos clicável no topo */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {steps.map((s, idx) => {
            const active = idx === index;
            const passed = idx < index;
            return (
              <button
                key={s.title}
                type="button"
                onClick={() => setIndex(idx)}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "border-brand bg-brand-soft text-brand"
                    : passed
                      ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="font-mono text-[11px]">{idx + 1}.</span>
                <span className="hidden sm:inline max-w-[140px] truncate">
                  {s.badge ?? `Passo ${idx + 1}`}
                </span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[11px] font-semibold text-muted-foreground tabular-nums">
          {index + 1} / {steps.length}
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -14 }}
          transition={{ duration: 0.18 }}
          className="space-y-3"
        >
          <h4 className="text-base sm:text-lg font-bold text-foreground">
            {current.title}
          </h4>
          <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
            <InlineRichText text={current.caption} />
          </p>
          {current.code && (
            <CopyableCodeBlock
              title={current.badge ?? `Passo ${index + 1}`}
              code={current.code}
              highlightLines={current.highlightLines}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Controles inferiores claros com borda pulsante no botão Próximo */}
      <div className="flex items-center justify-between gap-3 border-t border-border/70 pt-3">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground disabled:opacity-40 hover:border-brand transition cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>Anterior</span>
        </button>

        <div className="flex items-center gap-1.5">
          {steps.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Ir para passo ${idx + 1}`}
              className={`h-1.5 rounded-sm transition-all cursor-pointer ${
                idx === index ? "w-6 bg-brand" : "w-2 bg-border hover:bg-muted-foreground/50"
              }`}
            />
          ))}
        </div>

        <div className="relative inline-flex">
          {hasNext && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 rounded-lg border-2 border-brand/60"
              animate={{ opacity: [0.8, 0.15, 0.8], scale: [1, 1.05, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
          <button
            type="button"
            disabled={!hasNext}
            onClick={() => setIndex((i) => Math.min(steps.length - 1, i + 1))}
            className={`relative inline-flex items-center gap-1.5 rounded-md border px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
              hasNext
                ? "border-brand bg-brand text-brand-foreground hover:opacity-95"
                : "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 opacity-85"
            }`}
          >
            <span>{hasNext ? "Próximo passo" : "Concluído ✓"}</span>
            {hasNext && <ChevronRight className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}

export function ModuleLessonReader({
  track,
  lesson,
  allTopics,
  moduleExercises,
  firstExerciseHref,
  firstExerciseLabel,
}: ModuleLessonReaderProps) {
  const { awardFocusSessionXp, getExerciseProgress } = usePlatform();
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sidebarTab, setSidebarTab] = useState<"mapa" | "modulos">("mapa");
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [introDone, setIntroDone] = useState(false);

  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const totalRailItems = lesson.cards.length + 1; // cards + micro-check

  useEffect(() => {
    setIntroDone(isModuleIntroDone(lesson.trackSlug, lesson.topicId));
  }, [lesson.trackSlug, lesson.topicId]);

  useEffect(() => {
    const elements = cardRefs.current.filter(Boolean) as HTMLElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const idx = Number(visible.target.getAttribute("data-card-idx"));
          if (!Number.isNaN(idx)) setActiveCardIndex(idx);
        }
      },
      { rootMargin: "-15% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lesson.cards.length]);

  function scrollToCard(idx: number) {
    setDrawerOpen(false);
    const el = cardRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveCardIndex(idx);
    }
  }

  function handleMarkDone() {
    const newlyMarked = markModuleIntroDone(lesson.trackSlug, lesson.topicId);
    setIntroDone(true);
    if (newlyMarked) {
      awardFocusSessionXp(10, true);
      toast.success("+10 XP! Introdução do módulo concluída");
    }
  }

  function handleSelectOption(idx: number) {
    setSelectedOption(idx);
    if (idx === lesson.microCheck.correctIndex) {
      handleMarkDone();
    }
  }

  const currentTopicIdx = allTopics.findIndex((t) => t.id === lesson.topicId);
  const nextTopic =
    currentTopicIdx >= 0 && currentTopicIdx < allTopics.length - 1
      ? allTopics[currentTopicIdx + 1]
      : null;

  const progressPct = Math.round(((activeCardIndex + 1) / totalRailItems) * 100);
  const isCorrect = selectedOption === lesson.microCheck.correctIndex;

  const railEntries = [
    ...lesson.cards.map((c, idx) => ({
      idx,
      label: c.title,
      sub: c.badge,
    })),
    {
      idx: lesson.cards.length,
      label: "Micro-Check & Prática",
      sub: "Check Final",
    },
  ];

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Cabeçalho da sidebar: voltar + título + progresso */}
      <div className="space-y-3 border-b border-border p-4">
        <Link
          href={`/trilha/${track.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-brand transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Voltar à trilha</span>
        </Link>

        <div className="space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-brand">
            Missão {String(lesson.order).padStart(2, "0")} · {track.title}
          </p>
          <h2 className="text-sm font-extrabold text-foreground leading-snug">
            {lesson.title}
          </h2>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-mono font-bold text-brand tabular-nums">
              Card {String(activeCardIndex + 1).padStart(2, "0")}/
              {String(totalRailItems).padStart(2, "0")}
            </span>
            <span className="text-muted-foreground tabular-nums">{progressPct}%</span>
          </div>
          <Progress value={progressPct} size="sm" tone="success" />
        </div>

        {/* Abas compactas da sidebar: Mapa da Aula | Módulos */}
        <div className="grid grid-cols-2 gap-1 rounded-xl border border-border bg-surface-muted/60 p-1">
          <button
            type="button"
            onClick={() => setSidebarTab("mapa")}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              sidebarTab === "mapa"
                ? "bg-card text-foreground shadow-2xs border border-border/80"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <MapIcon className="h-3.5 w-3.5 text-brand" />
            <span>Cards</span>
          </button>
          <button
            type="button"
            onClick={() => setSidebarTab("modulos")}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              sidebarTab === "modulos"
                ? "bg-card text-foreground shadow-2xs border border-border/80"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Menu className="h-3.5 w-3.5 text-brand" />
            <span>Módulos</span>
          </button>
        </div>
      </div>

      {/* Corpo rolável da sidebar */}
      <div className="thin-scrollbar flex-1 overflow-y-auto p-3 space-y-4">
        {sidebarTab === "mapa" ? (
          <>
            {/* Trilho integrado dos Cards da Aula */}
            <div className="space-y-1">
              <p className="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Mapa desta Aula
              </p>
              {railEntries.map((entry) => {
                const isCurrent = entry.idx === activeCardIndex;
                const isPassed = entry.idx < activeCardIndex;
                return (
                  <button
                    key={entry.idx}
                    type="button"
                    onClick={() => scrollToCard(entry.idx)}
                    className={`group flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition cursor-pointer ${
                      isCurrent
                        ? "bg-brand-soft/60 text-foreground"
                        : "hover:bg-surface-muted/70 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span
                      className={`h-6 w-1 shrink-0 rounded-full transition-all ${
                        isCurrent
                          ? "bg-brand"
                          : isPassed
                            ? "bg-emerald-500"
                            : "bg-border group-hover:bg-muted-foreground"
                      }`}
                    />
                    <span
                      className={`font-mono text-[11px] font-bold tabular-nums shrink-0 ${
                        isCurrent
                          ? "text-brand"
                          : isPassed
                            ? "text-emerald-500"
                            : "text-muted-foreground/70"
                      }`}
                    >
                      {String(entry.idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`truncate text-xs ${
                        isCurrent ? "font-bold text-foreground" : "font-medium"
                      }`}
                    >
                      {entry.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Exercícios desta Missão logo abaixo */}
            {moduleExercises.length > 0 && (
              <div className="border-t border-border pt-3 space-y-1">
                <p className="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Exercícios da Missão ({moduleExercises.length})
                </p>
                {moduleExercises.map((ex) => {
                  const exDone =
                    getExerciseProgress(track.slug, ex.slug)?.situacao === "concluido";
                  return (
                    <Link
                      key={ex.slug}
                      href={`/trilha/${track.slug}/${ex.slug}`}
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs text-muted-foreground hover:bg-surface-muted hover:text-foreground transition"
                    >
                      <span className="truncate">
                        Ex {String(ex.number).padStart(2, "0")} — {ex.title}
                      </span>
                      {exDone && (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      )}
                    </Link>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <nav className="space-y-1">
            <p className="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Todos os Módulos ({allTopics.length})
            </p>
            {allTopics.map((t) => {
              const isCurrent = t.id === lesson.topicId;
              const done = isModuleIntroDone(track.slug, t.id);
              return (
                <Link
                  key={t.id}
                  href={`/trilha/${track.slug}/modulo/${t.id}`}
                  onClick={() => setDrawerOpen(false)}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-xs transition ${
                    isCurrent
                      ? "border-brand bg-brand-soft/45 font-bold text-foreground"
                      : "border-transparent hover:bg-surface-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="truncate">
                    {String(t.order).padStart(2, "0")}. {t.title}
                  </span>
                  {done && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />}
                </Link>
              );
            })}
          </nav>
        )}
      </div>

      {/* Rodapé da sidebar: CTA direto para o exercício */}
      <div className="border-t border-border p-3">
        <Link href={firstExerciseHref} className="block">
          <Button
            variant="brand"
            size="sm"
            className="w-full"
            rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
          >
            Ir para {firstExerciseLabel}
          </Button>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* BARRA COMPACTA APENAS NO MOBILE (< lg) */}
      <div className="sticky top-16 z-30 border-b border-border bg-card/95 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between gap-2 px-4 py-2.5">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-foreground"
          >
            <Menu className="h-4 w-4 text-brand" />
            <span>
              Card {String(activeCardIndex + 1).padStart(2, "0")}/
              {String(totalRailItems).padStart(2, "0")}
            </span>
          </button>
          <Link href={`/trilha/${track.slug}`}>
            <Button variant="outline" size="sm" leftIcon={<ArrowLeft className="h-3.5 w-3.5" />}>
              Trilha
            </Button>
          </Link>
        </div>
      </div>

      {/* DRAWER MOBILE */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              className="fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] border-r border-border bg-card shadow-2xl lg:hidden"
            >
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Fechar menu"
                className="absolute right-3 top-3 z-10 rounded-lg p-1.5 text-muted-foreground hover:bg-surface-muted cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* LAYOUT FULL-WIDTH: SIDEBAR ANCORADA À ESQUERDA (ALTURA TOTAL) + CANVAS AMPLO DE LEITURA */}
      <div className="flex w-full min-h-[calc(100vh-4rem)] items-stretch">
        <aside className="hidden w-80 xl:w-[340px] shrink-0 border-r border-border bg-card lg:block">
          <div className="sticky top-16 h-[calc(100vh-4rem)]">
            {sidebarContent}
          </div>
        </aside>

        {/* CANVAS DE LEITURA COM CONTRASTE SUTIL PARA OS CARDS SALTAREM */}
        <main className="min-w-0 flex-1 bg-surface-muted/35 px-4 pt-6 pb-24 sm:px-8 lg:px-10 lg:pb-12 xl:px-14">
          <div className="mx-auto max-w-4xl xl:max-w-5xl space-y-6">
            {/* HERO COMPACTO E DIRETO AO PONTO (TRAZ O CARD 01 PARA A PRIMEIRA DOBRA) */}
            <section className="rounded-lg border border-border bg-card px-6 py-5 sm:px-8 sm:py-6 shadow-xs">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="space-y-2.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-brand-border/60 bg-brand-soft px-2.5 py-0.5 text-xs font-bold text-brand">
                      <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{lesson.heroTag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5 shrink-0" /> ~{lesson.estimatedMinutes} min
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap text-xs text-muted-foreground">
                      <BookOpen className="h-3.5 w-3.5 shrink-0" /> {lesson.cards.length} cards + check
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground leading-tight">
                    {lesson.title}
                  </h1>
                  <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed max-w-3xl">
                    {lesson.subtitle}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={handleMarkDone}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                      introDone
                        ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                        : "border-border bg-surface text-muted-foreground hover:border-brand hover:text-foreground"
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{introDone ? "Concluída" : "Marcar concluída"}</span>
                  </button>
                </div>
              </div>
            </section>

            {/* CARDS DIDÁTICOS VERTICAIS */}
            {lesson.cards.map((card, idx) => (
              <article
                key={card.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-card-idx={idx}
                className="scroll-mt-24 space-y-3"
              >
                {card.stageNumber && card.stageLabel && (
                  <div className="flex items-center gap-3 pt-1">
                    <span className="font-mono text-xl sm:text-2xl font-extrabold text-emerald-500/85">
                      {card.stageNumber}
                    </span>
                    <div className="flex items-center gap-3">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                        {card.stageLabel}
                      </p>
                      <div className="h-px w-16 bg-emerald-500/35" />
                    </div>
                  </div>
                )}

                <div className="rounded-lg border border-border bg-card p-6 sm:p-8 shadow-xs space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center whitespace-nowrap rounded-md bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      {card.badge}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
                      {card.title}
                    </h2>
                  </div>

                  <div className="space-y-3 text-[15px] sm:text-base leading-relaxed text-muted-foreground max-w-4xl">
                    {card.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>
                        <InlineRichText text={p} />
                      </p>
                    ))}
                  </div>

                  {card.visualDemo && (
                    <div className="space-y-2 pt-1">
                      <ModuleAnimatedVisual demoId={card.visualDemo} />
                      {card.visualCaption && (
                        <p className="text-center text-xs text-muted-foreground">
                          {card.visualCaption}
                        </p>
                      )}
                    </div>
                  )}

                  {card.flowSteps && card.flowSteps.length > 0 && (
                    <FlowCarousel steps={card.flowSteps} />
                  )}

                  {card.codeBlock && (
                    <CopyableCodeBlock
                      title={card.codeBlock.title}
                      code={card.codeBlock.code}
                      highlightLines={card.codeBlock.highlightLines}
                    />
                  )}

                  {card.compare && (
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-lg border border-rose-500/30 bg-rose-500/6 p-4 space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400">
                          <XCircle className="h-4 w-4" />
                          <span>{card.compare.avoidLabel ?? "Evite"}</span>
                        </div>
                        <pre className="rounded-md border border-rose-500/20 bg-card p-3.5 font-mono text-xs text-foreground overflow-x-auto leading-relaxed">
                          {card.compare.avoid}
                        </pre>
                      </div>
                      <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/6 p-4 space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="h-4 w-4" />
                          <span>{card.compare.preferLabel ?? "Prefira"}</span>
                        </div>
                        <pre className="rounded-md border border-emerald-500/20 bg-card p-3.5 font-mono text-xs text-foreground overflow-x-auto leading-relaxed">
                          {card.compare.prefer}
                        </pre>
                      </div>
                    </div>
                  )}

                  {card.takeaway && (
                    <div className="rounded-lg border border-brand-border/60 bg-brand-soft/25 p-4 sm:p-5 flex items-start gap-3">
                      <Lightbulb className="h-5 w-5 shrink-0 text-brand mt-0.5" />
                      <div className="space-y-1 text-sm leading-relaxed text-foreground">
                        <p className="text-xs font-bold uppercase tracking-wider text-brand">
                          Regra de Ouro
                        </p>
                        <p>
                          <InlineRichText text={card.takeaway} />
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            ))}

            {/* CARD FINAL: MICRO-CHECK + PRÓXIMOS PASSOS */}
            <section
              ref={(el) => {
                cardRefs.current[lesson.cards.length] = el;
              }}
              data-card-idx={lesson.cards.length}
              className="scroll-mt-24 rounded-lg border border-border bg-card p-6 sm:p-8 shadow-xs space-y-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center whitespace-nowrap rounded-md bg-brand-soft border border-brand-border/60 px-2.5 py-0.5 font-mono text-xs font-bold text-brand">
                  Check Final · +10 XP
                </span>
                {introDone && (
                  <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Concluído
                  </span>
                )}
              </div>

              <h2 className="text-lg sm:text-xl font-extrabold text-foreground leading-snug">
                <InlineRichText text={lesson.microCheck.question} />
              </h2>

              <div className="space-y-2.5">
                {lesson.microCheck.options.map((opt, idx) => {
                  const picked = selectedOption === idx;
                  const right = idx === lesson.microCheck.correctIndex;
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
                  className={`rounded-xl border p-4 text-sm leading-relaxed ${
                    isCorrect
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                  }`}
                >
                  <strong>{isCorrect ? "Mandou bem! " : "Quase lá! "}</strong>
                  <InlineRichText text={lesson.microCheck.explanation} />
                </motion.div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                <Link href={firstExerciseHref}>
                  <Button variant="brand" size="md" rightIcon={<ArrowRight className="h-4 w-4" />}>
                    Praticar agora: {firstExerciseLabel}
                  </Button>
                </Link>

                {nextTopic && (
                  <Link href={`/trilha/${track.slug}/modulo/${nextTopic.id}`}>
                    <Button variant="outline" size="md" rightIcon={<ChevronRight className="h-4 w-4" />}>
                      Próximo módulo: {nextTopic.title}
                    </Button>
                  </Link>
                )}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
