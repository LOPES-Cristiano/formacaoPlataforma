"use client";

import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Compass,
  Flame,
  Play,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import { Badge, Button, Progress } from "lopes-ui";
import { usePlatform } from "@/context/PlatformContext";
import { computeStudyStreak, TRACK_TOTALS } from "@/lib/gamification";
import {
  CAREER_PATHS,
  getCareerById,
  saveCareer,
  type CareerPathId,
} from "@/lib/careers";
import type { TrackMeta } from "@/lib/track-meta";

interface HomeDashboardSectionProps {
  tracks: TrackMeta[];
  selectedCareer: CareerPathId;
  onCareerChange: (careerId: CareerPathId) => void;
}

export function HomeDashboardSection({
  tracks,
  selectedCareer,
  onCareerChange,
}: HomeDashboardSectionProps) {
  const { progressMap, xp, getTrackCompletedCount } = usePlatform();

  const activeCareer = getCareerById(selectedCareer);
  const streak = computeStudyStreak(Object.values(progressMap));

  const trackBySlug = new Map(tracks.map((track) => [track.slug, track]));

  // Progresso acumulado dentro da carreira selecionada
  const careerTotal = activeCareer.trackSlugs.reduce(
    (acc, slug) => acc + (TRACK_TOTALS[slug] ?? 20),
    0
  );
  const careerDone = activeCareer.trackSlugs.reduce(
    (acc, slug) => acc + getTrackCompletedCount(slug),
    0
  );
  const careerPct =
    careerTotal > 0 ? Math.min(100, Math.round((careerDone / careerTotal) * 100)) : 0;

  // Próximo passo inteligente dentro da carreira alvo
  const careerSlugSet = new Set<string>(activeCareer.trackSlugs);
  const allInProgress = Object.values(progressMap).filter(
    (item) => item.situacao === "em_andamento"
  );
  const careerInProgress =
    allInProgress.find((item) => careerSlugSet.has(item.trilha_slug)) ??
    (selectedCareer === "todas" ? allInProgress[0] : undefined);

  const nextTrackSlug = activeCareer.trackSlugs.find((slug) => {
    const total = TRACK_TOTALS[slug] ?? 20;
    return getTrackCompletedCount(slug) < total;
  });
  const nextTrack = nextTrackSlug ? trackBySlug.get(nextTrackSlug) : undefined;
  const nextTrackIndex = nextTrackSlug
    ? activeCareer.trackSlugs.indexOf(nextTrackSlug)
    : -1;

  let nextStepLabel = "Próximo passo recomendado";
  let nextStepTitle = "Comece sua formação prática";
  let nextStepDescription =
    "Resolva o primeiro exercício e ganhe seus primeiros 25 XP.";
  let nextStepHref = "/trilha/java/ex01";
  let nextStepCta = "Começar agora";

  if (careerInProgress) {
    const trackMeta = trackBySlug.get(careerInProgress.trilha_slug as TrackMeta["slug"]);
    nextStepLabel = "Continue de onde parou";
    nextStepTitle = `${trackMeta?.title ?? careerInProgress.trilha_slug} · ${careerInProgress.exercicio_slug.toUpperCase()}`;
    nextStepDescription =
      "Você já iniciou este exercício. Retome agora para garantir seus +25 XP e avançar na carreira.";
    nextStepHref = `/trilha/${careerInProgress.trilha_slug}/${careerInProgress.exercicio_slug}`;
    nextStepCta = "Retomar exercício";
  } else if (nextTrack) {
    const doneInTrack = getTrackCompletedCount(nextTrack.slug);
    const totalInTrack = TRACK_TOTALS[nextTrack.slug] ?? 20;
    const stepPrefix =
      selectedCareer !== "todas" && nextTrackIndex >= 0
        ? `Etapa ${nextTrackIndex + 1} · `
        : "";
    nextStepLabel =
      doneInTrack > 0 ? "Continue sua trilha atual" : "Próxima trilha da carreira";
    nextStepTitle = `${stepPrefix}${nextTrack.title}`;
    nextStepDescription =
      doneInTrack > 0
        ? `Você concluiu ${doneInTrack} de ${totalInTrack} exercícios nesta trilha. Continue evoluindo.`
        : nextTrack.description;
    nextStepHref =
      doneInTrack === 0 ? `/trilha/${nextTrack.slug}/ex01` : `/trilha/${nextTrack.slug}`;
    nextStepCta = doneInTrack === 0 ? "Iniciar trilha" : "Abrir trilha";
  } else if (activeCareer.trackSlugs.length > 0) {
    const firstSlug = activeCareer.trackSlugs[0];
    nextStepLabel = "Carreira concluída";
    nextStepTitle = `${activeCareer.title} 100% completa!`;
    nextStepDescription =
      "Parabéns! Faça a prova prática para emitir seu certificado ou explore outra carreira.";
    nextStepHref = `/trilha/${firstSlug}/prova`;
    nextStepCta = "Fazer prova & certificado";
  }

  // Últimos 7 dias de atividade para indicador visual da ofensiva
  const last7Days = Array.from({ length: 7 }, (_, idx) => {
    const date = new Date();
    date.setUTCDate(date.getUTCDate() - (6 - idx));
    const iso = date.toISOString().slice(0, 10);
    const count = streak.dailyCounts[iso] ?? 0;
    const weekday = date.toLocaleDateString("pt-BR", {
      weekday: "short",
      timeZone: "UTC",
    });
    return {
      iso,
      label: weekday.slice(0, 1).toUpperCase(),
      active: count > 0,
      count,
      isToday: idx === 6,
    };
  });

  const handleSelectCareer = (id: CareerPathId) => {
    saveCareer(id);
    onCareerChange(id);
  };

  return (
    <section
      aria-label="Painel de Carreira e Ofensiva"
      className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-[var(--shadow-card)] space-y-5"
    >
      {/* Cabeçalho + Seletor de Carreira Alvo */}
      <div className="space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft text-brand-soft-foreground border border-brand-border">
              <Compass className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-foreground">
                Carreira Alvo &amp; Retorno Rápido
              </h2>
              <p className="text-xs text-muted-foreground">
                Escolha seu objetivo profissional para ordenar as trilhas e guiar o próximo passo.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-muted px-2.5 py-1 font-medium tabular-nums">
              <Clock className="h-3.5 w-3.5 text-brand" aria-hidden="true" />~
              {activeCareer.estimatedHours}h estimadas
            </span>
            <Badge variant="neutral" className="text-[11px]">
              {xp} XP total
            </Badge>
          </div>
        </div>

        {/* Pill buttons de Carreira */}
        <div
          role="tablist"
          aria-label="Selecionar carreira alvo"
          className="flex flex-wrap gap-2"
        >
          {CAREER_PATHS.map((career) => {
            const isSelected = career.id === selectedCareer;
            return (
              <button
                key={career.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectCareer(career.id)}
                className={[
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                  isSelected
                    ? "border-brand bg-brand text-white shadow-sm"
                    : "border-border bg-surface-muted/70 text-foreground hover:border-brand/50 hover:bg-surface-muted",
                ].join(" ")}
              >
                <span>{career.title}</span>
                <span
                  className={[
                    "rounded-full px-1.5 py-0.5 text-[10px] font-medium",
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-card text-muted-foreground",
                  ].join(" ")}
                >
                  {career.trackSlugs.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Resumo e progresso da carreira selecionada */}
        <div className="rounded-xl border border-border bg-surface-muted/40 p-3.5 sm:p-4 space-y-2.5">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-foreground">
                {activeCareer.targetRole}
              </span>
              <Badge variant="primary" className="text-[11px]">
                {activeCareer.badge}
              </Badge>
            </div>
            <span className="text-xs font-semibold tabular-nums text-foreground">
              {careerPct}% concluído{" "}
              <span className="font-normal text-muted-foreground">
                ({careerDone}/{careerTotal} exercícios)
              </span>
            </span>
          </div>
          <p className="text-xs text-muted-foreground">{activeCareer.subtitle}</p>
          <Progress
            value={careerPct}
            size="sm"
            tone={careerPct === 100 ? "success" : "primary"}
          />
        </div>
      </div>

      {/* Grid inferior: Ofensiva Diária + Próximo Passo Recomendado */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Card de Ofensiva (Streak) */}
        <div className="lg:col-span-5 rounded-xl border border-border bg-surface-muted/40 p-4 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <Flame
                  className={
                    streak.studiedToday
                      ? "h-3.5 w-3.5 text-amber-500 fill-amber-500"
                      : "h-3.5 w-3.5 text-muted-foreground"
                  }
                  aria-hidden="true"
                />
                Ofensiva Diária
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold tabular-nums text-foreground">
                  {streak.currentStreak}{" "}
                  {streak.currentStreak === 1 ? "dia seguido" : "dias seguidos"}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                {streak.studiedToday
                  ? "Você já estudou hoje! Ofensiva garantida."
                  : "Conclua 1 exercício hoje para ativar ou manter sua ofensiva."}
              </p>
            </div>

            <div className="shrink-0 rounded-lg border border-border bg-card px-2.5 py-1.5 text-right">
              <div className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                <Trophy className="h-3 w-3 text-amber-500" aria-hidden="true" />
                Recorde
              </div>
              <div className="text-sm font-bold tabular-nums text-foreground">
                {streak.longestStreak} {streak.longestStreak === 1 ? "dia" : "dias"}
              </div>
            </div>
          </div>

          {/* Mini calendário dos últimos 7 dias */}
          <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-border">
            {last7Days.map((day) => (
              <div
                key={day.iso}
                title={`${day.iso}: ${day.count} concluído(s)`}
                className="flex flex-1 flex-col items-center gap-1"
              >
                <span
                  className={[
                    "flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold transition-colors",
                    day.active
                      ? "bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/40"
                      : day.isToday
                        ? "border border-dashed border-brand/60 text-brand bg-card"
                        : "bg-card border border-border text-muted-foreground",
                  ].join(" ")}
                >
                  {day.active ? (
                    <Flame className="h-3 w-3 fill-amber-500 text-amber-500" />
                  ) : (
                    day.label
                  )}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {day.isToday ? "Hoje" : day.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Card de Próximo Passo Recomendado */}
        <div className="lg:col-span-7 rounded-xl border border-brand-border bg-brand-soft/30 p-4 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-brand">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {nextStepLabel}
              </span>
              <Badge variant="primary" className="text-[11px]">
                {activeCareer.title}
              </Badge>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-foreground">
              {nextStepTitle}
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
              {nextStepDescription}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Link href={nextStepHref}>
              <Button
                variant="brand"
                size="sm"
                leftIcon={<Play className="h-3.5 w-3.5" />}
                rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              >
                {nextStepCta}
              </Button>
            </Link>
            <Link href="/desafios">
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Zap className="h-3.5 w-3.5 text-amber-500" />}
              >
                Reforço de 3 min
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
