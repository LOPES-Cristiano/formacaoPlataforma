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
import { ExerciseHelpCard } from "@/components/ExerciseHelpCard";
import { ConceptHelpModal } from "@/components/ConceptHelpModal";
import { QuizCard } from "@/components/QuizCard";
import { CommunitySolutions } from "@/components/CommunitySolutions";
import { CodePlayground } from "@/components/CodePlayground";
import { usePlatform } from "@/context/PlatformContext";

interface ExerciseWorkspaceProps {
  track: TrackMeta;
  detail: ExerciseData;
  allExercises: ExerciseSummary[];
  prevEx: ExerciseSummary | null;
  nextEx: ExerciseSummary | null;
}

type LeftTab = "guia" | "dicas" | "notas" | "solucoes";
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

  const useDesktopSplit = isDesktop && desktopLayout === "split";

  const leftColumnContent = (
    <div
      className={`h-full flex-col gap-3 overflow-hidden min-h-0 ${
        useDesktopSplit ? "flex pr-1" : mobilePanel === "codigo" ? "hidden" : "flex"
      } ${!useDesktopSplit && desktopLayout === "coding" ? "lg:hidden" : "lg:flex"}`}
    >
      {/* Sub-abas do painel esquerdo (no mobile só aparece na aba Apoio; no desktop sempre visível) */}
      <div
        className={`no-scrollbar items-center gap-1 overflow-x-auto border-b border-border pb-2 shrink-0 ${
          mobilePanel === "guia" ? "hidden lg:flex" : "flex"
        }`}
      >
        {[
          { id: "guia" as const, label: "Instruções", icon: BookOpen, desktopOnly: true },
          { id: "dicas" as const, label: "Cola Rápida", icon: Lightbulb, desktopOnly: false },
          {
            id: "notas" as const,
            label: noteDraft.trim() ? "Notas •" : "Minhas Notas",
            icon: StickyNote,
            desktopOnly: false,
          },
          { id: "solucoes" as const, label: "Comunidade", icon: Users, desktopOnly: false },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = leftTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-selected={active}
              onClick={() => setLeftTab(tab.id)}
              className={`relative shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                tab.desktopOnly ? "hidden lg:inline-flex" : "inline-flex"
              } ${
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
      <div className="flex-1 overflow-y-auto pr-1 space-y-4 min-h-0">
        {leftTab === "guia" && (
          <>
            {/* ETAPA 1: Aprenda antes de codar (O que você vai usar para resolver este exercício) */}
            <section
              aria-label="Aprenda antes de codar"
              className="rounded-xl border border-brand-border/80 bg-brand-soft/35 p-4 space-y-3.5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand text-brand-foreground shadow-xs">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand">
                      1. Aprenda antes de codar
                    </p>
                    <h2 className="text-xs sm:text-sm font-bold text-foreground">
                      {detail.guide?.conceptTitle ?? "Conceitos usados neste exercício"}
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openConceptModal(detail.concepts[0]?.id ?? "mini-aula")}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-brand-border bg-surface px-2.5 py-1.5 text-[11px] font-semibold text-brand hover:bg-brand-soft transition cursor-pointer"
                >
                  <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ver guia & sintaxe</span>
                </button>
              </div>

              {/* Chips clicáveis dos conceitos usados — abre o modal de O que significa / Para que serve / Como fazer / Sintaxe */}
              {detail.concepts.length > 0 && (
                <div className="space-y-1.5">
                  <p className="text-[11px] font-medium text-muted-foreground">
                    Clique em qualquer item abaixo para ver <strong className="text-foreground">o que significa</strong>,{" "}
                    <strong className="text-foreground">para que serve</strong> e{" "}
                    <strong className="text-foreground">como escrever a sintaxe</strong>:
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {detail.concepts.map((concept) => (
                      <button
                        key={concept.id}
                        type="button"
                        onClick={() => openConceptModal(concept.id)}
                        className="group flex flex-col items-start gap-1 rounded-xl border border-border bg-surface/95 p-2.5 text-left hover:border-brand-border hover:bg-surface transition cursor-pointer"
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-foreground group-hover:text-brand transition">
                            {concept.term}
                          </span>
                          <span className="shrink-0 rounded-md bg-brand-soft px-1.5 py-0.5 text-[10px] font-semibold text-brand">
                            Ver
                          </span>
                        </div>
                        <span className="line-clamp-2 text-[11px] leading-snug text-muted-foreground">
                          {concept.shortMeaning}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Mini-aula rápida + Exemplo de Sintaxe (para todas as trilhas) */}
              {(detail.guide || detail.sections.concept) && (
                <details
                  open
                  className="topic-accordion rounded-xl border border-border bg-surface/90 overflow-hidden"
                >
                  <summary className="flex items-center gap-2 px-3.5 py-2.5 text-xs font-semibold text-foreground cursor-pointer select-none hover:bg-surface-hover/50 transition">
                    <ChevronDown
                      className="topic-chevron h-3.5 w-3.5 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <BookOpenCheck className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
                    <span>Como funciona & exemplo de sintaxe</span>
                  </summary>

                  <div className="border-t border-border/70 px-3.5 py-3 space-y-2.5 bg-card/70">
                    {detail.guide ? (
                      <>
                        <div className="text-xs leading-relaxed text-foreground/90">
                          <MarkdownDoc content={detail.guide.howItWorks} />
                        </div>
                        <div>
                          <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                            Exemplo de sintaxe (outro cenário)
                          </p>
                          <MarkdownDoc content={`\`\`\`\n${detail.guide.syntaxExample}\n\`\`\``} />
                        </div>
                      </>
                    ) : (
                      <div className="text-xs leading-relaxed text-foreground/90">
                        <MarkdownDoc content={detail.sections.concept} />
                      </div>
                    )}
                  </div>
                </details>
              )}
            </section>

            {/* ETAPA 2: Descrição do Exercício (padronizada: Objetivo → O que fazer + Checklist → Resultado esperado) */}
            <section
              aria-label="Descrição do exercício"
              className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-[var(--shadow-card)] space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-border/70 pb-3">
                <div className="space-y-0.5">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand">
                    <Target className="h-3.5 w-3.5" aria-hidden="true" />
                    2. Descrição do Exercício
                  </p>
                  <h2 className="text-sm sm:text-base font-bold tracking-tight text-foreground">
                    {detail.title}
                  </h2>
                </div>
                <span className="rounded-md border border-border bg-surface-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
                  Módulo {String(detail.topic.order).padStart(2, "0")} · {detail.topic.title}
                </span>
              </div>

              {detail.sections.objective || detail.sections.instructions || detail.sections.expected ? (
                <div className="space-y-4">
                  {/* Objetivo */}
                  {detail.sections.objective && (
                    <div className="space-y-1.5">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Objetivo
                      </h3>
                      <MarkdownDoc content={detail.sections.objective} />
                    </div>
                  )}

                  {/* O que fazer (integrado com Checklist interativo — sem duplicar passos!) */}
                  {(detail.steps.length > 0 || detail.sections.instructions) && (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          O que fazer (Passo a passo)
                        </h3>
                        {detail.steps.length > 0 && (
                          <span className="text-xs font-medium tabular-nums text-muted-foreground">
                            {stepsDoneCount}/{detail.steps.length} concluídos
                          </span>
                        )}
                      </div>

                      {detail.steps.length > 0 ? (
                        <>
                          <Progress
                            value={Math.round((stepsDoneCount / detail.steps.length) * 100)}
                            size="sm"
                            tone={stepsDoneCount === detail.steps.length ? "success" : "primary"}
                          />
                          <div className="space-y-1.5 pt-0.5">
                            {detail.steps.map((step, idx) => {
                              const checked = Boolean(checkedSteps[idx]);
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => toggleStep(idx)}
                                  className={`flex w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-xs transition cursor-pointer ${
                                    checked
                                      ? "border-success-border/60 bg-success-soft/30 text-muted-foreground line-through"
                                      : "border-border bg-surface hover:bg-surface-hover text-foreground"
                                  }`}
                                >
                                  {checked ? (
                                    <motion.span
                                      key="checked"
                                      initial={{ scale: 0.6 }}
                                      animate={{ scale: 1 }}
                                      transition={{ type: "spring", stiffness: 500, damping: 24 }}
                                      className="mt-0.5 shrink-0"
                                    >
                                      <CheckSquare className="h-4 w-4 text-success" />
                                    </motion.span>
                                  ) : (
                                    <Square className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                                  )}
                                  <span className="leading-snug">{step}</span>
                                </button>
                              );
                            })}
                          </div>
                        </>
                      ) : (
                        <MarkdownDoc content={detail.sections.instructions} />
                      )}
                    </div>
                  )}

                  {/* Resultado esperado */}
                  {detail.sections.expected && (
                    <div className="space-y-1.5">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Resultado esperado
                      </h3>
                      <MarkdownDoc content={detail.sections.expected} />
                    </div>
                  )}
                </div>
              ) : (
                <MarkdownDoc content={detail.readme} />
              )}

              {/* O que você aprende e onde usa na prática (logo após a descrição do exercício) */}
              {detail.practicalContext && (
                <div className="rounded-xl border border-border bg-surface-muted/45 p-3.5 space-y-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    O que você aprende & onde usa na prática
                  </span>
                  <p className="text-xs leading-relaxed text-foreground/90">
                    {detail.practicalContext.purpose}
                  </p>
                  <div className="flex items-start gap-2 rounded-lg border border-border/70 bg-surface/85 px-3 py-2 text-xs text-muted-foreground">
                    <Briefcase
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-foreground">
                        No dia a dia de projetos:{" "}
                      </strong>
                      {detail.practicalContext.realWorld}
                    </span>
                  </div>
                </div>
              )}
            </section>

            {/* ETAPA 3: Apoio sob demanda (Dicas Progressivas + Armadilha Comum) */}
            <ExerciseHelpCard
              guide={detail.guide}
              readmeHint={detail.sections.hint}
              exerciseKey={exKey}
              onOpenConceptsModal={() =>
                openConceptModal(detail.concepts[0]?.id ?? "mini-aula")
              }
            />

            {/* ETAPA 4: Fixação (Quiz) */}
            <QuizCard
              question={detail.quiz.question}
              options={detail.quiz.options}
              correctIndex={detail.quiz.correctIndex}
              trilhaSlug={track.slug}
              exercicioSlug={detail.slug}
              exercicioTitulo={detail.title}
            />
          </>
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
        language={detail.language ?? track.language}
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

          {/* Modo de Layout no Desktop */}
          <div className="hidden lg:inline-flex items-center rounded-lg border border-border bg-surface-muted p-0.5">
            <button
              type="button"
              onClick={() => setDesktopLayout("reading")}
              title="Expandir instruções"
              aria-label="Modo foco na leitura"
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
              title="Visão dividida 50/50"
              aria-label="Modo visão dividida"
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition cursor-pointer ${
                desktopLayout === "split"
                  ? "bg-surface text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Columns2 className="h-3 w-3" aria-hidden="true" />
              50/50
            </button>
            <button
              type="button"
              onClick={() => setDesktopLayout("coding")}
              title="Focar no editor de código"
              aria-label="Modo foco no código"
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
