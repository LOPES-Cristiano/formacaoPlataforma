"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Clock,
  Play,
  Search,
} from "lucide-react";
import { Badge, Button, Card, Progress, SegmentedControl, State } from "lopes-ui";
import type { TrackMeta } from "@/lib/tracks";
import { usePlatform } from "@/context/PlatformContext";

interface ExerciseSummary {
  slug: string;
  title: string;
}

type FilterValue = "todos" | "pendentes" | "concluidos" | "favoritos";

export function TrackExerciseList({
  track,
  exercises,
}: {
  track: TrackMeta;
  exercises: ExerciseSummary[];
}) {
  const { getExerciseProgress, isBookmarked, toggleBookmark } = usePlatform();
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState<FilterValue>("todos");

  const enriched = useMemo(
    () =>
      exercises.map((ex, idx) => {
        const prog = getExerciseProgress(track.slug, ex.slug);
        return {
          ...ex,
          index: idx + 1,
          situacao: prog?.situacao ?? "nao_iniciado",
          favorito: isBookmarked(track.slug, ex.slug),
        };
      }),
    [exercises, getExerciseProgress, isBookmarked, track.slug]
  );

  const completedCount = enriched.filter((e) => e.situacao === "concluido").length;
  const bookmarkedCount = enriched.filter((e) => e.favorito).length;
  const pct = exercises.length > 0 ? Math.round((completedCount / exercises.length) * 100) : 0;

  const nextPending =
    enriched.find((e) => e.situacao !== "concluido") ?? enriched[0] ?? null;

  const filtered = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return enriched.filter((ex) => {
      if (filtro === "concluidos" && ex.situacao !== "concluido") return false;
      if (filtro === "pendentes" && ex.situacao === "concluido") return false;
      if (filtro === "favoritos" && !ex.favorito) return false;
      if (!q) return true;
      return (
        ex.title.toLowerCase().includes(q) ||
        ex.slug.toLowerCase().includes(q) ||
        String(ex.index) === q
      );
    });
  }, [busca, enriched, filtro]);

  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Voltar para todas as trilhas
      </Link>

      {/* Track Header Card */}
      <Card variant="default" radius="xl" className="p-5 sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary" className="px-2.5 py-0.5 text-xs">
                {track.badge}
              </Badge>
              <Badge variant="neutral" className="px-2.5 py-0.5 text-xs uppercase">
                {track.language === "java"
                  ? "Java 25"
                  : track.language === "javascript"
                    ? "Node.js"
                    : "HTML / CSS / JS"}
              </Badge>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              {track.title}
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
              {track.description}
            </p>
            {nextPending && (
              <div className="pt-2">
                <Link href={`/trilha/${track.slug}/${nextPending.slug}`}>
                  <Button
                    variant="brand"
                    size="sm"
                    leftIcon={<Play className="h-3.5 w-3.5" />}
                  >
                    {completedCount === 0
                      ? "Iniciar Exercício 01"
                      : completedCount === exercises.length
                        ? "Revisar Trilha"
                        : `Continuar (${nextPending.slug.toUpperCase()})`}
                  </Button>
                </Link>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-border bg-surface-muted/60 p-4 sm:flex-col sm:justify-center sm:min-w-[140px]">
            <Progress
              variant="circular"
              value={pct}
              size="md"
              tone={pct === 100 ? "success" : "primary"}
              showValue
            />
            <div className="text-left sm:text-center">
              <p className="text-xs font-semibold text-foreground tabular-nums">
                {completedCount} de {exercises.length}
              </p>
              <p className="text-[11px] text-muted-foreground">exercícios concluídos</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Search & Filter Controls */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Filtrar exercício por nome ou número (ex: ex05, listas)..."
            className="w-full rounded-lg border border-border bg-surface pl-9 pr-3 py-2 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand/40"
          />
        </div>

        <div className="overflow-x-auto">
          <SegmentedControl
            size="sm"
            value={filtro}
            onChange={(v) => setFiltro(v as FilterValue)}
            data={[
              { value: "todos", label: `Todos (${exercises.length})` },
              {
                value: "pendentes",
                label: `Pendentes (${exercises.length - completedCount})`,
              },
              { value: "concluidos", label: `Concluídos (${completedCount})` },
              { value: "favoritos", label: `Favoritos (${bookmarkedCount})` },
            ]}
          />
        </div>
      </div>

      {/* Exercise List */}
      {filtered.length === 0 ? (
        <State
          kind="empty"
          title="Nenhum exercício encontrado"
          description="Tente ajustar o termo de busca ou o filtro selecionado."
        />
      ) : (
        <div className="grid gap-2">
          {filtered.map((ex) => {
            const done = ex.situacao === "concluido";
            const started = ex.situacao === "em_andamento";
            return (
              <div
                key={ex.slug}
                className={`group flex items-center justify-between gap-2 rounded-xl border px-3.5 sm:px-4 py-3 transition ${
                  done
                    ? "border-success-border/70 bg-success-soft/30 hover:border-success"
                    : "border-border bg-card hover:border-brand hover:bg-surface-hover/50"
                }`}
              >
                <Link
                  href={`/trilha/${track.slug}/${ex.slug}`}
                  className="flex flex-1 items-center gap-3 min-w-0"
                >
                  {done ? (
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-success-soft text-success">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                  ) : started ? (
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-warning-soft text-warning">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                  ) : (
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-muted text-xs font-bold text-muted-foreground tabular-nums">
                      {ex.index}
                    </span>
                  )}

                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground group-hover:text-brand transition-colors">
                      {ex.title}
                    </p>
                    <p className="text-[11px] text-muted-foreground sm:hidden">
                      {done ? "Concluído · +25 XP" : started ? "Em andamento" : "25 XP"}
                    </p>
                  </div>
                </Link>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleBookmark(track.slug, ex.slug, ex.title)}
                    aria-label={
                      ex.favorito
                        ? `Remover ${ex.title} dos favoritos`
                        : `Salvar ${ex.title} nos favoritos`
                    }
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition cursor-pointer ${
                      ex.favorito
                        ? "text-amber-500 hover:bg-amber-500/10"
                        : "text-muted-foreground hover:text-foreground hover:bg-surface-hover"
                    }`}
                  >
                    <Bookmark
                      className={`h-4 w-4 ${ex.favorito ? "fill-current" : ""}`}
                      aria-hidden="true"
                    />
                  </button>

                  <Link
                    href={`/trilha/${track.slug}/${ex.slug}`}
                    className="inline-flex items-center gap-1.5"
                    aria-label={`Abrir ${ex.title}`}
                  >
                    <span className="hidden sm:inline text-[11px] font-medium text-muted-foreground">
                      {done ? "Concluído" : started ? "Em andamento" : "+25 XP"}
                    </span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-brand" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
