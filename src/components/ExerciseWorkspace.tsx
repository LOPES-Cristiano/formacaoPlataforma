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
  BookOpenCheck,
  Briefcase,
  CheckSquare,
  CheckCircle2,
  ChevronDown,
  Code2,
  Columns2,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  ListChecks,
  Maximize2,
  MessageCircleQuestion,
  Sparkles,
  StickyNote,
  Square,
  Target,
  Users,
} from "lucide-react";
import { Badge, Button, Card, Drawer, Progress, SplitPane } from "lopes-ui";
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
import { IntroInteractiveStage } from "@/components/IntroInteractiveStage";
import { getIntroLesson } from "@/lib/intro-lessons";
import { GitInteractiveStage } from "@/components/GitInteractiveStage";
import { getGitLesson } from "@/lib/git-lessons";
import { HttpApiStage } from "@/components/HttpApiStage";
import { getHttpApiLesson } from "@/lib/http-api-lessons";
import { usePlatform } from "@/context/PlatformContext";

interface ExerciseWorkspaceProps {
  track: TrackMeta;
  detail: ExerciseData;
  allExercises: ExerciseSummary[];
  prevEx: ExerciseSummary | null;
  nextEx: ExerciseSummary | null;
}

type LeftTab = "guia" | "dicas" | "notas" | "solucoes" | "duvidas";
type DesktopLayout = "split" | "reading" | "coding";

