"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Editor, { type OnMount } from "@monaco-editor/react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Boxes,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Copy,
  Layers,
  Lightbulb,
  Map as MapIcon,
  Menu,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";
import { toast, useTheme } from "lopes-ui";
import type { ExerciseSummary, TrackMeta } from "@/lib/track-meta";
import type { TrackTopic } from "@/lib/track-curriculum";
import type { LessonFlowStep, ModuleLesson } from "@/lib/module-lessons";
import { isModuleIntroDone, markModuleIntroDone } from "@/lib/module-slides";
import { usePlatform } from "@/context/PlatformContext";
import { ModuleAnimatedVisual } from "@/components/ModuleAnimatedVisuals";
import { BenchFigure } from "@/components/iso/BenchFigure";
import { TrackBenchDeck } from "@/components/iso/TrackBenchDeck";
import {
  createModuleLessonScene,
  createModulePartToStep,
} from "@/components/iso/module-card-scene";
import { getTrackBench, type TrackBenchSpec } from "@/components/iso/scenes";
import s from "@/components/iso/IsoHome.module.css";

export interface ModuleLessonReaderProps {
  track: TrackMeta;
  lesson: ModuleLesson;
  allTopics: TrackTopic[];
  moduleExercises: ExerciseSummary[];
  firstExerciseHref: string;
  firstExerciseLabel: string;
  trackBench?: TrackBenchSpec;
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
              className={`${s.mono} rounded-md border ${s.line} px-1.5 py-0.5 text-[0.88em]`}
              style={{
                color: "var(--iso-brand-left)",
                background: "color-mix(in oklab, var(--brand) 8%, var(--iso-paper))",
              }}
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

function resolveMonacoLanguage(track: TrackMeta, sampleCode = ""): string {
  const trimmed = sampleCode.trim();
  if (track.slug === "css-avancado" || (track.slug === "html-css" && !trimmed.startsWith("<"))) {
    return "css";
  }
  if (track.slug === "react-nextjs") return "typescript";
  if (track.language === "java") return "java";
  if (track.language === "javascript") return "javascript";
  if (track.language === "sql") return "sql";
  if (track.language === "bash") return "shell";
  if (track.language === "html") return "html";
  return "plaintext";
}

function CopyableCodeBlock({
  title,
  code,
  language = "java",
}: {
  title: string;
  code: string;
  language?: string;
  highlightLines?: number[];
}) {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);
  const lineCount = Math.max(3, code.split("\n").length);
  const editorHeight = Math.min(460, lineCount * 22 + 24);
  const isDark = theme === "dark";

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
    <div className="overflow-hidden rounded-none border border-border/55 bg-[var(--iso-paper)]">
      <div
        className="flex min-h-[40px] items-center justify-between border-b border-border/50 px-4 py-1.5"
        style={{ background: "var(--iso-stage)" }}
      >
        <span className={`${s.mono} inline-flex items-center gap-2 text-xs font-semibold`}>
          <Code2 className="h-4 w-4" style={{ color: "var(--iso-brand-left)" }} aria-hidden="true" />
          <span>{title}</span>
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className={`${s.btn} !rounded-none !px-2.5 !py-1 !text-[11px] cursor-pointer`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" style={{ color: "var(--iso-ok-left)" }} aria-hidden="true" />
              <span>Copiado</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copiar código</span>
            </>
          )}
        </button>
      </div>
      <div style={{ height: editorHeight }}>
        <Editor
          height="100%"
          language={language}
          theme={isDark ? "vs-dark" : "light"}
          value={code}
          options={{
            readOnly: true,
            domReadOnly: true,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            wordWrap: "on",
            fontSize: 13.5,
            lineHeight: 22,
            padding: { top: 12, bottom: 12 },
            lineNumbersMinChars: 3,
            folding: false,
            renderLineHighlight: "none",
            overviewRulerLanes: 0,
            scrollbar: {
              vertical: lineCount > 19 ? "auto" : "hidden",
              horizontal: "auto",
              alwaysConsumeMouseWheel: false,
            },
          }}
        />
      </div>
    </div>
  );
}

