"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Boxes,
  Check,
  CheckCircle2,
  Code2,
  Columns2,
  GraduationCap,
  Lightbulb,
  ListChecks,
  Maximize2,
  MessageCircleQuestion,
  Sparkles,
  StickyNote,
  Users,
} from "lucide-react";
import { Drawer, SplitPane } from "lopes-ui";
import type { ExerciseData, ExerciseSummary, TrackMeta, TrackTopic } from "@/lib/tracks";
import { CHEATSHEETS } from "@/lib/cheatsheets-data";
import { MarkdownDoc } from "@/components/MarkdownDoc";
import { ConceptHelpModal } from "@/components/ConceptHelpModal";
import { ExerciseGuideFlow } from "@/components/ExerciseGuideFlow";
import { CommunitySolutions } from "@/components/CommunitySolutions";
import { ExerciseQnaTab } from "@/components/ExerciseQnaTab";
import { CodePlayground } from "@/components/CodePlayground";
import { SystemDesignInteractiveStage } from "@/components/SystemDesignInteractiveStage";
import { getSystemDesignLesson } from "@/lib/system-design-lessons";
import { getIntroLesson } from "@/lib/intro-lessons";
import { GitInteractiveStage } from "@/components/GitInteractiveStage";
import { getGitLesson } from "@/lib/git-lessons";
import { HttpApiStage } from "@/components/HttpApiStage";
import { getHttpApiLesson } from "@/lib/http-api-lessons";
import { LessonScreen } from "@/components/iso/LessonScreen";
import { TrackBenchDeck } from "@/components/iso/TrackBenchDeck";
import { getTrackBench, type TrackBenchSpec } from "@/components/iso/scenes";
import s from "@/components/iso/IsoHome.module.css";
import { usePlatform } from "@/context/PlatformContext";

export interface ExerciseWorkspaceProps {
  track: TrackMeta;
  detail: ExerciseData;
  allExercises: ExerciseSummary[];
  prevEx: ExerciseSummary | null;
  nextEx: ExerciseSummary | null;
  benchSpec?: TrackBenchSpec;
}

type LeftTab = "guia" | "bancada" | "dicas" | "notas" | "solucoes" | "duvidas";
type DesktopLayout = "split" | "reading" | "coding";