export function ExerciseWorkspace({
  track,
  detail,
  allExercises,
  prevEx,
  nextEx,
}: ExerciseWorkspaceProps) {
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

  useEffect(() => {
    setSdViewMode("visual");
  }, [detail.slug, track.slug]);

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

  const useDesktopSplit = isDesktop && desktopLayout === "split";

  const leftTabs = [
    { id: "guia" as const, label: "Instruções", icon: BookOpen, desktopOnly: true },
    { id: "dicas" as const, label: "Cola Rápida", icon: Lightbulb, desktopOnly: false },
    {
      id: "notas" as const,
      label: noteDraft.trim() ? "Notas •" : "Minhas Notas",
      icon: StickyNote,
      desktopOnly: false,
    },
    { id: "solucoes" as const, label: "Comunidade", icon: Users, desktopOnly: false },
    { id: "duvidas" as const, label: "Dúvidas", icon: MessageCircleQuestion, desktopOnly: false },
  ];

  const leftColumnContent = (
    <div
      className={`h-full flex-col lg:flex-row gap-2.5 overflow-hidden min-h-0 ${
        useDesktopSplit ? "flex pr-1" : mobilePanel === "codigo" ? "hidden" : "flex"
      } ${!useDesktopSplit && desktopLayout === "coding" ? "lg:hidden" : "lg:flex"}`}
    >
      {/* Rail lateral vertical no Desktop (estilo IDE minimalista) */}
      <aside
        aria-label="Ferramentas do exercício"
        className="hidden lg:flex w-10 shrink-0 flex-col items-center gap-1.5 rounded-xl border border-border bg-surface-muted/45 py-2"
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
              className={`relative flex h-8 w-8 items-center justify-center rounded-lg transition cursor-pointer ${
                active
                  ? "bg-brand-soft text-brand shadow-2xs"
                  : "text-muted-foreground hover:bg-surface-hover hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </button>
          );
        })}
      </aside>

      {/* Sub-abas horizontais no Mobile (apenas na aba Apoio) */}
      <div
        className={`no-scrollbar items-center gap-1 overflow-x-auto border-b border-border pb-2 shrink-0 lg:hidden ${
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
                className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                  active
                    ? "text-brand-soft-foreground font-semibold"
                    : "text-muted-foreground hover:bg-surface-hover hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="workspace-left-tab-pill"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-brand-soft border border-brand-border"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
      </div>

      {/* Conteúdo rolável da aba ativa */}
      <div className="flex-1 overflow-y-auto pr-0.5 space-y-4 min-h-0">
        {leftTab === "guia" && (
          <div className="space-y-3">
            {/* Banner de Transição & Progresso da Missão ao concluir */}
            {isCompleted && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-3 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-foreground">
                      Exercício concluído!
                    </p>
                    <p className="text-[11px] text-muted-foreground tabular-nums">
                      Missão {String(detail.topic.order).padStart(2, "0")}:{" "}
                      {missionStats.done}/{missionStats.total} concluídos
                    </p>
                  </div>
                </div>

                {missionStats.nextMissionHref ? (
                  <Link href={missionStats.nextMissionHref}>
                    <Button
                      variant="brand"
                      size="sm"
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                    >
                      Slides da Próxima Missão
                    </Button>
                  </Link>
                ) : nextExerciseHref ? (
                  <Link href={nextExerciseHref}>
                    <Button
                      variant="brand"
                      size="sm"
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                    >
                      Próximo exercício
                    </Button>
                  </Link>
                ) : (
                  <Link href={`/trilha/${track.slug}/prova`}>
                    <Button
                      variant="brand"
                      size="sm"
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                    >
                      Prova & Certificado
                    </Button>
                  </Link>
                )}
              </div>
            )}

            {/* Atalho compacto para os Slides Introdutórios da Missão atual */}
            <Link
              href={missionStats.currentMissionSlidesHref}
              className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface-muted/45 px-3 py-2 text-xs hover:border-brand-border hover:bg-brand-soft/35 transition"
            >
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground truncate">
                <GraduationCap className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
                <span className="truncate">
                  Slides da Missão {String(detail.topic.order).padStart(2, "0")}:{" "}
                  {detail.topic.title}
                </span>
              </span>
              <span className="shrink-0 text-[11px] font-semibold text-brand">
                Abrir →
              </span>
            </Link>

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

        {leftTab === "dicas" && (
          <div className="space-y-3">
            {detail.guide && (
              <Card
                variant="default"
                radius="xl"
                className="p-4 space-y-2 border-brand-border/80 bg-brand-soft/30"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs sm:text-sm font-bold text-foreground">
                    {detail.guide.conceptTitle}
                  </h3>
                  <Badge variant="primary" className="px-2 py-0.5 text-[10px]">
                    Deste exercício
                  </Badge>
                </div>
                <div className="text-xs text-muted-foreground">
                  <MarkdownDoc content={detail.guide.howItWorks} />
                </div>
                <MarkdownDoc content={`\`\`\`\n${detail.guide.syntaxExample}\n\`\`\``} />
              </Card>
            )}
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                Lembretes rápidos de sintaxe para{" "}
                <strong className="text-foreground">{track.title}</strong>:
              </p>
              <Link href="/cola" className="text-xs font-semibold text-brand hover:underline">
                Ver Cola Completa →
              </Link>
            </div>
            {trackTips.map((tip) => (
              <Card key={tip.id} variant="default" radius="xl" className="p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs sm:text-sm font-bold text-foreground">{tip.title}</h3>
                  <Badge variant="neutral" className="px-2 py-0.5 text-[10px]">
                    {tip.category}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{tip.summary}</p>
                <MarkdownDoc content={`\`\`\`\n${tip.code}\n\`\`\``} />
              </Card>
            ))}
          </div>
        )}

        {leftTab === "notas" && (
          <Card variant="default" radius="xl" className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-foreground">Bloco de Anotações Pessoais</h2>
                <p className="text-xs text-muted-foreground">
                  Suas anotações ficam salvas automaticamente e podem ser consultadas em Meu Painel.
                </p>
              </div>
              {noteDraft.trim() && (
                <Badge variant="success" className="px-2 py-0.5 text-[10px]">
                  Salvo
                </Badge>
              )}
            </div>
            <textarea
              rows={8}
              value={noteDraft}
              onChange={(e) => handleNoteChange(e.target.value)}
              placeholder="Anote aqui resumos, armadilhas que aprendeu ou ideias sobre este exercício..."
              className="w-full rounded-xl border border-input-border bg-input p-3 text-xs sm:text-sm leading-relaxed text-input-foreground placeholder:text-input-placeholder focus:outline-none focus:ring-2 focus:ring-brand/40"
            />
          </Card>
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
    <main className="flex h-[calc(100dvh-4rem)] flex-col overflow-hidden bg-background">
      {/* Sub-header da IDE */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border bg-surface px-3 sm:px-5 py-2">
        <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <Link
            href={`/trilha/${track.slug}`}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border bg-surface-muted px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{track.title}</span>
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-foreground hover:bg-surface-hover transition cursor-pointer"
            title="Abrir lista de exercícios da trilha"
          >
            <ListChecks className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            <span className="tabular-nums">
              {detail.number}/{allExercises.length}
            </span>
          </button>

          <Badge
            variant="neutral"
            className="hidden md:inline-flex shrink-0 px-2 py-0.5 text-[11px]"
          >
            {detail.topic.title}
          </Badge>

          <h1 className="truncate text-xs sm:text-sm font-semibold text-foreground">
            {detail.title}
          </h1>

          {isCompleted && (
            <Badge
              variant="success"
              className="hidden xl:inline-flex shrink-0 px-2 py-0.5 text-[11px]"
            >
              Concluído
            </Badge>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {/* Favoritar / Salvar para revisão */}
          <button
            type="button"
            onClick={() => toggleBookmark(track.slug, detail.slug, detail.title)}
            aria-label={bookmarked ? "Remover dos favoritos" : "Salvar exercício para revisão"}
            title={bookmarked ? "Salvo nos favoritos" : "Marcar para revisar depois"}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition cursor-pointer ${
              bookmarked
                ? "border-amber-400/60 bg-amber-500/15 text-amber-500"
                : "border-border bg-surface text-muted-foreground hover:text-foreground hover:bg-surface-hover"
            }`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${bookmarked ? "fill-current" : ""}`}
              aria-hidden="true"
            />
          </button>

          {/* Alternador Visual / Código exclusivo para aulas interativas de System Design */}
          {systemDesignLesson && (
            <div className="inline-flex items-center rounded-lg border border-brand-border/70 bg-brand-soft/40 p-0.5">
              <button
                type="button"
                onClick={() => setSdViewMode("visual")}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  sdViewMode === "visual"
                    ? "bg-brand text-brand-foreground shadow-2xs"
                    : "text-foreground/80 hover:text-foreground"
                }`}
              >
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                <span>Simulador Visual</span>
              </button>
              <button
                type="button"
                onClick={() => setSdViewMode("code")}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  sdViewMode === "code"
                    ? "bg-brand text-brand-foreground shadow-2xs"
                    : "text-foreground/80 hover:text-foreground"
                }`}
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
            className="hidden lg:inline-flex items-center rounded-lg border border-border bg-surface-muted p-0.5"
          >
            <button
              type="button"
              onClick={() => setDesktopLayout("reading")}
              title="Expandir instruções"
              aria-label="Modo foco na leitura"
              aria-pressed={desktopLayout === "reading"}
              className={`rounded-md px-2 py-1 text-[11px] font-medium transition cursor-pointer ${
                desktopLayout === "reading"
                  ? "bg-surface text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Guia
            </button>
            <button
              type="button"
              onClick={() => setDesktopLayout("split")}
              title="Instruções e código lado a lado"
              aria-label="Modo visão dividida"
              aria-pressed={desktopLayout === "split"}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition cursor-pointer ${
                desktopLayout === "split"
                  ? "bg-surface text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Columns2 className="h-3 w-3" aria-hidden="true" />
              Dividido
            </button>
            <button
              type="button"
              onClick={() => setDesktopLayout("coding")}
              title="Focar no editor de código"
              aria-label="Modo foco no código"
              aria-pressed={desktopLayout === "coding"}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition cursor-pointer ${
                desktopLayout === "coding"
                  ? "bg-surface text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
              Código
            </button>
          </div>
          )}

          {prevEx && (
            <Link href={`/trilha/${track.slug}/${prevEx.slug}`}>
              <Button
                variant="outline"
                size="sm"
                tooltip="Anterior (Alt + ←)"
                leftIcon={<ArrowLeft className="h-3.5 w-3.5" />}
              >
                <span className="hidden sm:inline">Anterior</span>
              </Button>
            </Link>
          )}
          {nextEx && (
            <Link href={`/trilha/${track.slug}/${nextEx.slug}`}>
              <Button
                variant="brand"
                size="sm"
                tooltip="Próximo (Alt + →)"
                rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              >
                <span className="hidden sm:inline">Próximo</span>
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Main Workspace Area */}
      {introLesson ? (
        <div className="flex-1 min-h-0 overflow-y-auto p-3 sm:p-5">
          <div className="mx-auto w-full max-w-5xl">
            <IntroInteractiveStage
              lesson={introLesson}
              nextExerciseHref={nextExerciseHref}
              nextExerciseTitle={nextEx?.title ?? null}
            />
          </div>
        </div>
      ) : gitLesson ? (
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
          mobilePanel === "codigo" ? "p-1.5 sm:p-4" : "p-3 sm:p-4"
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

      {/* Mobile Bottom IDE Navigation Bar (< lg) */}
      <nav
        aria-label="Alternar área do exercício"
        className="shrink-0 border-t border-border bg-surface/95 backdrop-blur-md pb-safe lg:hidden"
      >
        <div className="grid h-13 grid-cols-3">
          {[
            { id: "guia" as const, label: "Instruções", icon: BookOpen },
            { id: "codigo" as const, label: "Código", icon: Code2 },
            { id: "apoio" as const, label: "Apoio", icon: Lightbulb },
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
                  if (item.id === "apoio" && leftTab === "guia") setLeftTab("dicas");
                }}
                className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "text-brand font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="exercise-mobile-tab-bar"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                    className="absolute top-0 h-0.5 w-10 rounded-full bg-brand"
                  />
                )}
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Exercise Navigation Drawer */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        side="left"
        size="sm"
        title={track.title}
        description={`${completedInTrack} de ${allExercises.length} concluídos`}
      >
        <div className="space-y-4">
          {groupedDrawerTopics.map(({ topic, items }) => {
            const topicCompleted = items.filter(
              ({ ex }) => getExerciseProgress(track.slug, ex.slug)?.situacao === "concluido"
            ).length;

            return (
              <div key={topic.id} className="space-y-1">
                <div className="sticky top-0 z-10 flex items-center justify-between gap-2 rounded-md bg-surface/95 px-2.5 py-1.5 backdrop-blur-xs border-b border-border/60">
                  <span className="truncate text-[11px] font-bold uppercase tracking-wider text-brand">
                    {String(topic.order).padStart(2, "0")}. {topic.title}
                  </span>
                  <span className="shrink-0 text-[10px] font-semibold tabular-nums text-muted-foreground">
                    {topicCompleted}/{items.length}
                  </span>
                </div>

                {items.map(({ ex, index }) => {
                  const active = ex.slug === detail.slug;
                  const prog = getExerciseProgress(track.slug, ex.slug);
                  const done = prog?.situacao === "concluido";
                  const savedMark = isBookmarked(track.slug, ex.slug);
                  return (
                    <Link
                      key={ex.slug}
                      href={`/trilha/${track.slug}/${ex.slug}`}
                      onClick={() => setDrawerOpen(false)}
                      className={`flex items-center justify-between gap-2.5 rounded-lg px-3 py-2 text-xs transition ${
                        active
                          ? "bg-brand-soft text-brand-soft-foreground font-semibold border border-brand-border"
                          : "text-foreground hover:bg-surface-hover border border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {done ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                        ) : (
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface-muted text-[10px] font-bold text-muted-foreground tabular-nums">
                            {index}
                          </span>
                        )}
                        <span className="truncate">{ex.title}</span>
                      </div>
                      {savedMark && (
                        <Bookmark className="h-3.5 w-3.5 shrink-0 text-amber-500 fill-current" />
                      )}
                    </Link>
                  );
                })}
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
