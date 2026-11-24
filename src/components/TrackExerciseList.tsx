"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  Bookmark,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  FolderGit2,
  GraduationCap,
  Layers,
  Lock,
  Play,
  Presentation,
  Rocket,
  Search,
  Sparkles,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Badge, Button, Progress, SegmentedControl, State } from "lopes-ui";
import { TRACK_OVERVIEWS } from "@/lib/track-curriculum";
import { getModuleSlideDeck } from "@/lib/module-slides";
import {
  MISSION_PROJECTS,
  getProjectSubmission,
  type ProjectSubmission,
} from "@/lib/mission-projects";
import type { ExerciseSummary, TrackMeta, TrackTopic } from "@/lib/tracks";
import { usePlatform } from "@/context/PlatformContext";
import { SpotlightCard } from "@/components/tech/SpotlightCard";
import { MissionProjectModal } from "@/components/MissionProjectModal";
import { ModuleSlidesPlayer } from "@/components/ModuleSlidesPlayer";

type FilterValue = "todos" | "pendentes" | "concluidos" | "favoritos";

const COMPLETED_SLIDES_STORAGE_KEY = "formacao_completed_slides_v1";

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
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [projectSubmission, setProjectSubmission] = useState<ProjectSubmission | null>(null);
  const [completedSlides, setCompletedSlides] = useState<Record<string, string>>({});
  const [openSlidesTopicId, setOpenSlidesTopicId] = useState<string | null>(null);

  const overview = TRACK_OVERVIEWS[track.slug];
  const missionProject = MISSION_PROJECTS[track.slug];

  useEffect(() => {
    setProjectSubmission(getProjectSubmission(track.slug));
  }, [track.slug]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(COMPLETED_SLIDES_STORAGE_KEY);
      if (!raw) return;
      const parsed: unknown = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        setCompletedSlides(parsed as Record<string, string>);
      }
    } catch {
      // Ignore storage or JSON parse errors
    }
  }, []);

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
  const examUnlockTarget = Math.ceil(exercises.length * 0.8);
  const examUnlocked = pct >= 80;
  const remainingForExam = Math.max(0, examUnlockTarget - completedCount);
  const examProgressPct =
    examUnlockTarget > 0 ? Math.min(100, Math.round((completedCount / examUnlockTarget) * 100)) : 0;

  const nextPending =
    enriched.find((e) => e.situacao !== "concluido") ?? enriched[0] ?? null;
  const activeTopicId =
    completedCount < exercises.length ? (nextPending?.topic.id ?? null) : null;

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
    <main className="mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 pb-20 sm:pt-8 md:pb-8 space-y-6">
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
                {allTopics.length} missões
              </Badge>
              <Badge variant="neutral" className="px-2.5 py-0.5 text-xs uppercase">
                {track.language === "java"
                  ? "Java 25"
                  : track.language === "javascript"
                    ? "Node.js"
                    : track.language === "bash"
                      ? "Bash / Linux"
                      : track.language === "sql"
                        ? track.slug === "postgresql"
                          ? "PostgreSQL"
                          : track.slug === "oracle"
                            ? "Oracle SQL"
                            : "MySQL"
                        : "HTML / CSS / JS"}
              </Badge>
              <Badge variant="neutral" className="px-2.5 py-0.5 text-xs tabular-nums">
                Até {exercises.length * 25} XP
              </Badge>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              {track.title}
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
              {overview?.headline ?? track.description}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {nextPending && (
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
              )}
              <a
                href="#projeto-portfolio"
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                  projectSubmission
                    ? "border-success-border/70 bg-success-soft/30 text-success hover:border-success"
                    : "border-border bg-surface/80 text-muted-foreground hover:border-brand-border hover:text-foreground hover:bg-surface-hover"
                }`}
              >
                <Rocket className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Projeto de Portfólio</span>
                {projectSubmission && (
                  <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                )}
              </a>
              <a
                href="#prova-certificado"
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                  examUnlocked
                    ? "border-success-border/70 bg-success-soft/30 text-success hover:border-success"
                    : "border-border bg-surface/80 text-muted-foreground hover:border-brand-border hover:text-foreground hover:bg-surface-hover"
                }`}
              >
                <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Prova & Certificado</span>
              </a>
            </div>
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

      {/* O que você vai aprender nesta trilha + Mapa de Módulos */}
      {overview && (
        <section
          aria-label="O que você vai aprender nesta trilha"
          className="rounded-2xl border border-border bg-card p-5 sm:p-6 space-y-5 shadow-[var(--shadow-card)]"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-border/70 pb-3.5">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand border border-brand-border/60">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="text-sm sm:text-base font-bold text-foreground">
                O que você vai aprender nesta trilha
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
              <span className="rounded-md border border-border bg-surface-muted px-2 py-0.5 font-medium text-foreground">
                Nível: {overview.level}
              </span>
              <span className="rounded-md border border-border bg-surface-muted px-2 py-0.5">
                Pré-requisito: {overview.prerequisites}
              </span>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* Lista de competências */}
            <div className="lg:col-span-6 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-brand">
                Competências & Conteúdo Prático
              </p>
              <ul className="space-y-2">
                {overview.learnings.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90 leading-relaxed"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-success-soft text-success">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-start gap-2.5 rounded-xl border border-brand-border/60 bg-brand-soft/35 p-3 text-xs leading-relaxed text-foreground/90">
                <Briefcase
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-foreground">
                    Onde você aplica na prática:{" "}
                  </strong>
                  {overview.realWorldSummary}
                </span>
              </div>
            </div>

            {/* Mapa visual dos módulos da trilha */}
            <div className="lg:col-span-6 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  Jornada em {allTopics.length} Missões
                </p>
                {selectedTopicId !== "todos" && (
                  <button
                    type="button"
                    onClick={() => setSelectedTopicId("todos")}
                    className="text-[11px] font-semibold text-brand hover:underline cursor-pointer"
                  >
                    Mostrar todos
                  </button>
                )}
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {allTopics.map(({ topic, total, completed }) => {
                  const isSelected = selectedTopicId === topic.id;
                  const topicPct = total > 0 ? Math.round((completed / total) * 100) : 0;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() =>
                        setSelectedTopicId((prev) => (prev === topic.id ? "todos" : topic.id))
                      }
                      className={`flex flex-col justify-between gap-2 rounded-xl border p-3 text-left transition cursor-pointer ${
                        isSelected
                          ? "border-brand-border bg-brand-soft/45"
                          : "border-border bg-surface-muted/40 hover:border-brand-border/70 hover:bg-surface-hover/50"
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-brand">
                            Missão {topic.order}
                          </span>
                          <span className="text-[10px] font-semibold tabular-nums text-muted-foreground">
                            {completed}/{total}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-foreground line-clamp-1">
                          {topic.title}
                        </p>
                        <p className="text-[11px] text-muted-foreground line-clamp-2 leading-snug">
                          {topic.subtitle}
                        </p>
                      </div>
                      <Progress
                        value={topicPct}
                        size="sm"
                        tone={completed === total && total > 0 ? "success" : "primary"}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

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
          <span>Todas as missões</span>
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
        <section
          aria-labelledby="track-modules-heading"
          className="relative sm:ml-4 sm:border-l-2 sm:border-border/70 sm:pl-7 space-y-4"
        >
          <h2 id="track-modules-heading" className="sr-only">
            Módulos e exercícios de {track.title}
          </h2>

          {groupedTopics.map(({ topic, items, totalInTopic, completedInTopic }) => {
            const topicPct =
              totalInTopic > 0 ? Math.round((completedInTopic / totalInTopic) * 100) : 0;
            const topicDone = completedInTopic === totalInTopic && totalInTopic > 0;
            const isCurrentMission = !topicDone && activeTopicId === topic.id;
            const isOpen = !closedTopics[topic.id];
            const slideKey = `${track.slug}:${topic.id}`;
            const slidesSeen = Boolean(completedSlides[slideKey]);
            const missionNumber = String(topic.order).padStart(2, "0");

            return (
              <div key={topic.id} className="relative">
                {/* Timeline numbered node (visible on sm:+) */}
                <span
                  aria-hidden="true"
                  className={`hidden sm:flex absolute -left-[45px] top-4 h-8 w-8 items-center justify-center rounded-full text-xs font-bold tabular-nums transition-colors ${
                    topicDone
                      ? "bg-emerald-500 text-white shadow-sm"
                      : isCurrentMission
                        ? "bg-brand text-brand-foreground ring-4 ring-brand-soft shadow-sm"
                        : "bg-surface-muted text-muted-foreground border border-border"
                  }`}
                >
                  {missionNumber}
                </span>

                <details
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
                  className={`topic-accordion rounded-2xl border overflow-hidden transition-colors ${
                    topicDone
                      ? "border-success-border/70 bg-success-soft/10"
                      : isCurrentMission
                        ? "border-brand-border/70 bg-card/80 shadow-[var(--shadow-card)]"
                        : "border-border bg-card/60"
                  }`}
                >
                  <summary className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between px-4 sm:px-5 py-3.5 sm:py-4 cursor-pointer select-none hover:bg-surface-hover/50 transition">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <ChevronDown
                        className="topic-chevron mt-1 h-4 w-4 shrink-0 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider border ${
                              topicDone
                                ? "bg-success-soft text-success border-success-border/70"
                                : "bg-brand-soft text-brand-soft-foreground border-brand-border/60"
                            }`}
                          >
                            Missão {missionNumber}
                          </span>
                          <span className="text-sm sm:text-base font-bold text-foreground">
                            {topic.title}
                          </span>
                          {topicDone && (
                            <Badge variant="success" className="px-2 py-0.5 text-[11px]">
                              <span className="inline-flex items-center gap-1">
                                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                Missão Concluída
                              </span>
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">{topic.subtitle}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pl-6 sm:pl-0 shrink-0">
                      <div className="w-28 sm:w-28">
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
                    {/* Passo 0 — Introdução Interativa encaixada dentro do módulo */}
                    {(() => {
                      const slidesExpanded = openSlidesTopicId === topic.id;
                      const deck = slidesExpanded
                        ? getModuleSlideDeck(track.slug, topic.id)
                        : null;
                      const firstTopicEx = items[0] ?? null;
                      const firstExHref = firstTopicEx
                        ? `/trilha/${track.slug}/${firstTopicEx.slug}`
                        : `/trilha/${track.slug}`;
                      const firstExLabel = firstTopicEx
                        ? `Exercício ${String(firstTopicEx.number).padStart(2, "0")}`
                        : track.title;

                      return (
                        <div className="space-y-2.5">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenSlidesTopicId(slidesExpanded ? null : topic.id)
                            }
                            aria-expanded={slidesExpanded}
                            className={`w-full text-left group flex items-center justify-between gap-3 rounded-xl border px-3.5 sm:px-4 py-3 transition-all duration-150 cursor-pointer ${
                              slidesExpanded
                                ? "border-brand bg-brand-soft/45 shadow-2xs"
                                : slidesSeen
                                ? "border-success-border/70 bg-success-soft/20 hover:border-success"
                                : "border-brand-border/60 bg-brand-soft/25 hover:border-brand hover:bg-brand-soft/40"
                            }`}
                          >
                            <div className="flex flex-1 items-start sm:items-center gap-3 min-w-0">
                              <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border mt-0.5 sm:mt-0 ${
                                  slidesSeen
                                    ? "bg-success-soft text-success border-success-border/60"
                                    : "bg-brand-soft text-brand border-brand-border/60"
                                }`}
                              >
                                <Presentation className="h-4 w-4" aria-hidden="true" />
                              </span>
                              <div className="min-w-0 space-y-0.5">
                                <p className="text-[11px] font-bold uppercase tracking-wider text-brand">
                                  Passo 0 · Apresentação Interativa (~2 min)
                                </p>
                                <p className="truncate text-sm font-semibold text-foreground group-hover:text-brand transition-colors">
                                  Introdução: {topic.title}
                                </p>
                                <p className="line-clamp-1 text-xs text-muted-foreground">
                                  Fluxo animado ao vivo, conceitos-chave e micro-check aqui dentro do módulo
                                </p>
                              </div>
                            </div>

                            <div className="flex shrink-0 items-center gap-2">
                              {slidesSeen ? (
                                <Badge variant="success" className="px-2.5 py-0.5 text-[11px]">
                                  Visto ✓
                                </Badge>
                              ) : (
                                <Badge variant="primary" className="px-2.5 py-0.5 text-[11px]">
                                  {slidesExpanded ? "Aberto" : "Abrir aqui"}
                                </Badge>
                              )}
                              <ChevronDown
                                className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                                  slidesExpanded ? "rotate-180 text-brand" : ""
                                }`}
                              />
                            </div>
                          </button>

                          <AnimatePresence initial={false}>
                            {slidesExpanded && deck && (
                              <motion.div
                                key={`embedded-slides-${topic.id}`}
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.22, ease: "easeOut" }}
                              >
                                <ModuleSlidesPlayer
                                  track={track}
                                  deck={deck}
                                  firstExerciseHref={firstExHref}
                                  firstExerciseLabel={firstExLabel}
                                  embedded
                                  onClose={() => setOpenSlidesTopicId(null)}
                                  onCompleted={() =>
                                    setCompletedSlides((prev) => ({
                                      ...prev,
                                      [`${track.slug}:${topic.id}`]: new Date().toISOString(),
                                    }))
                                  }
                                />
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })()}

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
                                <p className="line-clamp-2 text-xs text-muted-foreground">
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
              </div>
            );
          })}
        </section>
      )}

      {/* Destino Final da Trilha: Projeto de Portfólio & Prova de Proficiência / Certificado */}
      <section
        aria-label="Projeto de portfólio e certificação da trilha"
        className="space-y-3 pt-2"
      >
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand border border-brand-border/60">
            <Award className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-foreground">
              Destino Final da Trilha
            </h2>
            <p className="text-xs text-muted-foreground">
              Consolide o aprendizado com um projeto real de portfólio e conquiste seu certificado.
            </p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {/* Projeto de Portfólio Card */}
          <div
            id="projeto-portfolio"
            className={`scroll-mt-24 flex flex-col justify-between gap-4 rounded-2xl border p-5 shadow-[var(--shadow-card)] transition ${
              projectSubmission
                ? "border-success-border/70 bg-success-soft/20"
                : "border-brand-border/60 bg-card"
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand border border-brand-border/60">
                    <Rocket className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand">
                      Projeto de Portfólio da Trilha
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {missionProject.difficulty} · ~{missionProject.estimatedHours}h estimadas
                    </p>
                  </div>
                </div>

                {projectSubmission ? (
                  <Badge variant="success" className="px-2.5 py-0.5 text-[11px]">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Entregue
                    </span>
                  </Badge>
                ) : (
                  <Badge variant="primary" className="px-2.5 py-0.5 text-[11px]">
                    Capstone Real
                  </Badge>
                )}
              </div>

              <div className="space-y-1">
                <h3 className="text-sm sm:text-base font-bold text-foreground">
                  {missionProject.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                  {missionProject.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-border/60">
              <span className="text-[11px] text-muted-foreground">
                {projectSubmission
                  ? `Entregue em ${new Date(projectSubmission.submittedAt).toLocaleDateString("pt-BR")}`
                  : `${missionProject.requirements.length} requisitos práticos para seu GitHub`}
              </span>
              <Button
                variant={projectSubmission ? "outline" : "brand"}
                size="sm"
                type="button"
                onClick={() => setProjectModalOpen(true)}
                leftIcon={<FolderGit2 className="h-3.5 w-3.5" />}
              >
                {projectSubmission ? "Ver Projeto Entregue" : "Abrir Projeto de Portfólio"}
              </Button>
            </div>
          </div>

          {/* Prova de Proficiência & Certificado CTA Banner */}
          <div
            id="prova-certificado"
            className={`scroll-mt-24 flex flex-col justify-between gap-4 rounded-2xl border p-5 shadow-[var(--shadow-card)] transition ${
              examUnlocked
                ? "border-success-border/70 bg-success-soft/20"
                : "border-border bg-card"
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
                      examUnlocked
                        ? "bg-success-soft text-success border-success-border/60"
                        : "bg-surface-muted text-muted-foreground border-border"
                    }`}
                  >
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand">
                      Prova de Proficiência & Certificado
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Avaliação prática oficial da trilha {track.title}
                    </p>
                  </div>
                </div>

                {examUnlocked ? (
                  <Badge variant="success" className="px-2.5 py-0.5 text-[11px]">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Desbloqueada
                    </span>
                  </Badge>
                ) : (
                  <Badge variant="neutral" className="px-2.5 py-0.5 text-[11px] tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      {pct}% / 80%
                    </span>
                  </Badge>
                )}
              </div>

              <div className="space-y-2">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {examUnlocked
                    ? "Você já concluiu 80% ou mais dos exercícios! Faça a prova de proficiência para conquistar seu certificado verificável."
                    : `Conclua mais ${remainingForExam} ${remainingForExam === 1 ? "exercício" : "exercícios"} para atingir 80% da trilha e liberar a emissão do certificado.`}
                </p>
                <Progress
                  value={examProgressPct}
                  size="sm"
                  tone={examUnlocked ? "success" : "primary"}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-border/60">
              <span className="text-[11px] text-muted-foreground tabular-nums">
                {completedCount}/{examUnlockTarget} exercícios para desbloqueio (80%)
              </span>
              <Link href={`/trilha/${track.slug}/prova`}>
                <Button
                  variant={examUnlocked ? "brand" : "outline"}
                  size="sm"
                  leftIcon={<Award className="h-3.5 w-3.5" />}
                >
                  Fazer Prova & Certificado
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <MissionProjectModal
        project={missionProject}
        isOpen={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
        onSubmitted={(sub) => setProjectSubmission(sub)}
      />
    </main>
  );
}