export function ExerciseWorkspace({
  track,
  detail,
  allExercises,
  prevEx,
  nextEx,
  benchSpec: benchSpecProp,
}: ExerciseWorkspaceProps) {
  const benchSpec = benchSpecProp ?? getTrackBench(track.slug);
  const router = useRouter();
  const {
    getExerciseProgress,
    getTrackCompletedCount,
    isBookmarked,
    toggleBookmark,
    getExerciseNote,
    saveExerciseNote,
  } = usePlatform();

  const [mobilePanel, setMobilePanel] = useState<"guia" | "codigo" | "apoio">("guia");
  const [leftTab, setLeftTab] = useState<LeftTab>("guia");
  const [desktopLayout, setDesktopLayout] = useState<DesktopLayout>("split");
  const [isDesktop, setIsDesktop] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [conceptModalOpen, setConceptModalOpen] = useState(false);
  const [activeConceptId, setActiveConceptId] = useState<string | null>(null);

  const systemDesignLesson = useMemo(
    () => (track.slug === "system-design" ? getSystemDesignLesson(detail.slug) : null),
    [detail.slug, track.slug]
  );
  const introLesson = useMemo(
    () => (track.slug === "introducao" ? getIntroLesson(detail.slug) : null),
    [detail.slug, track.slug]
  );
  const gitLesson = useMemo(
    () => (track.slug === "git-github" ? getGitLesson(detail.slug) : null),
    [detail.slug, track.slug]
  );
  const httpApiLesson = useMemo(
    () => (track.slug === "http-apis" ? getHttpApiLesson(detail.slug) : null),
    [detail.slug, track.slug]
  );
  const isCustomInteractiveStage = Boolean(introLesson || gitLesson || httpApiLesson);
  const [sdViewMode, setSdViewMode] = useState<"visual" | "code">("visual");

  const benchStepIndex = useMemo(
    () =>
      benchSpec
        ? Math.max(0, benchSpec.steps.findIndex((st) => st.topicId === detail.topic.id))
        : 0,
    [benchSpec, detail.topic.id]
  );
  const currentBenchStep = benchSpec?.steps[benchStepIndex] ?? benchSpec?.steps[0] ?? null;

  useEffect(() => {
    setSdViewMode("visual");
  }, [detail.slug, track.slug]);

  useEffect(() => {
    if (!benchSpec && leftTab === "bancada") {
      setLeftTab("guia");
    }
  }, [benchSpec, leftTab]);

  function openConceptModal(conceptId: string | null = null) {
    setActiveConceptId(conceptId);
    setConceptModalOpen(true);
  }

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [noteDraft, setNoteDraft] = useState("");

  const exKey = `${track.slug}:${detail.slug}`;
  const checklistStorageKey = `formacao_steps_v1_${exKey}`;

  const completedInTrack = getTrackCompletedCount(track.slug);
  const currentProgress = getExerciseProgress(track.slug, detail.slug);
  const isCompleted = currentProgress?.situacao === "concluido";
  const bookmarked = isBookmarked(track.slug, detail.slug);

  // Hidrata checklist e anotações do exercício atual
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(checklistStorageKey);
      setCheckedSteps(raw ? (JSON.parse(raw) as Record<number, boolean>) : {});
    } catch {
      setCheckedSteps({});
    }
    setNoteDraft(getExerciseNote(track.slug, detail.slug));
  }, [checklistStorageKey, detail.slug, getExerciseNote, track.slug]);

  // Atalhos Alt+SetaEsquerda / Alt+SetaDireita para navegar entre exercícios
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (!e.altKey) return;
      if (e.key === "ArrowLeft" && prevEx) {
        e.preventDefault();
        router.push(`/trilha/${track.slug}/${prevEx.slug}`);
      } else if (e.key === "ArrowRight" && nextEx) {
        e.preventDefault();
        router.push(`/trilha/${track.slug}/${nextEx.slug}`);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [nextEx, prevEx, router, track.slug]);

  function toggleStep(idx: number) {
    setCheckedSteps((prev) => {
      const next = { ...prev, [idx]: !prev[idx] };
      try {
        window.localStorage.setItem(checklistStorageKey, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  function handleNoteChange(val: string) {
    setNoteDraft(val);
    saveExerciseNote(track.slug, detail.slug, detail.title, val);
  }

  const trackTips = useMemo(
    () => CHEATSHEETS.filter((c) => c.track === track.slug),
    [track.slug]
  );

  const stepsDoneCount = useMemo(
    () => detail.steps.filter((_, i) => checkedSteps[i]).length,
    [checkedSteps, detail.steps]
  );

  const groupedDrawerTopics = useMemo(() => {
    const groups = new Map<
      string,
      { topic: TrackTopic; items: { ex: ExerciseSummary; index: number }[] }
    >();
    allExercises.forEach((ex, idx) => {
      const existing = groups.get(ex.topic.id);
      if (existing) {
        existing.items.push({ ex, index: idx + 1 });
      } else {
        groups.set(ex.topic.id, {
          topic: ex.topic,
          items: [{ ex, index: idx + 1 }],
        });
      }
    });
    return Array.from(groups.values()).sort((a, b) => a.topic.order - b.topic.order);
  }, [allExercises]);

  const nextExerciseHref = nextEx ? `/trilha/${track.slug}/${nextEx.slug}` : null;

  const missionStats = useMemo(() => {
    const inMission = allExercises.filter((e) => e.topic.id === detail.topic.id);
    const done = inMission.filter(
      (e) => getExerciseProgress(track.slug, e.slug)?.situacao === "concluido"
    ).length;
    const isLastInMission = Boolean(nextEx && nextEx.topic.id !== detail.topic.id);
    return {
      total: inMission.length,
      done,
      isLastInMission,
      nextMissionHref:
        isLastInMission && nextEx
          ? `/trilha/${track.slug}/modulo/${nextEx.topic.id}`
          : null,
      currentMissionSlidesHref: `/trilha/${track.slug}/modulo/${detail.topic.id}`,
    };
  }, [allExercises, detail.topic.id, getExerciseProgress, nextEx, track.slug]);

  /* Trilha de Introdução: usa o LessonScreen isométrico completo sem sub-barra duplicada */
  if (introLesson) {
    return <LessonScreen lesson={introLesson} />;
  }

  const useDesktopSplit = isDesktop && desktopLayout === "split";
  const showCodeWorkspace =
    !gitLesson && !httpApiLesson && !(systemDesignLesson && sdViewMode === "visual");

  const leftTabs: Array<{
    id: LeftTab;
    label: string;
    icon: typeof BookOpen;
    desktopOnly: boolean;
  }> = [
    { id: "guia", label: "Instruções", icon: BookOpen, desktopOnly: true },
    ...(benchSpec
      ? [{ id: "bancada" as const, label: "Bancada 3D", icon: Boxes, desktopOnly: false }]
      : []),
    { id: "dicas", label: "Cola Rápida", icon: Lightbulb, desktopOnly: false },
    {
      id: "notas",
      label: noteDraft.trim() ? "Notas •" : "Minhas Notas",
      icon: StickyNote,
      desktopOnly: false,
    },
    { id: "solucoes", label: "Comunidade", icon: Users, desktopOnly: false },
    { id: "duvidas", label: "Dúvidas", icon: MessageCircleQuestion, desktopOnly: false },
  ];

  const leftColumnContent = (
    <div
      className={`h-full flex-col lg:flex-row gap-2.5 overflow-hidden min-h-0 ${
        useDesktopSplit ? "flex pr-1" : mobilePanel === "codigo" ? "hidden" : "flex"
      } ${!useDesktopSplit && desktopLayout === "coding" ? "lg:hidden" : "lg:flex"}`}
    >
      {/* Rail lateral vertical no Desktop (estilo bancada isométrica) */}
      <aside
        aria-label="Ferramentas do exercício"
        className={`${s.card} hidden lg:flex w-11 shrink-0 flex-col items-center gap-1.5 py-2`}
      >
        {leftTabs.map((tab) => {
          const Icon = tab.icon;
          const active = leftTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              title={tab.label}
              aria-label={tab.label}
              aria-pressed={active}
              onClick={() => setLeftTab(tab.id)}
              className={`relative flex h-8 w-8 items-center justify-center rounded-[9px] transition cursor-pointer ${
                active ? s.navItemOn : `${s.muted} hover:text-[var(--iso-text)]`
              }`}
              style={
                active
                  ? { color: "var(--iso-brand-left)" }
                  : undefined
              }
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {tab.id === "bancada" && !active && (
                <span
                  className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full"
                  style={{ background: "var(--iso-brand-left)" }}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </aside>

      {/* Sub-abas horizontais no Mobile (aba Apoio) */}
      <div
        className={`no-scrollbar items-center gap-1.5 overflow-x-auto border-b ${s.line} pb-2 shrink-0 lg:hidden ${
          mobilePanel === "guia" ? "hidden" : "flex"
        }`}
      >
        {leftTabs
          .filter((tab) => !tab.desktopOnly)
          .map((tab) => {
            const Icon = tab.icon;
            const active = leftTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-selected={active}
                onClick={() => setLeftTab(tab.id)}
                className={`${s.opt} ${
                  active ? s.optOn : ""
                } inline-flex shrink-0 items-center gap-1.5 !py-1.5 !px-3 !text-xs cursor-pointer`}
              >
                <Icon
                  className="h-3.5 w-3.5"
                  style={active ? { color: "var(--iso-brand-left)" } : undefined}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
              </button>
            );
          })}
      </div>

      {/* Conteúdo rolável da aba ativa */}
      <div className="flex-1 overflow-y-auto pr-0.5 space-y-3.5 min-h-0">
        {leftTab === "guia" && (
          <div className="space-y-3">
            {/* Banner de Transição & Progresso da Missão ao concluir */}
            {isCompleted && (
              <div
                className={`${s.card} px-3.5 py-3 flex flex-wrap items-center justify-between gap-2.5`}
                style={{
                  borderColor: "color-mix(in oklab, var(--iso-ok-left) 40%, var(--iso-line))",
                  background: "color-mix(in oklab, var(--iso-ok-left) 10%, var(--iso-paper))",
                }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--iso-ok-left)" }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold">Exercício concluído!</p>
                    <p className={`${s.mono} ${s.muted} text-[11px] tabular-nums`}>
                      Missão {String(detail.topic.order).padStart(2, "0")}:{" "}
                      {missionStats.done}/{missionStats.total} concluídos
                    </p>
                  </div>
                </div>

                {missionStats.nextMissionHref ? (
                  <Link
                    href={missionStats.nextMissionHref}
                    className={`${s.btnBrand} !px-3 !py-1.5 !text-xs`}
                  >
                    <span>Aula da Próxima Missão</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ) : nextExerciseHref ? (
                  <Link
                    href={nextExerciseHref}
                    className={`${s.btnBrand} !px-3 !py-1.5 !text-xs`}
                  >
                    <span>Próximo exercício</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ) : (
                  <Link
                    href={`/trilha/${track.slug}/prova`}
                    className={`${s.btnBrand} !px-3 !py-1.5 !text-xs`}
                  >
                    <span>Prova & Certificado</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            )}

            {/* Atalho compacto para a Aula da Missão atual */}
            <Link
              href={missionStats.currentMissionSlidesHref}
              className={`${s.card} flex items-center justify-between gap-2.5 px-3.5 py-2.5 text-xs transition hover:border-[color-mix(in_oklab,var(--brand)_42%,var(--iso-line))]`}
            >
              <span className="inline-flex min-w-0 items-center gap-2 font-semibold truncate">
                <GraduationCap
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: "var(--iso-brand-left)" }}
                  aria-hidden="true"
                />
                <span className="truncate">
                  Aula da Missão {String(detail.topic.order).padStart(2, "0")}:{" "}
                  {detail.topic.title}
                </span>
              </span>
              <span
                className={`${s.mono} shrink-0 text-[11px] font-bold`}
                style={{ color: "var(--iso-brand-left)" }}
              >
                Abrir →
              </span>
            </Link>

            {/* Card contextual para abrir a Bancada 3D no módulo atual */}
            {benchSpec && currentBenchStep && (
              <button
                type="button"
                onClick={() => {
                  setLeftTab("bancada");
                  if (!isDesktop) setMobilePanel("apoio");
                }}
                className={`${s.stage} group flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition hover:border-[color-mix(in_oklab,var(--brand)_45%,var(--iso-line))] cursor-pointer`}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className={s.pillBrand}>
                      <Boxes className="h-3 w-3" aria-hidden="true" />
                      <span>Bancada 3D</span>
                    </span>
                    <span className={`${s.mono} ${s.muted} truncate text-[10px] font-bold uppercase tracking-[0.08em]`}>
                      Módulo {String(benchStepIndex + 1).padStart(2, "0")} · {currentBenchStep.tag}
                    </span>
                  </div>
                  <p className="truncate text-xs font-bold">
                    Ver conceito na Bancada 3D: {currentBenchStep.title}
                  </p>
                </div>
                <span
                  className={`${s.mono} shrink-0 text-[11px] font-bold transition-transform group-hover:translate-x-0.5`}
                  style={{ color: "var(--iso-brand-left)" }}
                >
                  Animar →
                </span>
              </button>
            )}

            <ExerciseGuideFlow
              track={track}
              detail={detail}
              totalExercises={allExercises.length}
              exKey={exKey}
              checkedSteps={checkedSteps}
              stepsDoneCount={stepsDoneCount}
              toggleStep={toggleStep}
              openConceptModal={openConceptModal}
              nextExerciseHref={nextExerciseHref}
              isInProgressOrDone={
                currentProgress?.situacao === "em_andamento" ||
                currentProgress?.situacao === "concluido"
              }
              onGoToCode={() => setMobilePanel("codigo")}
            />
          </div>
        )}

        {leftTab === "bancada" && benchSpec && (
          <div className="space-y-3">
            <TrackBenchDeck
              key={`${track.slug}:${detail.topic.id}`}
              spec={benchSpec}
              initialStep={benchStepIndex}
              trackSlug={track.slug}
              compact
            />
            <div className={`${s.card} flex flex-wrap items-center justify-between gap-2.5 px-3.5 py-3`}>
              <div className="min-w-0">
                <p className={`${s.mono} ${s.muted} text-[10px] font-bold uppercase tracking-[0.1em]`}>
                  Missão {String(detail.topic.order).padStart(2, "0")} · Teoria & Exemplos
                </p>
                <p className="truncate text-xs font-bold">{detail.topic.title}</p>
              </div>
              <Link
                href={missionStats.currentMissionSlidesHref}
                className={`${s.btnBrand} !px-3 !py-1.5 !text-xs shrink-0`}
              >
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Abrir aula completa</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        {leftTab === "dicas" && (
          <div className="space-y-3">
            {detail.guide && (
              <div className={`${s.card} p-4 space-y-2.5`}>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs sm:text-sm font-extrabold tracking-tight">
                    {detail.guide.conceptTitle}
                  </h3>
                  <span className={s.pillBrand}>Deste exercício</span>
                </div>
                <div className={`${s.muted} text-xs leading-relaxed`}>
                  <MarkdownDoc content={detail.guide.howItWorks} />
                </div>
                {detail.guide.syntaxExample && (
                  <pre className={`${s.mono} ${s.code} !max-h-[220px]`}>
                    {detail.guide.syntaxExample}
                  </pre>
                )}
              </div>
            )}

            <div className="flex items-center justify-between gap-2 px-0.5">
              <p className={`${s.muted} text-xs`}>
                Lembretes rápidos de sintaxe para{" "}
                <strong style={{ color: "var(--iso-text)" }}>{track.title}</strong>:
              </p>
              <Link
                href="/cola"
                className={`${s.mono} shrink-0 text-[11px] font-bold hover:underline`}
                style={{ color: "var(--iso-brand-left)" }}
              >
                Cola completa →
              </Link>
            </div>

            {trackTips.map((tip) => (
              <div key={tip.id} className={`${s.card} p-4 space-y-2.5`}>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs sm:text-sm font-extrabold tracking-tight">
                    {tip.title}
                  </h3>
                  <span className={s.pill}>{tip.category}</span>
                </div>
                <p className={`${s.muted} text-xs leading-relaxed`}>{tip.summary}</p>
                <pre className={`${s.mono} ${s.code} !max-h-[220px]`}>{tip.code}</pre>
              </div>
            ))}
          </div>
        )}

        {leftTab === "notas" && (
          <div className={`${s.card} p-4 space-y-3`}>
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-0.5">
                <h2 className="text-sm font-extrabold tracking-tight">
                  Bloco de Anotações Pessoais
                </h2>
                <p className={`${s.muted} text-xs leading-relaxed`}>
                  Suas anotações ficam salvas automaticamente e podem ser consultadas em Meu Painel.
                </p>
              </div>
              {noteDraft.trim() && (
                <span
                  className={s.pill}
                  style={{
                    color: "var(--iso-ok-left)",
                    borderColor: "color-mix(in oklab, var(--iso-ok-left) 38%, transparent)",
                    background: "color-mix(in oklab, var(--iso-ok-left) 10%, var(--iso-paper))",
                  }}
                >
                  Salvo
                </span>
              )}
            </div>
            <textarea
              rows={9}
              value={noteDraft}
              onChange={(e) => handleNoteChange(e.target.value)}
              placeholder="Anote aqui resumos, armadilhas que aprendeu ou ideias sobre este exercício..."
              className={`w-full rounded-[10px] border ${s.line} p-3 text-xs sm:text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-brand/40`}
              style={{
                background: "var(--iso-stage)",
                color: "var(--iso-text)",
              }}
            />
          </div>
        )}

        {leftTab === "solucoes" && (
          <CommunitySolutions
            key={`${track.slug}:${detail.slug}:open`}
            trilhaSlug={track.slug}
            exercicioSlug={detail.slug}
            defaultOpen
          />
        )}

        {leftTab === "duvidas" && (
          <ExerciseQnaTab
            key={`${track.slug}:${detail.slug}:qna`}
            trilhaSlug={track.slug}
            exercicioSlug={detail.slug}
            exercicioTitulo={detail.title}
          />
        )}
      </div>
    </div>
  );

  const rightColumnContent = (
    <div
      className={`h-full min-h-0 flex-col ${
        useDesktopSplit ? "flex pl-1" : mobilePanel === "codigo" ? "flex" : "hidden"
      } ${!useDesktopSplit && desktopLayout === "reading" ? "lg:hidden" : "lg:flex"}`}
    >
      <CodePlayground
        key={`${track.slug}:${detail.slug}`}
        language={
          (detail.language ?? track.language) === "interactive"
            ? "javascript"
            : ((detail.language ?? track.language) as "java" | "javascript" | "html" | "bash" | "sql")
        }
        starterCode={detail.starterCode}
        starterCss={detail.starterCss}
        starterJs={detail.starterJs}
        fixtures={detail.fixtures}
        expectedOutput={detail.expectedOutput}
        nextExerciseHref={nextExerciseHref}
        trilhaSlug={track.slug}
        exercicioSlug={detail.slug}
        exercicioTitulo={detail.title}
      />
    </div>
  );

  return (
    <main
      className={`${s.root} flex h-[calc(100dvh-3.5rem)] flex-col overflow-hidden`}
      style={{ minHeight: 0 }}
    >
      {/* Sub-barra superior da IDE Isométrica */}
      <div
        className={`flex shrink-0 items-center justify-between gap-2 border-b ${s.line} px-3 sm:px-4 py-2`}
        style={{ background: "color-mix(in oklab, var(--iso-paper) 88%, var(--iso-page))" }}
      >
        <div className="flex min-w-0 items-center gap-2">
          <Link
            href={`/trilha/${track.slug}`}
            className={`${s.btn} !px-2.5 !py-1 !text-xs shrink-0`}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{track.title}</span>
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className={`${s.btn} ${s.mono} !px-2.5 !py-1 !text-xs shrink-0 tabular-nums cursor-pointer`}
            title="Abrir lista de exercícios da trilha"
          >
            <ListChecks
              className="h-3.5 w-3.5"
              style={{ color: "var(--iso-brand-left)" }}
              aria-hidden="true"
            />
            <span>
              {detail.number}/{allExercises.length}
            </span>
          </button>

          <span className={`${s.pill} hidden md:inline-flex shrink-0 max-w-[200px] truncate`}>
            {detail.topic.title}
          </span>

          <h1 className="truncate text-xs sm:text-sm font-bold tracking-tight">
            {detail.title}
          </h1>

          {isCompleted && (
            <span
              className={`${s.pill} hidden xl:inline-flex shrink-0`}
              style={{
                color: "var(--iso-ok-left)",
                borderColor: "color-mix(in oklab, var(--iso-ok-left) 38%, transparent)",
                background: "color-mix(in oklab, var(--iso-ok-left) 10%, var(--iso-paper))",
              }}
            >
              <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
              <span>Concluído</span>
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {/* Favoritar / Salvar para revisão */}
          <button
            type="button"
            onClick={() => toggleBookmark(track.slug, detail.slug, detail.title)}
            aria-label={bookmarked ? "Remover dos favoritos" : "Salvar exercício para revisão"}
            title={bookmarked ? "Salvo nos favoritos" : "Marcar para revisar depois"}
            className={`${s.iconBtn} !h-8 !w-8 cursor-pointer`}
            style={
              bookmarked
                ? {
                    borderColor: "color-mix(in oklab, var(--iso-warn-left) 55%, transparent)",
                    background: "color-mix(in oklab, var(--iso-warn-left) 14%, var(--iso-paper))",
                    color: "var(--iso-warn-left)",
                  }
                : undefined
            }
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${bookmarked ? "fill-current" : ""}`}
              aria-hidden="true"
            />
          </button>

          {/* Alternador Visual / Código exclusivo para aulas interativas de System Design */}
          {systemDesignLesson && (
            <div
              className={`inline-flex items-center rounded-[10px] border ${s.line} p-0.5`}
              style={{ background: "var(--iso-stage)" }}
            >
              <button
                type="button"
                onClick={() => setSdViewMode("visual")}
                className={`${s.mono} inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[10.5px] font-bold transition cursor-pointer ${
                  sdViewMode === "visual" ? "shadow-2xs" : s.muted
                }`}
                style={
                  sdViewMode === "visual"
                    ? { background: "var(--brand)", color: "var(--brand-foreground, #fff)" }
                    : undefined
                }
              >
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                <span>Simulador Visual</span>
              </button>
              <button
                type="button"
                onClick={() => setSdViewMode("code")}
                className={`${s.mono} inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[10.5px] font-bold transition cursor-pointer ${
                  sdViewMode === "code" ? "shadow-2xs" : s.muted
                }`}
                style={
                  sdViewMode === "code"
                    ? { background: "var(--brand)", color: "var(--brand-foreground, #fff)" }
                    : undefined
                }
              >
                <Code2 className="h-3 w-3" aria-hidden="true" />
                <span>Laboratório</span>
              </button>
            </div>
          )}

          {/* Modo de Layout no Desktop */}
          {!isCustomInteractiveStage && (!systemDesignLesson || sdViewMode === "code") && (
            <div
              role="group"
              aria-label="Layout da tela"
              className={`hidden lg:inline-flex items-center rounded-[10px] border ${s.line} p-0.5`}
              style={{ background: "var(--iso-stage)" }}
            >
              <button
                type="button"
                onClick={() => setDesktopLayout("reading")}
                title="Expandir instruções"
                aria-label="Modo foco na leitura"
                aria-pressed={desktopLayout === "reading"}
                className={`rounded-md px-2 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  desktopLayout === "reading" ? "shadow-2xs" : s.muted
                }`}
                style={
                  desktopLayout === "reading"
                    ? { background: "var(--iso-paper)", color: "var(--iso-text)" }
                    : undefined
                }
              >
                Guia
              </button>
              <button
                type="button"
                onClick={() => setDesktopLayout("split")}
                title="Instruções e código lado a lado"
                aria-label="Modo visão dividida"
                aria-pressed={desktopLayout === "split"}
                className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  desktopLayout === "split" ? "shadow-2xs" : s.muted
                }`}
                style={
                  desktopLayout === "split"
                    ? { background: "var(--iso-paper)", color: "var(--iso-text)" }
                    : undefined
                }
              >
                <Columns2 className="h-3 w-3" aria-hidden="true" />
                <span>Dividido</span>
              </button>
              <button
                type="button"
                onClick={() => setDesktopLayout("coding")}
                title="Focar no editor de código"
                aria-label="Modo foco no código"
                aria-pressed={desktopLayout === "coding"}
                className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  desktopLayout === "coding" ? "shadow-2xs" : s.muted
                }`}
                style={
                  desktopLayout === "coding"
                    ? { background: "var(--iso-paper)", color: "var(--iso-text)" }
                    : undefined
                }
              >
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                <span>Código</span>
              </button>
            </div>
          )}

          {prevEx && (
            <Link
              href={`/trilha/${track.slug}/${prevEx.slug}`}
              title="Exercício anterior (Alt + ←)"
              className={`${s.btn} !px-2.5 !py-1 !text-xs`}
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Anterior</span>
            </Link>
          )}
          {nextEx && (
            <Link
              href={`/trilha/${track.slug}/${nextEx.slug}`}
              title="Próximo exercício (Alt + →)"
              className={`${s.btnBrand} !px-3 !py-1 !text-xs`}
            >
              <span className="hidden sm:inline">Próximo</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      {/* Área Principal do Workspace */}
      {gitLesson ? (
        <div className="flex-1 min-h-0 overflow-y-auto p-3 sm:p-5">
          <div className="mx-auto w-full max-w-7xl">
            <GitInteractiveStage
              lesson={gitLesson}
              nextExerciseHref={nextExerciseHref}
              nextExerciseTitle={nextEx?.title ?? null}
            />
          </div>
        </div>
      ) : httpApiLesson ? (
        <div className="flex-1 min-h-0 overflow-y-auto p-3 sm:p-5">
          <div className="mx-auto w-full max-w-6xl">
            <HttpApiStage
              lesson={httpApiLesson}
              nextExerciseHref={nextExerciseHref}
              nextExerciseTitle={nextEx?.title ?? null}
            />
          </div>
        </div>
      ) : systemDesignLesson && sdViewMode === "visual" ? (
        <div className="flex-1 min-h-0 overflow-y-auto p-3 sm:p-5">
          <div className="mx-auto w-full max-w-7xl">
            <SystemDesignInteractiveStage
              lesson={systemDesignLesson}
              nextExerciseHref={nextExerciseHref}
              nextExerciseTitle={nextEx?.title ?? null}
              onSwitchToCode={() => setSdViewMode("code")}
            />
          </div>
        </div>
      ) : (
        <div
          className={`flex flex-1 min-h-0 flex-col overflow-hidden ${
            mobilePanel === "codigo" ? "p-1.5 sm:p-3.5" : "p-3 sm:p-3.5"
          }`}
        >
          {useDesktopSplit ? (
            <SplitPane
              direction="horizontal"
              defaultSplit={44}
              minFirst={20}
              maxFirst={75}
              withHandle
              collapsible
              showCollapseButtons
              storageKey="formacao_workspace_split_v1"
              className="flex-1 min-h-0"
              first={leftColumnContent}
              second={rightColumnContent}
            />
          ) : (
            <div className="grid flex-1 min-h-0 grid-cols-1 overflow-hidden">
              {leftColumnContent}
              {rightColumnContent}
            </div>
          )}
        </div>
      )}

      {/* Barra Inferior Mobile da IDE (< lg) */}
      {showCodeWorkspace && (
        <nav
          aria-label="Alternar área do exercício"
          className={`shrink-0 border-t ${s.line} backdrop-blur-md pb-safe lg:hidden`}
          style={{ background: "color-mix(in oklab, var(--iso-paper) 92%, transparent)" }}
        >
          <div className="grid h-13 grid-cols-3">
            {[
              { id: "guia" as const, label: "Instruções", icon: BookOpen },
              { id: "codigo" as const, label: "Código", icon: Code2 },
              { id: "apoio" as const, label: benchSpec ? "Bancada & Apoio" : "Apoio", icon: benchSpec ? Boxes : Lightbulb },
            ].map((item) => {
              const active = mobilePanel === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => {
                    setMobilePanel(item.id);
                    if (item.id === "guia") setLeftTab("guia");
                    if (item.id === "apoio" && leftTab === "guia") {
                      setLeftTab(benchSpec ? "bancada" : "dicas");
                    }
                  }}
                  className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                    active ? "" : s.muted
                  }`}
                  style={active ? { color: "var(--iso-brand-left)" } : undefined}
                >
                  {active && (
                    <motion.span
                      layoutId="exercise-mobile-tab-bar"
                      transition={{ type: "spring", stiffness: 450, damping: 32 }}
                      className="absolute top-0 h-0.5 w-10 rounded-full"
                      style={{ background: "var(--iso-brand-left)" }}
                    />
                  )}
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Drawer de Navegação dos Exercícios da Trilha */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        side="left"
        size="sm"
        title={track.title}
        description={`${completedInTrack} de ${allExercises.length} concluídos`}
      >
        <div
          className={`${s.root} space-y-4`}
          style={{ minHeight: "auto", background: "transparent" }}
        >
          {groupedDrawerTopics.map(({ topic, items }) => {
            const topicCompleted = items.filter(
              ({ ex }) => getExerciseProgress(track.slug, ex.slug)?.situacao === "concluido"
            ).length;

            return (
              <div key={topic.id} className="space-y-1">
                <div
                  className={`sticky top-0 z-10 flex items-center justify-between gap-2 border-b ${s.line} px-2 py-1.5 backdrop-blur-xs`}
                  style={{ background: "color-mix(in oklab, var(--iso-paper) 92%, transparent)" }}
                >
                  <span className={`${s.mono} truncate text-[10.5px] font-bold uppercase tracking-[0.1em]`} style={{ color: "var(--iso-brand-left)" }}>
                    {String(topic.order).padStart(2, "0")}. {topic.title}
                  </span>
                  <span className={`${s.mono} ${s.muted} shrink-0 text-[10.5px] font-bold tabular-nums`}>
                    {topicCompleted}/{items.length}
                  </span>
                </div>

                <ul className="space-y-0.5">
                  {items.map(({ ex, index }) => {
                    const active = ex.slug === detail.slug;
                    const prog = getExerciseProgress(track.slug, ex.slug);
                    const done = prog?.situacao === "concluido";
                    const savedMark = isBookmarked(track.slug, ex.slug);
                    return (
                      <li key={ex.slug}>
                        <Link
                          href={`/trilha/${track.slug}/${ex.slug}`}
                          onClick={() => setDrawerOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={`${s.navItem} ${active ? s.navItemOn : ""}`}
                        >
                          <span
                            className={`${s.navDot} ${done ? s.navDotDone : ""}`}
                            aria-hidden="true"
                          >
                            {done ? <Check className="h-2.5 w-2.5 stroke-[3]" /> : null}
                          </span>
                          <span className={`${s.mono} ${s.muted} shrink-0 text-[10.5px] tabular-nums`}>
                            {String(index).padStart(2, "0")}
                          </span>
                          <span className="min-w-0 flex-1 truncate">{ex.title}</span>
                          {savedMark && (
                            <Bookmark
                              className="h-3.5 w-3.5 shrink-0 fill-current"
                              style={{ color: "var(--iso-warn-left)" }}
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </Drawer>

      {/* Modal de Conceitos, Significado, Para que serve e Sintaxe */}
      <ConceptHelpModal
        open={conceptModalOpen}
        onClose={() => setConceptModalOpen(false)}
        concepts={detail.concepts}
        initialConceptId={activeConceptId}
        guide={detail.guide}
        readmeConcept={detail.sections.concept}
        exerciseTitle={detail.title}
      />
    </main>
  );
}
