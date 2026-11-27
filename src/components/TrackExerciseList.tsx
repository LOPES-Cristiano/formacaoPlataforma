"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  Box,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  FolderGit2,
  GraduationCap,
  Layers,
  LayoutGrid,
  List,
  Lock,
  Play,
  Rocket,
  Search,
  X,
} from "lucide-react";
import { SegmentedControl, State } from "lopes-ui";
import { TRACK_OVERVIEWS } from "@/lib/track-curriculum";
import { getCompletedModuleIntros } from "@/lib/module-slides";
import {
  MISSION_PROJECTS,
  getProjectSubmission,
  type ProjectSubmission,
} from "@/lib/mission-projects";
import type { ExerciseSummary, TrackMeta, TrackTopic } from "@/lib/tracks";
import { usePlatform } from "@/context/PlatformContext";
import { TrackBrandIcon, getTrackBrandTheme } from "@/components/tech/TrackBrandIcon";
import { MissionProjectModal } from "@/components/MissionProjectModal";
import { IsoTower } from "@/components/iso/IsoTower";
import { TrackBenchDeck } from "@/components/iso/TrackBenchDeck";
import { getTrackBench, type TrackBenchSpec } from "@/components/iso/scenes";
import s from "@/components/iso/IsoHome.module.css";

type FilterValue = "todos" | "pendentes" | "concluidos" | "favoritos";
type LayoutMode = "grade" | "lista";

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

function getTrackLanguageLabel(track: TrackMeta): string {
  if (track.language === "java") return "Java 25";
  if (track.language === "javascript") return "Node.js";
  if (track.language === "bash") return "Bash / Linux";
  if (track.language === "sql") {
    if (track.slug === "postgresql") return "PostgreSQL";
    if (track.slug === "oracle") return "Oracle SQL";
    return "MySQL";
  }
  if (track.language === "interactive") return "Interativo";
  return "HTML / CSS / JS";
}