function CompareCodeBlock({
  avoid,
  prefer,
  avoidLabel = "Evite",
  preferLabel = "Prefira",
  language = "java",
}: {
  avoid: string;
  prefer: string;
  avoidLabel?: string;
  preferLabel?: string;
  language?: string;
}) {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);
  const avoidLines = avoid.split("\n");
  const preferLines = prefer.split("\n");
  const maxLines = Math.max(3, avoidLines.length, preferLines.length);
  const editorHeight = Math.min(440, maxLines * 22 + 28);
  const isDark = theme === "dark";

  const changedLines = useMemo(() => {
    const avoidChanged: number[] = [];
    const preferChanged: number[] = [];
    const len = Math.max(avoidLines.length, preferLines.length);
    for (let i = 0; i < len; i++) {
      if ((avoidLines[i] ?? "").trim() !== (preferLines[i] ?? "").trim()) {
        if (i < avoidLines.length && avoidLines[i]!.trim().length > 0) avoidChanged.push(i + 1);
        if (i < preferLines.length && preferLines[i]!.trim().length > 0) preferChanged.push(i + 1);
      }
    }
    return { avoidChanged, preferChanged };
  }, [avoidLines, preferLines]);

  const decorateUnderline = (lineNumbers: number[], className: string): OnMount => {
    return (editor, monaco) => {
      const model = editor.getModel();
      if (!model || lineNumbers.length === 0) return;
      editor.createDecorationsCollection(
        lineNumbers.map((ln) => {
          const lineText = model.getLineContent(ln);
          const firstNonSpace = Math.max(1, lineText.search(/\S/) + 1);
          const lastCol = Math.max(firstNonSpace, lineText.trimEnd().length + 1);
          return {
            range: new monaco.Range(ln, firstNonSpace, ln, lastCol),
            options: { inlineClassName: className },
          };
        }),
      );
    };
  };

  async function handleCopyPrefer() {
    try {
      await navigator.clipboard.writeText(prefer);
      setCopied(true);
      toast.success("Código recomendado copiado!");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Não foi possível copiar.");
    }
  }

  const sharedEditorOptions = {
    readOnly: true,
    domReadOnly: true,
    minimap: { enabled: false },
    scrollBeyondLastLine: false,
    wordWrap: "on" as const,
    fontSize: 13.5,
    lineHeight: 22,
    padding: { top: 12, bottom: 12 },
    lineNumbersMinChars: 3,
    folding: false,
    renderLineHighlight: "none" as const,
    overviewRulerLanes: 0,
    scrollbar: {
      vertical: (maxLines > 18 ? "auto" : "hidden") as "auto" | "hidden",
      horizontal: "auto" as const,
      alwaysConsumeMouseWheel: false,
    },
  };

  return (
    <div className="overflow-hidden rounded-none border border-border/55 bg-[var(--iso-paper)]">
      <style>{`
        .iso-cmp-avoid-ul { border-bottom: 1.5px solid rgba(229, 83, 75, 0.55); }
        .iso-cmp-prefer-ul { border-bottom: 1.5px solid rgba(47, 158, 106, 0.6); }
      `}</style>
      <div className="grid grid-cols-1 divide-y divide-border/50 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
        {/* Lado esquerdo: Evite */}
        <div className="min-w-0">
          <div
            className="flex min-h-[40px] items-center justify-between border-b border-border/45 px-4 py-1.5"
            style={{ background: "var(--iso-stage)" }}
          >
            <span className={`${s.mono} inline-flex items-center gap-2 text-xs font-bold text-[#d2453d]`}>
              <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{avoidLabel}</span>
            </span>
          </div>
          <div style={{ height: editorHeight }}>
            <Editor
              height="100%"
              language={language}
              theme={isDark ? "vs-dark" : "light"}
              value={avoid}
              onMount={decorateUnderline(changedLines.avoidChanged, "iso-cmp-avoid-ul")}
              options={sharedEditorOptions}
            />
          </div>
        </div>

        {/* Lado direito: Prefira */}
        <div className="min-w-0">
          <div
            className="flex min-h-[40px] items-center justify-between gap-2 border-b border-border/45 px-4 py-1.5"
            style={{ background: "var(--iso-stage)" }}
          >
            <span
              className={`${s.mono} inline-flex min-w-0 items-center gap-2 text-xs font-bold`}
              style={{ color: "var(--iso-ok-left)" }}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{preferLabel}</span>
            </span>
            <button
              type="button"
              onClick={handleCopyPrefer}
              className={`${s.btn} !rounded-none !px-2.5 !py-1 !text-[11px] shrink-0 cursor-pointer`}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" style={{ color: "var(--iso-ok-left)" }} aria-hidden="true" />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copiar</span>
                </>
              )}
            </button>
          </div>
          <div style={{ height: editorHeight }}>
            <Editor
              height="100%"
              language={language}
              theme={isDark ? "vs-dark" : "light"}
              value={prefer}
              onMount={decorateUnderline(changedLines.preferChanged, "iso-cmp-prefer-ul")}
              options={sharedEditorOptions}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function FlowCarousel({ steps }: { steps: LessonFlowStep[] }) {
  const [index, setIndex] = useState(0);
  const current = steps[index];
  const hasNext = index < steps.length - 1;

  return (
    <div className={`${s.stage} space-y-4 p-4 sm:p-5`}>
      {/* Barra de passos clicável no topo */}
      <div className={`flex flex-wrap items-center justify-between gap-3 border-b ${s.line} pb-3`}>
        <div className="flex flex-wrap items-center gap-1.5">
          {steps.map((st, idx) => {
            const active = idx === index;
            const passed = idx < index;
            return (
              <button
                key={st.title}
                type="button"
                onClick={() => setIndex(idx)}
                className={`${s.opt} ${active ? s.optOn : passed ? s.optOk : ""} inline-flex items-center gap-1.5 cursor-pointer`}
              >
                <span className={`${s.mono} text-[11px]`}>{idx + 1}.</span>
                <span className="hidden max-w-[140px] truncate sm:inline">
                  {st.badge ?? `Passo ${idx + 1}`}
                </span>
              </button>
            );
          })}
        </div>

        <span className={`${s.mono} ${s.muted} text-[11px] font-bold tabular-nums`}>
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
          <h4 className="text-base font-bold sm:text-lg">{current.title}</h4>
          <p className={`${s.muted} text-sm leading-relaxed sm:text-[15px]`}>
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

      {/* Controles inferiores */}
      <div className={`flex items-center justify-between gap-3 border-t ${s.line} pt-3`}>
        <button
          type="button"
          disabled={index === 0}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          className={`${s.btn} !px-3 !py-1.5 !text-xs cursor-pointer`}
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Anterior</span>
        </button>

        <div className="flex items-center gap-1.5">
          {steps.map((st, idx) => (
            <button
              key={st.title}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Ir para passo ${idx + 1}`}
              className="h-1.5 rounded-sm transition-all cursor-pointer"
              style={{
                width: idx === index ? 24 : 8,
                background: idx === index ? "var(--iso-brand-left)" : "var(--iso-line)",
              }}
            />
          ))}
        </div>

        <button
          type="button"
          disabled={!hasNext}
          onClick={() => setIndex((i) => Math.min(steps.length - 1, i + 1))}
          className={`${hasNext ? s.btnBrand : s.btn} !px-3.5 !py-1.5 !text-xs cursor-pointer`}
          style={
            !hasNext
              ? {
                  color: "var(--iso-ok-left)",
                  borderColor: "color-mix(in oklab, var(--iso-ok-left) 40%, var(--iso-line))",
                  opacity: 0.9,
                }
              : undefined
          }
        >
          <span>{hasNext ? "Próximo passo" : "Concluído ✓"}</span>
          {hasNext && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
        </button>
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
  trackBench: trackBenchProp,
}: ModuleLessonReaderProps) {
  const trackBench = trackBenchProp ?? getTrackBench(track.slug);
  const { awardFocusSessionXp, getExerciseProgress } = usePlatform();
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sidebarTab, setSidebarTab] = useState<"mapa" | "modulos">("mapa");
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [introDone, setIntroDone] = useState(false);
  const [benchMode, setBenchMode] = useState<"track" | "lesson">(() =>
    trackBench ? "track" : "lesson",
  );
  const [stageCollapsed, setStageCollapsed] = useState(false);

  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const totalRailItems = lesson.cards.length + 1; // cards + micro-check

  useEffect(() => {
    setIntroDone(isModuleIntroDone(lesson.trackSlug, lesson.topicId));
    setSelectedOption(null);
    setActiveCardIndex(0);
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
      { rootMargin: "-15% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lesson.cards.length, lesson.topicId]);

  function scrollToCard(idx: number) {
    const clamped = Math.max(0, Math.min(totalRailItems - 1, idx));
    setDrawerOpen(false);
    setActiveCardIndex(clamped);
    const el = cardRefs.current[clamped];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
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
  const checkPassed = introDone || isCorrect;

  const lessonScene = useMemo(
    () => createModuleLessonScene(lesson, checkPassed),
    [lesson, checkPassed],
  );
  const partToStep = useMemo(() => createModulePartToStep(lesson), [lesson]);

  const railEntries = useMemo(
    () => [
      ...lesson.cards.map((c, idx) => ({
        idx,
        label: c.title,
        sub: c.badge,
      })),
      {
        idx: lesson.cards.length,
        label: "Micro-Check & Prática",
        sub: "Check",
      },
    ],
    [lesson.cards],
  );

  const activeEntry = railEntries[activeCardIndex] ?? railEntries[0]!;
  const litMeter = Math.round(((activeCardIndex + 1) / totalRailItems) * 12);

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Cabeçalho da sidebar */}
      <div className={`space-y-3 border-b ${s.line} p-4`}>
        <Link
          href={`/trilha/${track.slug}`}
          className={`${s.muted} inline-flex items-center gap-1.5 text-xs font-semibold transition hover:text-foreground`}
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Voltar à trilha</span>
        </Link>

        <div className="space-y-1">
          <p
            className={`${s.mono} text-[10.5px] font-bold uppercase tracking-[0.12em]`}
            style={{ color: "var(--iso-brand-left)" }}
          >
            Missão {String(lesson.order).padStart(2, "0")} · {track.title}
          </p>
          <h2 className="text-sm font-extrabold leading-snug">{lesson.title}</h2>
        </div>

        <div className="space-y-1.5">
          <div className={`${s.mono} flex items-center justify-between text-[11px] tabular-nums`}>
            <span className="font-bold" style={{ color: "var(--iso-brand-left)" }}>
              Card {String(activeCardIndex + 1).padStart(2, "0")}/
              {String(totalRailItems).padStart(2, "0")}
            </span>
            <span className={s.muted}>{progressPct}%</span>
          </div>
          <div
            className={s.meter}
            style={{ ["--acc" as string]: "var(--iso-brand-left)" }}
            aria-hidden="true"
          >
            {Array.from({ length: 12 }).map((_, k) => (
              <span key={k} data-on={k < litMeter ? "" : undefined} />
            ))}
          </div>
        </div>

        {/* Abas compactas da sidebar: Cards | Módulos */}
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => setSidebarTab("mapa")}
            aria-pressed={sidebarTab === "mapa"}
            className={`${s.opt} ${sidebarTab === "mapa" ? s.optOn : ""} inline-flex items-center justify-center gap-1.5 cursor-pointer`}
          >
            <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Cards</span>
          </button>
          <button
            type="button"
            onClick={() => setSidebarTab("modulos")}
            aria-pressed={sidebarTab === "modulos"}
            className={`${s.opt} ${sidebarTab === "modulos" ? s.optOn : ""} inline-flex items-center justify-center gap-1.5 cursor-pointer`}
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Módulos</span>
          </button>
        </div>
      </div>

      {/* Corpo rolável da sidebar */}
      <div className="thin-scrollbar flex-1 space-y-4 overflow-y-auto p-3">
        {sidebarTab === "mapa" ? (
          <>
            <div className="space-y-0.5">
              <p className={`${s.mono} ${s.muted} px-2 pb-1 text-[10px] font-bold uppercase tracking-[0.12em]`}>
                Mapa desta Aula
              </p>
              {railEntries.map((entry) => {
                const isCurrent = entry.idx === activeCardIndex;
                const isPassed =
                  entry.idx < activeCardIndex ||
                  (entry.idx === lesson.cards.length && checkPassed);
                return (
                  <button
                    key={entry.idx}
                    type="button"
                    onClick={() => scrollToCard(entry.idx)}
                    className={`${s.navItem} ${isCurrent ? s.navItemOn : ""} w-full text-left cursor-pointer`}
                  >
                    <span
                      className={`${s.navDot} ${isPassed ? s.navDotDone : ""}`}
                      aria-hidden="true"
                    >
                      {isPassed ? <Check className="h-2.5 w-2.5" /> : null}
                    </span>
                    <span className={`${s.mono} shrink-0 text-[10.5px] font-bold tabular-nums`}>
                      {String(entry.idx + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1 truncate">{entry.label}</span>
                  </button>
                );
              })}
            </div>

            {moduleExercises.length > 0 && (
              <div className={`space-y-0.5 border-t ${s.line} pt-3`}>
                <p className={`${s.mono} ${s.muted} px-2 pb-1 text-[10px] font-bold uppercase tracking-[0.12em]`}>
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
                      className={s.navItem}
                    >
                      <span
                        className={`${s.navDot} ${exDone ? s.navDotDone : ""}`}
                        aria-hidden="true"
                      >
                        {exDone ? <Check className="h-2.5 w-2.5" /> : null}
                      </span>
                      <span className="min-w-0 flex-1 truncate">
                        Ex {String(ex.number).padStart(2, "0")} — {ex.title}
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <nav aria-label="Todos os módulos da trilha" className="space-y-0.5">
            <p className={`${s.mono} ${s.muted} px-2 pb-1 text-[10px] font-bold uppercase tracking-[0.12em]`}>
              Todos os Módulos ({allTopics.length})
            </p>
            {allTopics.map((t) => {
              const isCurrent = t.id === lesson.topicId;
              const done = isModuleIntroDone(track.slug, t.id);
              return (
                <Link
                  key={t.id}
                  href={`/trilha/${track.slug}/modulo/${t.id}`}
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() => setDrawerOpen(false)}
                  className={`${s.navItem} ${isCurrent ? s.navItemOn : ""}`}
                >
                  <span
                    className={`${s.navDot} ${done ? s.navDotDone : ""}`}
                    aria-hidden="true"
                  >
                    {done ? <Check className="h-2.5 w-2.5" /> : null}
                  </span>
                  <span className="min-w-0 flex-1 truncate">
                    {String(t.order).padStart(2, "0")}. {t.title}
                  </span>
                </Link>
              );
            })}
          </nav>
        )}
      </div>

      {/* Rodapé da sidebar */}
      <div className={`border-t ${s.line} p-3`}>
        <Link href={firstExerciseHref} className={`${s.btnBrand} w-full`}>
          <span>Ir para {firstExerciseLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );

  const synchronizedLessonStage = (
    <section
      aria-label="Bancada isométrica da aula"
      className={`${s.stage} overflow-hidden`}
    >
      <div className={`flex flex-wrap items-center justify-between gap-2 border-b ${s.line} px-4 py-2.5`}>
        <div className="flex min-w-0 items-center gap-2">
          <span className={s.pillBrand}>Bancada da Aula</span>
          <span className={`${s.mono} ${s.muted} truncate text-[11px] tabular-nums`}>
            {String(activeCardIndex + 1).padStart(2, "0")}/{String(totalRailItems).padStart(2, "0")} ·{" "}
            {activeEntry.sub}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollToCard(activeCardIndex - 1)}
            disabled={activeCardIndex === 0}
            aria-label="Card anterior"
            className={`${s.mini} cursor-pointer`}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollToCard(activeCardIndex + 1)}
            disabled={activeCardIndex >= totalRailItems - 1}
            aria-label="Próximo card"
            className={`${s.mini} cursor-pointer`}
          >
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center">
        <div className="relative flex items-center justify-center px-3 py-3">
          <BenchFigure
            key={`${lesson.trackSlug}:${lesson.topicId}`}
            scene={lessonScene}
            step={activeCardIndex}
            tilt
            className="max-h-[260px] sm:max-h-[300px]"
            label={`Bancada da missão ${lesson.title}, etapa ${activeCardIndex + 1}: ${activeEntry.label}`}
            onPartClick={(partId) => {
              const targetIdx = partToStep[partId];
              if (targetIdx !== undefined) scrollToCard(targetIdx);
            }}
          />
        </div>

        <div className={`flex h-full flex-col justify-between gap-3 border-t lg:border-l lg:border-t-0 ${s.line} bg-[var(--iso-paper)] p-4 sm:p-5`}>
          <div className="space-y-1.5">
            <span className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.12em]`}>
              Etapa {String(activeCardIndex + 1).padStart(2, "0")} de {String(totalRailItems).padStart(2, "0")}
            </span>
            <h2 className="text-base font-extrabold leading-snug tracking-tight sm:text-lg">
              {activeEntry.label}
            </h2>
            <p className={`${s.muted} text-xs leading-relaxed sm:text-[13px]`}>
              {activeCardIndex === lesson.cards.length
                ? checkPassed
                  ? "Missão validada! Selo verde aceso e +10 XP empilhados na bancada."
                  : "Responda o Micro-Check no último card para acender o selo verde e destravar +10 XP."
                : "Role pelos cards abaixo ou clique nas etapas para pular direto ao ponto e ver o conceito ganhar forma física."}
            </p>
          </div>

          <ol
            className="grid gap-1.5 pt-2 overflow-x-auto"
            style={{
              gridTemplateColumns: `repeat(${totalRailItems}, minmax(${totalRailItems > 6 ? "52px" : "0"}, 1fr))`,
            }}
            aria-label="Passos da aula na bancada"
          >
            {railEntries.map((entry) => {
              const on = entry.idx === activeCardIndex;
              const filled = entry.idx <= activeCardIndex;
              return (
                <li key={entry.idx}>
                  <button
                    type="button"
                    onClick={() => scrollToCard(entry.idx)}
                    aria-current={on ? "step" : undefined}
                    className="w-full cursor-pointer text-left"
                  >
                    <div className={s.step}>
                      <div
                        className={s.stepFill}
                        style={{
                          transform: filled ? "scaleX(1)" : "scaleX(0)",
                          transition: "transform 0.32s cubic-bezier(0.23, 1, 0.32, 1)",
                        }}
                      />
                    </div>
                    <span
                      className={`${s.mono} mt-1 block truncate text-[9.5px] font-bold uppercase tracking-[0.08em] ${
                        on ? "" : s.muted
                      }`}
                    >
                      {String(entry.idx + 1).padStart(2, "0")} {entry.sub}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );

  return (
    <div className={`${s.root} min-h-[calc(100dvh-3.5rem)]`}>
      {/* BARRA COMPACTA APENAS NO MOBILE (< lg) */}
      <div
        className={`sticky top-14 z-30 border-b ${s.line} lg:hidden`}
        style={{
          background: "color-mix(in oklab, var(--iso-page) 88%, transparent)",
          backdropFilter: "blur(12px) saturate(1.4)",
        }}
      >
        <div className="flex items-center justify-between gap-2 px-4 py-2">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className={`${s.btn} !py-1.5 !px-3 !text-xs cursor-pointer`}
          >
            <Menu className="h-4 w-4" style={{ color: "var(--iso-brand-left)" }} aria-hidden="true" />
            <span className={`${s.mono} tabular-nums`}>
              Card {String(activeCardIndex + 1).padStart(2, "0")}/
              {String(totalRailItems).padStart(2, "0")}
            </span>
          </button>
          <Link href={`/trilha/${track.slug}`} className={`${s.btn} !py-1.5 !px-3 !text-xs`}>
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Trilha</span>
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
              className={`fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] border-r ${s.line} bg-[var(--iso-paper)] shadow-2xl lg:hidden`}
            >
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Fechar menu"
                className={`${s.mini} absolute right-3 top-3 z-10 cursor-pointer`}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* LAYOUT FULL-WIDTH: SIDEBAR ANCORADA À ESQUERDA + ÁREA DE LEITURA & BANCADA */}
      <div className="flex min-h-[calc(100dvh-3.5rem)] w-full items-stretch">
        <aside className={`hidden w-76 shrink-0 border-r ${s.line} bg-[var(--iso-paper)] lg:block xl:w-80`}>
          <div className="sticky top-14 h-[calc(100dvh-3.5rem)]">{sidebarContent}</div>
        </aside>

        <main className="min-w-0 flex-1 px-4 pt-5 pb-24 sm:px-6 lg:px-8 lg:pb-14 xl:px-10">
          <div className="mx-auto max-w-6xl xl:max-w-[1320px] space-y-6">
            {/* HERO COMPACTO DA MISSÃO */}
            <section className={`${s.card} px-5 py-5 sm:px-7 sm:py-6 space-y-4`}>
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="min-w-0 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={s.pillBrand}>
                      <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>{lesson.heroTag}</span>
                    </span>
                    <span className={`${s.pill} ${s.muted}`}>
                      <Clock className="h-3 w-3 shrink-0" aria-hidden="true" /> ~{lesson.estimatedMinutes} min
                    </span>
                    <span className={`${s.pill} ${s.muted}`}>
                      <BookOpen className="h-3 w-3 shrink-0" aria-hidden="true" /> {lesson.cards.length} cards + check
                    </span>
                  </div>

                  <h1 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                    {lesson.title}
                  </h1>
                  <p className={`${s.muted} max-w-3xl text-sm leading-relaxed sm:text-[15px]`}>
                    {lesson.subtitle}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleMarkDone}
                    className={`${s.btn} !text-xs cursor-pointer`}
                    style={
                      introDone
                        ? {
                            color: "var(--iso-ok-left)",
                            borderColor: "color-mix(in oklab, var(--iso-ok-left) 45%, var(--iso-line))",
                            background: "color-mix(in oklab, var(--iso-ok-left) 12%, var(--iso-paper))",
                          }
                        : undefined
                    }
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{introDone ? "Concluída" : "Marcar concluída"}</span>
                  </button>
                </div>
              </div>

              {/* Alternador 1-clique + controle de exibição da bancada 3D */}
              <div
                className={`flex flex-wrap items-center justify-between gap-2 border-t ${s.line} pt-3.5`}
              >
                <span className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.1em]`}>
                  Visualização Isométrica 3D
                </span>
                <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Alternar bancada isométrica">
                  <button
                    type="button"
                    aria-pressed={!stageCollapsed && benchMode === "lesson"}
                    onClick={() => {
                      setBenchMode("lesson");
                      setStageCollapsed(false);
                    }}
                    className={`${s.opt} ${!stageCollapsed && benchMode === "lesson" ? s.optOn : ""} inline-flex items-center gap-1.5 cursor-pointer`}
                  >
                    <Boxes className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Cena desta Aula (Cards)</span>
                  </button>
                  {trackBench && (
                    <button
                      type="button"
                      aria-pressed={!stageCollapsed && benchMode === "track"}
                      onClick={() => {
                        setBenchMode("track");
                        setStageCollapsed(false);
                      }}
                      className={`${s.opt} ${!stageCollapsed && benchMode === "track" ? s.optOn : ""} inline-flex items-center gap-1.5 cursor-pointer`}
                    >
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Bancada da Trilha</span>
                    </button>
                  )}
                  <button
                    type="button"
                    aria-pressed={stageCollapsed}
                    onClick={() => setStageCollapsed((v) => !v)}
                    className={`${s.opt} ${stageCollapsed ? s.optOn : ""} cursor-pointer`}
                  >
                    {stageCollapsed ? "Mostrar palco 3D" : "Focar só no texto"}
                  </button>
                </div>
              </div>
            </section>

            {/* PALCO ISOMÉTRICO HORIZONTAL ACIMA DOS CARDS (SEM 3ª COLUNA) */}
            {!stageCollapsed && (
              benchMode === "track" && trackBench ? (
                <section aria-label="Bancada completa da trilha">
                  <TrackBenchDeck
                    spec={trackBench}
                    initialStep={currentTopicIdx >= 0 ? currentTopicIdx : 0}
                    trackSlug={track.slug}
                    autoPlay={false}
                  />
                </section>
              ) : (
                synchronizedLessonStage
              )
            )}

            {/* CONTEÚDO PRINCIPAL EM COLUNA AMPLA E DESTACADA */}
            <div className="space-y-6">
              <div className="min-w-0 space-y-6">
                {/* CARDS DIDÁTICOS VERTICAIS */}
                {lesson.cards.map((card, idx) => (
                  <article
                    key={card.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    data-card-idx={idx}
                    className="scroll-mt-20 space-y-3"
                  >
                    {card.stageNumber && card.stageLabel && (
                      <div className="flex items-center gap-3 pt-1">
                        <span
                          className={`${s.mono} text-xl font-extrabold sm:text-2xl`}
                          style={{ color: "var(--iso-ok-left)" }}
                        >
                          {card.stageNumber}
                        </span>
                        <div className="flex items-center gap-3">
                          <p
                            className={`${s.mono} text-[11px] font-bold uppercase tracking-[0.14em]`}
                            style={{ color: "var(--iso-ok-left)" }}
                          >
                            {card.stageLabel}
                          </p>
                          <div
                            className="h-px w-16"
                            style={{ background: "color-mix(in oklab, var(--iso-ok-left) 40%, transparent)" }}
                          />
                        </div>
                      </div>
                    )}

                    <div className={`${s.card} space-y-5 p-6 sm:p-8`}>
                      <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                        {card.title}
                      </h2>

                      <div className={`${s.muted} max-w-4xl space-y-3 text-[15px] leading-relaxed sm:text-base`}>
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
                            <p className={`${s.muted} text-center text-xs`}>{card.visualCaption}</p>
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
                          language={resolveMonacoLanguage(track, card.codeBlock.code)}
                          highlightLines={card.codeBlock.highlightLines}
                        />
                      )}

                      {card.compare && (
                        <CompareCodeBlock
                          avoid={card.compare.avoid}
                          prefer={card.compare.prefer}
                          avoidLabel={card.compare.avoidLabel}
                          preferLabel={card.compare.preferLabel}
                          language={resolveMonacoLanguage(track, card.compare.prefer)}
                        />
                      )}

                      {card.takeaway && (
                        <div className={`${s.note} flex items-start gap-3 p-4 sm:p-5`}>
                          <Lightbulb
                            className="mt-0.5 h-5 w-5 shrink-0"
                            style={{ color: "var(--iso-brand-left)" }}
                            aria-hidden="true"
                          />
                          <div className="space-y-1 text-sm leading-relaxed">
                            <p
                              className={`${s.mono} text-[10.5px] font-bold uppercase tracking-[0.12em]`}
                              style={{ color: "var(--iso-brand-left)" }}
                            >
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
                  className={`${s.card} scroll-mt-20 space-y-5 p-6 sm:p-8`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={s.pillBrand}>Check Final · +10 XP</span>
                    {introDone && (
                      <span
                        className={s.pill}
                        style={{
                          color: "var(--iso-ok-left)",
                          borderColor: "color-mix(in oklab, var(--iso-ok-left) 40%, var(--iso-line))",
                          background: "color-mix(in oklab, var(--iso-ok-left) 12%, var(--iso-paper))",
                        }}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Concluído
                      </span>
                    )}
                  </div>

                  <h2 className="text-lg font-extrabold leading-snug sm:text-xl">
                    <InlineRichText text={lesson.microCheck.question} />
                  </h2>

                  <div className="space-y-2">
                    {lesson.microCheck.options.map((opt, idx) => {
                      const picked = selectedOption === idx;
                      const right = idx === lesson.microCheck.correctIndex;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSelectOption(idx)}
                          className={`${s.opt} ${s.optBlock} ${
                            picked ? (right ? s.optOk : s.optBad) : ""
                          } !flex items-center gap-3 !px-4 !py-3 text-sm cursor-pointer`}
                        >
                          <span
                            className={`${s.mono} inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border ${s.line} bg-[var(--iso-stage)] text-xs font-bold`}
                          >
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
                      className={isCorrect ? s.good : s.bad}
                      role="status"
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <div>
                        <strong>{isCorrect ? "Mandou bem! " : "Quase lá! "}</strong>
                        <InlineRichText text={lesson.microCheck.explanation} />
                      </div>
                    </motion.div>
                  )}

                  <div className={`flex flex-wrap items-center justify-between gap-3 border-t ${s.line} pt-5`}>
                    <Link href={firstExerciseHref} className={s.btnBrand}>
                      <span>Praticar agora: {firstExerciseLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    {nextTopic && (
                      <Link
                        href={`/trilha/${track.slug}/modulo/${nextTopic.id}`}
                        className={s.btn}
                      >
                        <span>Próximo módulo: {nextTopic.title}</span>
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </section>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
