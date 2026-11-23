"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  ListChecks,
  Users,
} from "lucide-react";
import { Badge, Button, Drawer, SegmentedControl } from "lopes-ui";
import type { ExerciseData, TrackMeta } from "@/lib/tracks";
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

export function ExerciseWorkspace({
  track,
  detail,
  allExercises,
  prevEx,
  nextEx,
}: ExerciseWorkspaceProps) {
  const { getExerciseProgress, getTrackCompletedCount } = usePlatform();
  const [mobilePanel, setMobilePanel] = useState<"guia" | "codigo" | "solucoes">("guia");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const completedInTrack = getTrackCompletedCount(track.slug);
  const currentProgress = getExerciseProgress(track.slug, detail.slug);
  const isCompleted = currentProgress?.situacao === "concluido";

  return (
    <main className="flex h-[calc(100dvh-4rem)] flex-col overflow-hidden bg-background">
      {/* Sub-header da IDE */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border bg-surface px-3 sm:px-5 py-2.5">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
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
              className="hidden md:inline-flex shrink-0 px-2 py-0.5 text-[11px]"
            >
              Concluído
            </Badge>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {prevEx && (
            <Link href={`/trilha/${track.slug}/${prevEx.slug}`}>
              <Button
                variant="outline"
                size="sm"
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
          onChange={(v) => setMobilePanel(v as "guia" | "codigo" | "solucoes")}
          data={[
            {
              value: "guia",
              label: "Guia & Quiz",
              icon: <BookOpen className="h-3.5 w-3.5" />,
            },
            {
              value: "codigo",
              label: "Código",
              icon: <Code2 className="h-3.5 w-3.5" />,
            },
            {
              value: "solucoes",
              label: "Comunidade",
              icon: <Users className="h-3.5 w-3.5" />,
            },
          ]}
        />
      </div>

      {/* Desktop Split View & Mobile Active Panel */}
      <div className="grid flex-1 min-h-0 gap-4 overflow-hidden p-3 sm:p-4 lg:grid-cols-2">
        {/* Left Column (Desktop always visible; Mobile visible on 'guia' or 'solucoes') */}
        <div
          className={`flex-col gap-4 overflow-y-auto pr-1 min-h-0 ${
            mobilePanel === "codigo" ? "hidden lg:flex" : "flex"
          }`}
        >
          {mobilePanel !== "solucoes" && (
            <>
              <div className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-[var(--shadow-card)]">
                <MarkdownDoc content={detail.readme} />
              </div>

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

          {/* No desktop mostra junto abaixo do quiz; no mobile mostra na aba 'solucoes' */}
          <div className={mobilePanel === "guia" ? "hidden lg:block" : "block"}>
            <CommunitySolutions
              key={`${track.slug}:${detail.slug}:${mobilePanel === "solucoes"}`}
              trilhaSlug={track.slug}
              exercicioSlug={detail.slug}
              defaultOpen={mobilePanel === "solucoes"}
            />
          </div>
        </div>

        {/* Right Column: CodePlayground */}
        <div
          className={`min-h-0 flex-col ${
            mobilePanel === "codigo" ? "flex" : "hidden lg:flex"
          }`}
        >
          <CodePlayground
            key={`${track.slug}:${detail.slug}`}
            language={track.language}
            starterCode={detail.starterCode}
            starterCss={detail.starterCss}
            starterJs={detail.starterJs}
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
              </Link>
            );
          })}
        </div>
      </Drawer>
    </main>
  );
}