export function TrackExerciseList({
  track,
  exercises,
  benchSpec: benchSpecProp,
}: {
  track: TrackMeta;
  exercises: ExerciseSummary[];
  benchSpec?: TrackBenchSpec;
}) {
  const benchSpec = benchSpecProp ?? getTrackBench(track.slug);
  const { getExerciseProgress, isBookmarked, toggleBookmark } = usePlatform();
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState<FilterValue>("todos");
  const [selectedTopicId, setSelectedTopicId] = useState<string>("todos");
  const [benchStep, setBenchStep] = useState<number | undefined>(undefined);
  const [layoutMode, setLayoutMode] = useState<LayoutMode>(() =>
    exercises.length <= 36 ? "grade" : "lista",
  );
  const [closedTopics, setClosedTopics] = useState<Record<string, boolean>>({});
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [projectSubmission, setProjectSubmission] = useState<ProjectSubmission | null>(null);
  const [completedSlides, setCompletedSlides] = useState<Record<string, string>>({});

  const overview = TRACK_OVERVIEWS[track.slug];
  const missionProject = MISSION_PROJECTS[track.slug];
  const brandTheme = getTrackBrandTheme(track.slug);
  const languageLabel = getTrackLanguageLabel(track);

  useEffect(() => {
    setProjectSubmission(getProjectSubmission(track.slug));
    setCompletedSlides(getCompletedModuleIntros());
    setSelectedTopicId("todos");
    setBenchStep(undefined);
    setLayoutMode(exercises.length <= 36 ? "grade" : "lista");
  }, [exercises.length, track.slug]);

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
    [exercises, getExerciseProgress, isBookmarked, track.slug],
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
  const litMeterSegments = Math.round((pct / 100) * 12);
  const examUnlockTarget = Math.ceil(exercises.length * 0.8);
  const examUnlocked = pct >= 80;
  const remainingForExam = Math.max(0, examUnlockTarget - completedCount);
  const examProgressPct =
    examUnlockTarget > 0 ? Math.min(100, Math.round((completedCount / examUnlockTarget) * 100)) : 0;

  const nextPending =
    enriched.find((e) => e.situacao !== "concluido") ?? enriched[0] ?? null;
  const activeTopicId =
    completedCount < exercises.length ? (nextPending?.topic.id ?? null) : null;

  const activeStepFromProgress = useMemo(() => {
    if (!benchSpec || benchSpec.steps.length === 0) return 0;
    if (!activeTopicId) return 0;
    const idx = benchSpec.steps.findIndex((st) => st.topicId === activeTopicId);
    return idx >= 0 ? idx : 0;
  }, [activeTopicId, benchSpec]);

  function handleSelectTopic(nextTopicId: string) {
    setSelectedTopicId(nextTopicId);
    if (nextTopicId !== "todos" && benchSpec) {
      const idx = benchSpec.steps.findIndex((st) => st.topicId === nextTopicId);
      if (idx >= 0) {
        setBenchStep(idx);
      }
    }
  }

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
      ]),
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

  function renderIntroCard(topic: TrackTopic, slidesSeen: boolean) {
    return (
      <Link
        href={`/trilha/${track.slug}/modulo/${topic.id}`}
        className={`${s.item} group flex flex-wrap items-center justify-between gap-2.5 transition hover:border-[color-mix(in_oklab,var(--brand)_48%,var(--iso-line))] sm:flex-nowrap sm:gap-3`}
        style={
          slidesSeen
            ? {
                borderColor: "color-mix(in oklab, var(--iso-ok-left) 42%, var(--iso-line))",
                background: "color-mix(in oklab, var(--iso-ok-left) 8%, var(--iso-paper))",
              }
            : {
                borderColor: "color-mix(in oklab, var(--brand) 32%, var(--iso-line))",
                background: "color-mix(in oklab, var(--brand) 6%, var(--iso-paper))",
              }
        }
      >
        <div className="flex min-w-0 flex-1 items-start gap-3 sm:items-center">
          <span
            className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border sm:mt-0"
            style={
              slidesSeen
                ? {
                    color: "var(--iso-ok-left)",
                    borderColor: "color-mix(in oklab, var(--iso-ok-left) 38%, transparent)",
                    background: "color-mix(in oklab, var(--iso-ok-left) 14%, var(--iso-paper))",
                  }
                : {
                    color: "var(--iso-brand-left)",
                    borderColor: "color-mix(in oklab, var(--brand) 35%, transparent)",
                    background: "color-mix(in oklab, var(--brand) 12%, var(--iso-paper))",
                  }
            }
            aria-hidden="true"
          >
            <GraduationCap className="h-4 w-4" />
          </span>

          <div className="min-w-0 space-y-0.5">
            <span
              className={`${s.mono} block text-[10px] font-bold uppercase tracking-[0.11em]`}
              style={{ color: slidesSeen ? "var(--iso-ok-left)" : "var(--iso-brand-left)" }}
            >
              Passo 0 · Aula Introdutória Interativa
            </span>
            <span className="block truncate text-[13.5px] font-bold group-hover:text-[var(--iso-brand-left)] transition-colors">
              Introdução: {topic.title}
            </span>
            <span className={`${s.muted} line-clamp-1 block text-xs`}>
              Conceitos visuais em cards e micro-check antes de codar
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {slidesSeen ? (
            <span
              className={s.pill}
              style={{
                color: "var(--iso-ok-left)",
                borderColor: "color-mix(in oklab, var(--iso-ok-left) 38%, transparent)",
                background: "color-mix(in oklab, var(--iso-ok-left) 12%, var(--iso-paper))",
              }}
            >
              Concluída ✓
            </span>
          ) : (
            <span className={s.pillBrand}>Abrir aula</span>
          )}
          <ArrowRight className="h-4 w-4 opacity-60 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </div>
      </Link>
    );
  }

  function renderExerciseRow(ex: EnrichedExercise, showDetailedPurpose: boolean) {
    const done = ex.situacao === "concluido";
    const started = ex.situacao === "em_andamento";

    return (
      <div
        key={ex.slug}
        className={`${s.lessonRow} group justify-between`}
        style={
          done
            ? {
                borderColor: "color-mix(in oklab, var(--iso-ok-left) 30%, var(--iso-line))",
                background: "color-mix(in oklab, var(--iso-ok-left) 6%, var(--iso-paper))",
              }
            : undefined
        }
      >
        <Link
          href={`/trilha/${track.slug}/${ex.slug}`}
          className="flex min-w-0 flex-1 items-start gap-2.5 sm:items-center"
        >
          {done ? (
            <span className={`${s.navDot} ${s.navDotDone} mt-0.5 sm:mt-0`} aria-hidden="true">
              <Check className="h-2.5 w-2.5" />
            </span>
          ) : started ? (
            <span
              className={`${s.navDot} mt-0.5 sm:mt-0`}
              style={{
                borderColor: "var(--iso-warn-left)",
                background: "color-mix(in oklab, var(--iso-warn-left) 20%, transparent)",
                color: "var(--iso-warn-left)",
              }}
              aria-hidden="true"
            >
              <Clock className="h-2.5 w-2.5" />
            </span>
          ) : (
            <span className={`${s.navDot} mt-0.5 sm:mt-0`} aria-hidden="true" />
          )}

          <span className="min-w-0 flex-1 space-y-0.5">
            <span className="block truncate text-[13.5px] font-semibold transition-colors group-hover:text-[var(--iso-brand-left)]">
              <span className={`${s.mono} ${s.muted} mr-1.5 text-[11px] tabular-nums`}>
                {String(ex.index).padStart(2, "0")}.
              </span>
              {ex.title}
            </span>
            {ex.practicalContext?.purpose && (
              <span
                className={`${s.muted} block text-[11.5px] leading-snug ${
                  showDetailedPurpose ? "line-clamp-2" : "line-clamp-1"
                }`}
              >
                {ex.practicalContext.purpose}
              </span>
            )}
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-1.5">
          <span
            className={`${s.mono} hidden text-[10.5px] font-semibold tabular-nums sm:inline ${
              done ? "" : s.muted
            }`}
            style={done ? { color: "var(--iso-ok-left)" } : undefined}
          >
            {done ? "✓ +25 XP" : started ? "Em andamento" : "+25 XP"}
          </span>

          <button
            type="button"
            onClick={() => toggleBookmark(track.slug, ex.slug, ex.title)}
            aria-pressed={ex.favorito}
            aria-label={
              ex.favorito
                ? `Remover ${ex.title} dos favoritos`
                : `Salvar ${ex.title} nos favoritos`
            }
            className={`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md transition active:scale-95 ${
              ex.favorito
                ? "text-amber-500 hover:bg-amber-500/10"
                : `${s.muted} hover:bg-[color-mix(in_oklab,var(--brand)_10%,transparent)] hover:text-foreground`
            }`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${ex.favorito ? "fill-current" : ""}`}
              aria-hidden="true"
            />
          </button>

          <Link
            href={`/trilha/${track.slug}/${ex.slug}`}
            aria-label={`Abrir ${ex.title}`}
            tabIndex={-1}
            className={`${s.muted} inline-flex items-center transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--iso-brand-left)]`}
          >
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={s.root} style={{ ["--acc" as string]: brandTheme.accent }}>
      <main className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col gap-10 px-4 pb-20 pt-6 sm:px-6 sm:pt-8 md:pb-12 lg:px-10">
        <Link
          href="/"
          className={`${s.mono} ${s.muted} inline-flex w-fit items-center gap-1.5 text-xs font-semibold transition hover:text-foreground`}
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Voltar para todas as trilhas
        </Link>

        {/* ── 1. Header Isométrico & HUD de Progresso ────────────────────────── */}
        <header className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_390px] lg:items-center lg:gap-8">
          <div className="min-w-0 space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <span
                className={s.techTile}
                style={{ ["--acc" as string]: brandTheme.accent }}
                aria-hidden="true"
              >
                <TrackBrandIcon slug={track.slug} className="h-7 w-7" />
              </span>
              <span className={s.pillBrand}>{track.badge}</span>
              <span className={s.pill}>
                {allTopics.length} {allTopics.length === 1 ? "módulo" : "módulos"}
              </span>
              <span className={s.pill}>{languageLabel}</span>
              <span className={s.pill}>Até {exercises.length * 25} XP</span>
            </div>

            <h1 className="text-2xl font-black leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
              {track.title}
            </h1>

            <p className={`${s.muted} max-w-2xl text-sm leading-relaxed sm:text-base`}>
              {overview?.headline ?? track.description}
            </p>

            <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5">
              {nextPending && (
                <Link href={`/trilha/${track.slug}/${nextPending.slug}`} className={`${s.btnBrand} w-full sm:w-auto`}>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {completedCount === 0
                      ? "Iniciar exercício 01"
                      : completedCount === exercises.length
                        ? "Revisar trilha"
                        : `Continuar (${nextPending.slug.toUpperCase()})`}
                  </span>
                </Link>
              )}

              <div className="flex flex-wrap items-center gap-2">
                {benchSpec && (
                  <a href="#bancada-trilha" className={`${s.btn} flex-1 sm:flex-none`}>
                    <Box className="h-4 w-4" aria-hidden="true" />
                    <span>Bancada 3D</span>
                  </a>
                )}

                {missionProject && (
                  <a href="#projeto-portfolio" className={`${s.btn} flex-1 sm:flex-none`}>
                    <Rocket className="h-4 w-4" aria-hidden="true" />
                    <span>Projeto de portfólio</span>
                    {projectSubmission && (
                      <CheckCircle2
                        className="h-3.5 w-3.5"
                        style={{ color: "var(--iso-ok-left)" }}
                        aria-hidden="true"
                      />
                    )}
                  </a>
                )}

                <a href="#prova-certificado" className={`${s.btn} flex-1 sm:flex-none`}>
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>Prova &amp; certificado</span>
                  {examUnlocked && (
                    <CheckCircle2
                      className="h-3.5 w-3.5"
                      style={{ color: "var(--iso-ok-left)" }}
                      aria-hidden="true"
                    />
                  )}
                </a>
              </div>
            </div>
          </div>

          {/* Card HUD Isométrico */}
          <div className={`${s.card} flex flex-col gap-4 p-5`}>
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0 space-y-1">
                <span className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.12em]`}>
                  Progresso na Trilha
                </span>
                <p className={`${s.mono} text-3xl font-extrabold tabular-nums tracking-tight`}>
                  <span style={{ color: pct === 100 ? "var(--iso-ok-left)" : "var(--iso-brand-left)" }}>
                    {pct}%
                  </span>
                  <span className={`${s.muted} ml-2 text-xs font-semibold`}>
                    ({completedCount}/{exercises.length})
                  </span>
                </p>
                <p className={`${s.muted} text-xs`}>
                  Cada bloco aceso na torre representa seu avanço prático real.
                </p>
              </div>
              <IsoTower done={completedCount} total={exercises.length} size="lg" />
            </div>

            <div
              className={s.meter}
              style={{
                ["--acc" as string]: pct === 100 ? "var(--iso-ok-left)" : brandTheme.accent,
              }}
              aria-hidden="true"
            >
              {Array.from({ length: 12 }, (_, idx) => (
                <span key={idx} data-on={idx < litMeterSegments ? "" : undefined} />
              ))}
            </div>

            <dl className={`grid grid-cols-2 gap-3 border-t border-b ${s.line} py-3 sm:grid-cols-4 sm:gap-2`}>
              {[
                { k: "Módulos", v: allTopics.length },
                { k: "Exercícios", v: exercises.length },
                { k: "Concluídos", v: completedCount, highlight: true },
                { k: "Progresso", v: `${pct}%`, highlight: true },
              ].map((stat) => (
                <div key={stat.k} className="min-w-0">
                  <dt className={`${s.mono} ${s.muted} truncate text-[9.5px] font-bold uppercase tracking-[0.1em]`}>
                    {stat.k}
                  </dt>
                  <dd
                    className={`${s.mono} mt-0.5 text-lg font-extrabold tabular-nums`}
                    style={
                      stat.highlight
                        ? { color: pct === 100 ? "var(--iso-ok-left)" : "var(--iso-brand-left)" }
                        : undefined
                    }
                  >
                    {stat.v}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex items-center justify-between gap-2 text-xs">
              {examUnlocked ? (
                <span
                  className={`${s.mono} inline-flex items-center gap-1.5 font-bold`}
                  style={{ color: "var(--iso-ok-left)" }}
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Prova liberada (meta de 80% atingida)
                </span>
              ) : (
                <span className={s.muted}>
                  Faltam <strong className="font-bold text-foreground">{remainingForExam}</strong>{" "}
                  {remainingForExam === 1 ? "exercício" : "exercícios"} para liberar a prova (80%)
                </span>
              )}
            </div>
          </div>
        </header>

        {/* ── 2. Bancada Isométrica Interativa da Trilha ─────────────────────── */}
        {benchSpec && (
          <section
            id="bancada-trilha"
            className="scroll-mt-20 space-y-4"
            aria-labelledby="bancada-trilha-heading"
          >
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="space-y-1.5">
                <span className={s.pillBrand}>Modelo Mental 3D</span>
                <h2 id="bancada-trilha-heading" className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Como os conceitos desta trilha funcionam por dentro
                </h2>
              </div>
              <span className={`${s.mono} ${s.muted} text-xs`}>
                Clique nas peças 3D ou navegue pelas {benchSpec.steps.length} etapas
              </span>
            </div>

            <TrackBenchDeck
              spec={benchSpec}
              trackSlug={track.slug}
              initialStep={activeStepFromProgress}
              activeStep={benchStep}
              onStepChange={(stepIdx) => setBenchStep(stepIdx)}
              selectedTopicId={selectedTopicId}
              onSelectTopicFilter={(tid) => handleSelectTopic(tid)}
            />
          </section>
        )}

        {/* ── 3. Resumo Estruturado do Curso (Overview) ──────────────────────── */}
        {overview && (
          <section
            aria-labelledby="track-overview-heading"
            className={`${s.card} space-y-6 p-5 sm:p-6`}
          >
            <div className={`flex flex-col gap-3 border-b ${s.line} pb-4 sm:flex-row sm:items-center sm:justify-between`}>
              <div className="flex min-w-0 flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:gap-2.5">
                <span className={`${s.pillBrand} shrink-0`}>Currículo</span>
                <h2 id="track-overview-heading" className="text-lg font-extrabold tracking-tight sm:text-xl">
                  O que você vai dominar nesta trilha
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className={s.pill}>Nível: {overview.level}</span>
                <span className={s.pill}>Pré-requisito: {overview.prerequisites}</span>
              </div>
            </div>

            <div className="space-y-3">
              <p className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.12em]`}>
                Competências &amp; entregas práticas
              </p>
              <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {overview.learnings.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed sm:text-sm">
                    <span className={`${s.navDot} ${s.navDotDone} mt-0.5`} aria-hidden="true">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${s.note} px-4 py-3`}>
              <p
                className={`${s.mono} flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em]`}
                style={{ color: "var(--iso-brand-left)" }}
              >
                <Briefcase className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Aplicação real no mercado
              </p>
              <p className="mt-1 text-xs leading-relaxed sm:text-sm">{overview.realWorldSummary}</p>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.12em]`}>
                  Atalho rápido por Missão (01..{String(allTopics.length).padStart(2, "0")})
                </span>
                {selectedTopicId !== "todos" && (
                  <button
                    type="button"
                    onClick={() => handleSelectTopic("todos")}
                    className={`${s.mono} cursor-pointer text-[11px] font-bold hover:underline`}
                    style={{ color: "var(--iso-brand-left)" }}
                  >
                    Mostrar todas as missões
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {allTopics.map(({ topic, total, completed }) => {
                  const isSelected = selectedTopicId === topic.id;
                  const topicDone = completed === total && total > 0;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectTopic(isSelected ? "todos" : topic.id)}
                      className={`${s.opt} ${
                        isSelected ? s.optOn : topicDone ? s.optOk : ""
                      } inline-flex max-w-full cursor-pointer items-center gap-1.5`}
                    >
                      <span className={`${s.mono} text-[11px] font-bold opacity-75`}>
                        {String(topic.order).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 truncate max-w-[180px] sm:max-w-[220px]">{topic.title}</span>
                      <span className={`${s.mono} ${s.muted} text-[10.5px] tabular-nums`}>
                        {completed}/{total}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* ── 4. Módulos, Torres Isométricas, Aulas Introdutórias & Exercícios ─ */}
        <section className="space-y-5" aria-labelledby="track-modules-heading">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1.5">
              <span className={s.pill}>Jornada Prática</span>
              <h2 id="track-modules-heading" className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Módulos e exercícios
              </h2>
            </div>

            {/* Alternador Grade de Módulos | Lista Contínua */}
            <div className="flex flex-wrap items-center gap-2">
              <div
                className="inline-flex items-center gap-1"
                role="group"
                aria-label="Modo de visualização dos módulos"
              >
                <button
                  type="button"
                  aria-pressed={layoutMode === "grade"}
                  onClick={() => setLayoutMode("grade")}
                  className={`${s.opt} ${layoutMode === "grade" ? s.optOn : ""} inline-flex cursor-pointer items-center gap-1.5`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Grade de Módulos</span>
                </button>
                <button
                  type="button"
                  aria-pressed={layoutMode === "lista"}
                  onClick={() => setLayoutMode("lista")}
                  className={`${s.opt} ${layoutMode === "lista" ? s.optOn : ""} inline-flex cursor-pointer items-center gap-1.5`}
                >
                  <List className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Lista Contínua</span>
                </button>
              </div>

              {layoutMode === "lista" && groupedTopics.length > 1 && (
                <button
                  type="button"
                  onClick={handleToggleAll}
                  aria-expanded={allVisibleExpanded}
                  className={`${s.opt} cursor-pointer`}
                >
                  {allVisibleExpanded ? "Recolher todos" : "Expandir todos"}
                </button>
              )}
            </div>
          </div>

          {/* Filtro horizontal por Missão */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1" role="group" aria-label="Filtrar por missão">
            <button
              type="button"
              aria-pressed={selectedTopicId === "todos"}
              onClick={() => handleSelectTopic("todos")}
              className={`${s.opt} ${selectedTopicId === "todos" ? s.optOn : ""} inline-flex shrink-0 cursor-pointer items-center gap-1.5`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Todas ({exercises.length})</span>
            </button>
            {allTopics.map(({ topic, total, completed }) => {
              const active = selectedTopicId === topic.id;
              const topicDone = completed === total && total > 0;
              return (
                <button
                  key={topic.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectTopic(active ? "todos" : topic.id)}
                  className={`${s.opt} ${
                    active ? s.optOn : topicDone ? s.optOk : ""
                  } inline-flex shrink-0 cursor-pointer items-center gap-1.5`}
                >
                  <span className={`${s.mono} text-[11px] opacity-75`}>
                    {String(topic.order).padStart(2, "0")}.
                  </span>
                  <span>{topic.title}</span>
                  <span className={`${s.mono} ${s.muted} text-[10.5px] tabular-nums`}>
                    ({completed}/{total})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Busca + SegmentedControl */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <Search
                className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${s.muted}`}
                aria-hidden="true"
              />
              <input
                type="search"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Filtrar por exercício, módulo ou aplicação prática..."
                aria-label="Filtrar exercícios da trilha"
                className={`w-full rounded-[10px] border ${s.line} bg-[var(--iso-paper)] py-2 pl-9 pr-9 text-xs text-foreground placeholder:text-[var(--iso-text-muted)] focus:outline-none focus:ring-2 focus:ring-brand/40 sm:text-sm`}
              />
              {busca && (
                <button
                  type="button"
                  onClick={() => setBusca("")}
                  aria-label="Limpar busca"
                  className={`absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 ${s.muted} hover:text-foreground cursor-pointer`}
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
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

          {/* Listagem de Módulos */}
          {groupedTopics.length === 0 ? (
            <State
              kind="empty"
              title="Nenhum exercício encontrado"
              description="Tente ajustar o termo de busca, a missão ou o filtro selecionado."
            />
          ) : layoutMode === "grade" ? (
            <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
              {groupedTopics.map(({ topic, items, totalInTopic, completedInTopic }) => {
                const topicDone = completedInTopic === totalInTopic && totalInTopic > 0;
                const isCurrentMission = !topicDone && activeTopicId === topic.id;
                const slidesSeen = Boolean(completedSlides[`${track.slug}:${topic.id}`]);
                const missionNumber = String(topic.order).padStart(2, "0");

                return (
                  <article
                    key={topic.id}
                    className={`${s.card} flex min-w-0 flex-col gap-4 p-5`}
                    style={
                      topicDone
                        ? {
                            borderColor:
                              "color-mix(in oklab, var(--iso-ok-left) 38%, var(--iso-line))",
                          }
                        : isCurrentMission
                          ? {
                              borderColor:
                                "color-mix(in oklab, var(--brand) 42%, var(--iso-line))",
                            }
                          : undefined
                    }
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.12em]`}>
                            MISSÃO {missionNumber} · {completedInTopic}/{totalInTopic}
                          </span>
                          {topicDone ? (
                            <span
                              className={s.pill}
                              style={{
                                color: "var(--iso-ok-left)",
                                borderColor: "color-mix(in oklab, var(--iso-ok-left) 35%, transparent)",
                                background: "color-mix(in oklab, var(--iso-ok-left) 12%, var(--iso-paper))",
                              }}
                            >
                              Concluída ✓
                            </span>
                          ) : isCurrentMission ? (
                            <span className={s.pillBrand}>Atual</span>
                          ) : null}
                        </div>
                        <h3 className="text-lg font-bold leading-snug tracking-tight">
                          {topic.title}
                        </h3>
                        <p className={`${s.muted} text-[13px] leading-relaxed`}>
                          {topic.subtitle}
                        </p>
                      </div>

                      <IsoTower done={completedInTopic} total={totalInTopic} size="sm" />
                    </div>

                    {renderIntroCard(topic, slidesSeen)}

                    <ul className="space-y-1">
                      {items.map((ex) => (
                        <li key={ex.slug}>{renderExerciseRow(ex, false)}</li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="space-y-4">
              {groupedTopics.map(({ topic, items, totalInTopic, completedInTopic }) => {
                const topicPct =
                  totalInTopic > 0 ? Math.round((completedInTopic / totalInTopic) * 100) : 0;
                const topicDone = completedInTopic === totalInTopic && totalInTopic > 0;
                const isCurrentMission = !topicDone && activeTopicId === topic.id;
                const isOpen = !closedTopics[topic.id];
                const slidesSeen = Boolean(completedSlides[`${track.slug}:${topic.id}`]);
                const missionNumber = String(topic.order).padStart(2, "0");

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
                    className={`${s.card} topic-accordion overflow-hidden transition-colors`}
                    style={
                      topicDone
                        ? {
                            borderColor:
                              "color-mix(in oklab, var(--iso-ok-left) 38%, var(--iso-line))",
                          }
                        : isCurrentMission
                          ? {
                              borderColor:
                                "color-mix(in oklab, var(--brand) 42%, var(--iso-line))",
                            }
                          : undefined
                    }
                  >
                    <summary className="flex cursor-pointer select-none flex-col gap-3 px-4 py-4 transition hover:bg-[color-mix(in_oklab,var(--brand)_4%,transparent)] sm:flex-row sm:items-center sm:justify-between sm:px-5">
                      <div className="flex min-w-0 items-center gap-3.5">
                        <ChevronDown
                          className={`topic-chevron h-4 w-4 shrink-0 ${s.muted}`}
                          aria-hidden="true"
                        />
                        <IsoTower done={completedInTopic} total={totalInTopic} size="sm" />
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.12em]`}>
                              MISSÃO {missionNumber} · {completedInTopic}/{totalInTopic}
                            </span>
                            {topicDone ? (
                              <span
                                className={s.pill}
                                style={{
                                  color: "var(--iso-ok-left)",
                                  borderColor: "color-mix(in oklab, var(--iso-ok-left) 35%, transparent)",
                                  background: "color-mix(in oklab, var(--iso-ok-left) 12%, var(--iso-paper))",
                                }}
                              >
                                Missão Concluída ✓
                              </span>
                            ) : isCurrentMission ? (
                              <span className={s.pillBrand}>Missão Atual</span>
                            ) : null}
                          </div>
                          <h3 className="text-base font-bold leading-snug tracking-tight sm:text-lg">
                            {topic.title}
                          </h3>
                          <p className={`${s.muted} text-xs leading-relaxed sm:text-[13px]`}>
                            {topic.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-3 pl-7 sm:pl-0">
                        <div className="hidden w-24 sm:block">
                          <div className={s.bar}>
                            <div
                              className={s.barFill}
                              style={{
                                width: `${topicPct}%`,
                                background: topicDone ? "var(--iso-ok-left)" : undefined,
                              }}
                            />
                          </div>
                        </div>
                        <span className={s.pill}>
                          {completedInTopic > 0
                            ? `${completedInTopic}/${totalInTopic} concluídos`
                            : `${totalInTopic} ex.`}
                        </span>
                      </div>
                    </summary>

                    <div className={`space-y-2 border-t ${s.line} p-3 sm:p-4`}>
                      {renderIntroCard(topic, slidesSeen)}
                      <ul className="space-y-1">
                        {items.map((ex) => (
                          <li key={ex.slug}>{renderExerciseRow(ex, true)}</li>
                        ))}
                      </ul>
                    </div>
                  </details>
                );
              })}
            </div>
          )}
        </section>

        {/* ── 5. Destino Final: Projeto de Portfólio & Prova / Certificado ──── */}
        <section
          aria-labelledby="track-final-heading"
          className="space-y-4 pt-2"
        >
          <div className="space-y-1.5">
            <span className={s.pill}>Consolidação</span>
            <h2 id="track-final-heading" className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Projeto de portfólio &amp; certificação
            </h2>
            <p className={`${s.muted} text-sm`}>
              Construa uma entrega real de portfólio e conquiste seu certificado verificável.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {/* Projeto de Portfólio */}
            {missionProject && (
              <article
                id="projeto-portfolio"
                className={`${s.card} scroll-mt-24 flex flex-col justify-between gap-4 p-5`}
                style={
                  projectSubmission
                    ? {
                        borderColor:
                          "color-mix(in oklab, var(--iso-ok-left) 42%, var(--iso-line))",
                      }
                    : undefined
                }
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={s.pillBrand}>Projeto de Portfólio</span>
                      <span className={`${s.mono} ${s.muted} text-[11px]`}>
                        {missionProject.difficulty} · ~{missionProject.estimatedHours}h
                      </span>
                    </div>

                    {projectSubmission ? (
                      <span
                        className={s.pill}
                        style={{
                          color: "var(--iso-ok-left)",
                          borderColor: "color-mix(in oklab, var(--iso-ok-left) 38%, transparent)",
                          background: "color-mix(in oklab, var(--iso-ok-left) 12%, var(--iso-paper))",
                        }}
                      >
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Entregue
                      </span>
                    ) : (
                      <span className={s.pill}>Capstone Real</span>
                    )}
                  </div>

                  <div className={`${s.stage} space-y-1.5 p-4`}>
                    <h3 className="text-base font-extrabold leading-snug tracking-tight sm:text-lg">
                      {missionProject.title}
                    </h3>
                    <p className={`${s.muted} text-xs leading-relaxed sm:text-[13px]`}>
                      {missionProject.subtitle}
                    </p>
                  </div>
                </div>

                <div className={`flex flex-wrap items-center justify-between gap-3 border-t ${s.line} pt-3`}>
                  <span className={`${s.mono} ${s.muted} text-[11px]`}>
                    {projectSubmission
                      ? `Entregue em ${new Date(projectSubmission.submittedAt).toLocaleDateString("pt-BR")}`
                      : `${missionProject.requirements.length} requisitos práticos p/ GitHub`}
                  </span>
                  <button
                    type="button"
                    onClick={() => setProjectModalOpen(true)}
                    className={`${projectSubmission ? s.btn : s.btnBrand} cursor-pointer text-xs`}
                  >
                    <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {projectSubmission ? "Ver Projeto Entregue" : "Abrir Projeto de Portfólio"}
                    </span>
                  </button>
                </div>
              </article>
            )}

            {/* Prova de Proficiência & Certificado */}
            <article
              id="prova-certificado"
              className={`${s.card} scroll-mt-24 flex flex-col justify-between gap-4 p-5`}
              style={
                examUnlocked
                  ? {
                      borderColor:
                        "color-mix(in oklab, var(--iso-ok-left) 42%, var(--iso-line))",
                    }
                  : undefined
              }
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={s.pillBrand}>Prova &amp; Certificado</span>

                  {examUnlocked ? (
                    <span
                      className={s.pill}
                      style={{
                        color: "var(--iso-ok-left)",
                        borderColor: "color-mix(in oklab, var(--iso-ok-left) 38%, transparent)",
                        background: "color-mix(in oklab, var(--iso-ok-left) 12%, var(--iso-paper))",
                      }}
                    >
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Desbloqueada
                    </span>
                  ) : (
                    <span className={s.pill}>
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      {pct}% / 80%
                    </span>
                  )}
                </div>

                <div className={`${s.stage} space-y-3 p-4`}>
                  <div className="space-y-1">
                    <h3 className="text-base font-extrabold leading-snug tracking-tight sm:text-lg">
                      Avaliação Oficial · {track.title}
                    </h3>
                    <p className={`${s.muted} text-xs leading-relaxed sm:text-[13px]`}>
                      {examUnlocked
                        ? "Você já atingiu 80% ou mais dos exercícios! Realize a prova prática para emitir seu certificado verificável."
                        : `Conclua mais ${remainingForExam} ${
                            remainingForExam === 1 ? "exercício" : "exercícios"
                          } para atingir 80% da trilha e liberar a emissão do certificado.`}
                    </p>
                  </div>

                  <div className={s.bar}>
                    <div
                      className={s.barFill}
                      style={{
                        width: `${examProgressPct}%`,
                        background: examUnlocked ? "var(--iso-ok-left)" : undefined,
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className={`flex flex-wrap items-center justify-between gap-3 border-t ${s.line} pt-3`}>
                <span className={`${s.mono} ${s.muted} text-[11px] tabular-nums`}>
                  {completedCount}/{examUnlockTarget} exercícios p/ desbloqueio (80%)
                </span>
                <Link
                  href={`/trilha/${track.slug}/prova`}
                  className={`${examUnlocked ? s.btnBrand : s.btn} text-xs`}
                >
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>Fazer Prova &amp; Certificado</span>
                </Link>
              </div>
            </article>
          </div>
        </section>

        {missionProject && (
          <MissionProjectModal
            project={missionProject}
            isOpen={projectModalOpen}
            onClose={() => setProjectModalOpen(false)}
            onSubmitted={(sub) => setProjectSubmission(sub)}
          />
        )}
      </main>
    </div>
  );
}
