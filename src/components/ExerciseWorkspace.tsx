"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckSquare,
  CheckCircle2,
  Code2,
  Columns2,
  Lightbulb,
  ListChecks,
  Maximize2,
  StickyNote,
  Square,
  Users,
} from "lucide-react";
import { Badge, Button, Card, Drawer, Progress, SegmentedControl } from "lopes-ui";
import type { ExerciseData, TrackMeta } from "@/lib/tracks";
import { CHEATSHEETS } from "@/lib/cheatsheets-data";
import { MarkdownDoc } from "@/components/MarkdownDoc";
import { QuizCard } from "@/components/QuizCard";
import { CommunitySolutions } from "@/components/CommunitySolutions";
import { CodePlayground } from "@/components/CodePlayground";
import { usePlatform } from "@/context/PlatformContext";

interface ExerciseWorkspaceProps {
  track: TrackMeta;
  detail: ExerciseData;
  allExercises: { slug: string; title: string }[];
  prevEx: { slug: string; title: string } | null;
  nextEx: { slug: string; title: string } | null;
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
  const [drawerOpen, setDrawerOpen] = useState(false);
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

  const nextExerciseHref = nextEx ? `/trilha/${track.slug}/${nextEx.slug}` : null;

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

      {/* Mobile Tab Switcher (< lg) */}
      <div className="shrink-0 border-b border-border bg-surface-muted/40 px-3 py-2 lg:hidden">
        <SegmentedControl
          fullWidth
          size="sm"
          value={mobilePanel}
          onChange={(v) => {
            const panel = v as "guia" | "codigo" | "apoio";
            setMobilePanel(panel);
            if (panel === "guia") setLeftTab("guia");
            if (panel === "apoio" && leftTab === "guia") setLeftTab("dicas");
          }}
          data={[
            {
              value: "guia",
              label: "Guia & Quiz",
              icon: <BookOpen className="h-3.5 w-3.5" />,
            },
            {
              value: "codigo",
              label: "Editor",
              icon: <Code2 className="h-3.5 w-3.5" />,
            },
            {
              value: "apoio",
              label: "Cola & Notas",
              icon: <Lightbulb className="h-3.5 w-3.5" />,
            },
          ]}
        />
      </div>

      {/* Main Workspace Area */}
      <div
        className={`grid flex-1 min-h-0 gap-4 overflow-hidden p-3 sm:p-4 ${
          desktopLayout === "split" ? "lg:grid-cols-2" : "lg:grid-cols-1"
        }`}
      >
        {/* Left Column: Guide, Checklist, Cheat Sheet, Personal Notes & Solutions */}
        <div
          className={`flex-col gap-3 overflow-hidden min-h-0 ${
            mobilePanel === "codigo" ? "hidden" : "flex"
          } ${desktopLayout === "coding" ? "lg:hidden" : "lg:flex"}`}
        >
          {/* Sub-abas do painel esquerdo */}
          <div className="flex items-center gap-1 overflow-x-auto border-b border-border pb-2 shrink-0">
            {[
              { id: "guia" as const, label: "Instruções", icon: BookOpen },
              { id: "dicas" as const, label: "Cola Rápida", icon: Lightbulb },
              {
                id: "notas" as const,
                label: noteDraft.trim() ? "Notas •" : "Minhas Notas",
                icon: StickyNote,
              },
              { id: "solucoes" as const, label: "Comunidade", icon: Users },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = leftTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-selected={active}
                  onClick={() => setLeftTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    active
                      ? "bg-brand-soft text-brand-soft-foreground font-semibold border border-brand-border"
                      : "text-muted-foreground hover:bg-surface-hover hover:text-foreground border border-transparent"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Conteúdo rolável da aba ativa */}
          <div className="flex-1 overflow-y-auto pr-1 space-y-4 min-h-0">
            {leftTab === "guia" && (
              <>
                <div className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-[var(--shadow-card)]">
                  <MarkdownDoc content={detail.readme} />
                </div>

                {/* Checklist Interativo Passo a Passo */}
                {detail.steps.length > 0 && (
                  <Card variant="default" radius="xl" className="p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                        Checklist Passo a Passo
                      </span>
                      <span className="text-xs font-medium tabular-nums text-muted-foreground">
                        {stepsDoneCount}/{detail.steps.length}
                      </span>
                    </div>
                    <Progress
                      value={Math.round((stepsDoneCount / detail.steps.length) * 100)}
                      size="sm"
                      tone={stepsDoneCount === detail.steps.length ? "success" : "primary"}
                    />
                    <div className="space-y-1.5 pt-1">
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
                              <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                            ) : (
                              <Square className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                            )}
                            <span className="leading-snug">{step}</span>
                          </button>
                        );
                      })}
                    </div>
                  </Card>
                )}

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
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                     Lembretes rápidos de sintaxe para <strong className="text-foreground">{track.title}</strong>:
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
                    <h2 className="text-sm font-bold text-foreground">
                      Bloco de Anotações Pessoais
                    </h2>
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

        {/* Right Column: CodePlayground */}
        <div
          className={`min-h-0 flex-col ${
            mobilePanel === "codigo" ? "flex" : "hidden"
          } ${desktopLayout === "reading" ? "lg:hidden" : "lg:flex"}`}
        >
          <CodePlayground
            key={`${track.slug}:${detail.slug}`}
            language={track.language}
            starterCode={detail.starterCode}
            starterCss={detail.starterCss}
            starterJs={detail.starterJs}
            expectedOutput={detail.expectedOutput}
            nextExerciseHref={nextExerciseHref}
            trilhaSlug={track.slug}
            exercicioSlug={detail.slug}
            exercicioTitulo={detail.title}
          />
        </div>
      </div>

      {/* Exercise Navigation Drawer */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        side="left"
        size="sm"
        title={track.title}
        description={`${completedInTrack} de ${allExercises.length} concluídos`}
      >
        <div className="space-y-1">
          {allExercises.map((ex, idx) => {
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
                      {idx + 1}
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
      </Drawer>
    </main>
  );
}
