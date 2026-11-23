"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Layers,
  Play,
  Search,
} from "lucide-react";
import { Badge, Button, Progress, SegmentedControl, State } from "lopes-ui";
import type { ExerciseSummary, TrackMeta, TrackTopic } from "@/lib/tracks";
import { usePlatform } from "@/context/PlatformContext";
import { SpotlightCard } from "@/components/tech/SpotlightCard";

type FilterValue = "todos" | "pendentes" | "concluidos" | "favoritos";

interface EnrichedExercise extends ExerciseSummary {
  index: number;
  situacao: string;
  favorito: boolean;
}

interface TopicGroup {
  topic: TrackTopic;
  items: EnrichedExercise[];
  totalInTopic: number;
  completedInTopic: number;
}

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
  const [selectedTopicId, setSelectedTopicId] = useState<string>("todos");
  const [closedTopics, setClosedTopics] = useState<Record<string, boolean>>({});

  const enriched = useMemo<EnrichedExercise[]>(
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

  const allTopics = useMemo(() => {
    const map = new Map<string, { topic: TrackTopic; total: number; completed: number }>();
    for (const ex of enriched) {
      const existing = map.get(ex.topic.id);
      const isDone = ex.situacao === "concluido" ? 1 : 0;
      if (existing) {
        existing.total += 1;
        existing.completed += isDone;
      } else {
        map.set(ex.topic.id, { topic: ex.topic, total: 1, completed: isDone });
      }
    }
    return Array.from(map.values()).sort((a, b) => a.topic.order - b.topic.order);
  }, [enriched]);

  const completedCount = enriched.filter((e) => e.situacao === "concluido").length;
  const bookmarkedCount = enriched.filter((e) => e.favorito).length;
  const pct = exercises.length > 0 ? Math.round((completedCount / exercises.length) * 100) : 0;

  const nextPending =
    enriched.find((e) => e.situacao !== "concluido") ?? enriched[0] ?? null;

  const filtered = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return enriched.filter((ex) => {
      if (selectedTopicId !== "todos" && ex.topic.id !== selectedTopicId) return false;
      if (filtro === "concluidos" && ex.situacao !== "concluido") return false;
      if (filtro === "pendentes" && ex.situacao === "concluido") return false;
      if (filtro === "favoritos" && !ex.favorito) return false;
      if (!q) return true;
      return (
        ex.title.toLowerCase().includes(q) ||
        ex.slug.toLowerCase().includes(q) ||
        ex.topic.title.toLowerCase().includes(q) ||
        ex.topic.subtitle.toLowerCase().includes(q) ||
        (ex.practicalContext?.purpose.toLowerCase().includes(q) ?? false) ||
        String(ex.index) === q
      );
    });
  }, [busca, enriched, filtro, selectedTopicId]);

  const groupedTopics = useMemo<TopicGroup[]>(() => {
    const statsByTopic = new Map(
      allTopics.map((entry) => [
        entry.topic.id,
        { total: entry.total, completed: entry.completed },
      ])
    );
    const groups = new Map<string, TopicGroup>();

    for (const ex of filtered) {
      const existing = groups.get(ex.topic.id);
      if (existing) {
        existing.items.push(ex);
      } else {
        const stats = statsByTopic.get(ex.topic.id);
        groups.set(ex.topic.id, {
          topic: ex.topic,
          items: [ex],
          totalInTopic: stats?.total ?? 1,
          completedInTopic: stats?.completed ?? 0,
        });
      }
    }

    return Array.from(groups.values()).sort((a, b) => a.topic.order - b.topic.order);
  }, [allTopics, filtered]);

  const allVisibleExpanded =
    groupedTopics.length > 0 && groupedTopics.every((g) => !closedTopics[g.topic.id]);

  function handleToggleAll() {
    if (allVisibleExpanded) {
      const next: Record<string, boolean> = { ...closedTopics };
      for (const g of groupedTopics) {
        next[g.topic.id] = true;
      }
      setClosedTopics(next);
    } else {
      const next: Record<string, boolean> = { ...closedTopics };
      for (const g of groupedTopics) {
        delete next[g.topic.id];
      }
      setClosedTopics(next);
    }
  }

  return (
    <main className="mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Voltar para todas as trilhas
      </Link>

      {/* Track Header Card */}
      <SpotlightCard className="rounded-2xl p-5 sm:p-7">
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary" className="px-2.5 py-0.5 text-xs">
                {track.badge}
              </Badge>
              <Badge variant="neutral" className="px-2.5 py-0.5 text-xs">
                {allTopics.length} módulos
              </Badge>
              <Badge variant="neutral" className="px-2.5 py-0.5 text-xs uppercase">
                {track.language === "java"
                  ? "Java 25"
                  : track.language === "javascript"
                    ? "Node.js"
                    : track.language === "bash"
                      ? "Bash / Linux"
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
      </SpotlightCard>

      {/* Topic Quick Filter Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setSelectedTopicId("todos")}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
            selectedTopicId === "todos"
              ? "border-brand-border bg-brand-soft text-brand-soft-foreground font-semibold"
              : "border-border bg-surface text-muted-foreground hover:text-foreground hover:bg-surface-hover"
          }`}
        >
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Todos os módulos</span>
        </button>
        {allTopics.map(({ topic, total, completed }) => {
          const active = selectedTopicId === topic.id;
          const topicDone = completed === total && total > 0;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => setSelectedTopicId(topic.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                active
                  ? "border-brand-border bg-brand-soft text-brand-soft-foreground font-semibold"
                  : topicDone
                    ? "border-success-border/70 bg-success-soft/30 text-success hover:border-success"
                    : "border-border bg-surface text-muted-foreground hover:text-foreground hover:bg-surface-hover"
              }`}
            >
              <span className="tabular-nums opacity-70">
                {String(topic.order).padStart(2, "0")}.
              </span>
              <span>{topic.title}</span>
              <span className="tabular-nums text-[10px] opacity-75">
                ({completed}/{total})
              </span>
            </button>
          );
        })}
      </div>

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
            placeholder="Filtrar por exercício, módulo ou aplicação prática (ex: POO, listas, frete)..."
            className="w-full rounded-lg border border-border bg-surface pl-9 pr-3 py-2 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand/40"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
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

          {groupedTopics.length > 1 && (
            <button
              type="button"
              onClick={handleToggleAll}
              aria-expanded={allVisibleExpanded}
              className="inline-flex shrink-0 items-center rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-surface-hover transition cursor-pointer"
            >
              {allVisibleExpanded ? "Recolher todos" : "Expandir todos"}
            </button>
          )}
        </div>
      </div>

      {/* Exercise List Grouped by Sub-Topics */}
      {groupedTopics.length === 0 ? (
        <State
          kind="empty"
          title="Nenhum exercício encontrado"
          description="Tente ajustar o termo de busca, o módulo ou o filtro selecionado."
        />
      ) : (
        <section aria-labelledby="track-modules-heading" className="space-y-4">
          <h2 id="track-modules-heading" className="sr-only">
            Módulos e exercícios de {track.title}
          </h2>

          {groupedTopics.map(({ topic, items, totalInTopic, completedInTopic }) => {
            const topicPct =
              totalInTopic > 0 ? Math.round((completedInTopic / totalInTopic) * 100) : 0;
            const topicDone = completedInTopic === totalInTopic && totalInTopic > 0;
            const isOpen = !closedTopics[topic.id];

            return (
              <details
                key={topic.id}
                open={isOpen}
                onToggle={(e) => {
                  const openNow = e.currentTarget.open;
                  setClosedTopics((prev) => {
                    if (openNow && !prev[topic.id]) return prev;
                    if (!openNow && prev[topic.id]) return prev;
                    const next = { ...prev };
                    if (openNow) {
                      delete next[topic.id];
                    } else {
                      next[topic.id] = true;
                    }
                    return next;
                  });
                }}
                className="topic-accordion rounded-2xl border border-border bg-card/60 overflow-hidden"
              >
                <summary className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between px-4 sm:px-5 py-3.5 sm:py-4 cursor-pointer select-none hover:bg-surface-hover/50 transition">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <ChevronDown
                      className="topic-chevron mt-1 h-4 w-4 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-md bg-brand-soft px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-brand-soft-foreground border border-brand-border/60">
                          Módulo {String(topic.order).padStart(2, "0")}
                        </span>
                        <span className="text-sm sm:text-base font-bold text-foreground">
                          {topic.title}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">{topic.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pl-6 sm:pl-0 shrink-0">
                    <div className="w-24 hidden sm:block">
                      <Progress
                        value={topicPct}
                        size="sm"
                        tone={topicDone ? "success" : "primary"}
                      />
                    </div>
                    <Badge
                      variant={topicDone ? "success" : "neutral"}
                      className="px-2.5 py-0.5 text-[11px] tabular-nums"
                    >
                      {completedInTopic}/{totalInTopic} concluídos
                    </Badge>
                  </div>
                </summary>

                <div className="border-t border-border/80 bg-background/40 p-2.5 sm:p-3.5 grid gap-2">
                  {items.map((ex) => {
                    const done = ex.situacao === "concluido";
                    const started = ex.situacao === "em_andamento";
                    return (
                      <div
                        key={ex.slug}
                        className={`group flex items-center justify-between gap-2 rounded-xl border px-3.5 sm:px-4 py-3 transition-all duration-150 hover:translate-x-0.5 ${
                          done
                            ? "border-success-border/70 bg-success-soft/30 hover:border-success"
                            : "border-border bg-card hover:border-brand hover:bg-surface-hover/50"
                        }`}
                      >
                        <Link
                          href={`/trilha/${track.slug}/${ex.slug}`}
                          className="flex flex-1 items-start sm:items-center gap-3 min-w-0"
                        >
                          {done ? (
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-success-soft text-success mt-0.5 sm:mt-0">
                              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            </span>
                          ) : started ? (
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-warning-soft text-warning mt-0.5 sm:mt-0">
                              <Clock className="h-4 w-4" aria-hidden="true" />
                            </span>
                          ) : (
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-muted text-xs font-bold text-muted-foreground tabular-nums mt-0.5 sm:mt-0">
                              {ex.index}
                            </span>
                          )}

                          <div className="min-w-0 space-y-0.5">
                            <p className="truncate text-sm font-medium text-foreground group-hover:text-brand transition-colors">
                              {ex.title}
                            </p>
                            {ex.practicalContext && (
                              <p className="line-clamp-1 text-xs text-muted-foreground">
                                {ex.practicalContext.purpose}
                              </p>
                            )}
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
                            className={`tech-spring-hover inline-flex h-8 w-8 items-center justify-center rounded-lg active:scale-90 cursor-pointer ${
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
              </details>
            );
          })}
        </section>
      )}
    </main>
  );
}
