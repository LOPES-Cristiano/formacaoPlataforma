"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Award,
  Braces,
  CheckCircle2,
  Coffee,
  Compass,
  Database,
  Flame,
  GitBranch,
  Globe,
  Layers,
  Layout,
  Map as MapIcon,
  Network,
  Play,
  RotateCcw,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { Badge, Button, KpiCarousel, Progress } from "lopes-ui";
import type { TrackMeta } from "@/lib/tracks";
import { usePlatform } from "@/context/PlatformContext";
import {
  computeStudyStreak,
  getLevelInfo,
  TRACK_TOTALS,
} from "@/lib/gamification";
import {
  getCareerById,
  getSavedCareer,
  saveCareer,
  type CareerPathId,
} from "@/lib/careers";
import { TechTerminalArt } from "@/components/TechTerminalArt";
import { SpotlightCard } from "@/components/tech/SpotlightCard";
import { TechBentoSection } from "@/components/tech/TechBentoSection";
import { HomeDashboardSection } from "@/components/HomeDashboardSection";

const TRACK_ICONS: Record<string, typeof Coffee> = {
  introducao: Compass,
  "git-github": GitBranch,
  "http-apis": Globe,
  "spring-boot": Server,
  "react-nextjs": Layers,
  java: Coffee,
  js: Braces,
  "html-css": Layout,
  web: Globe,
  mysql: Database,
  postgresql: Database,
  oracle: Database,
  "linux-terminal": Terminal,
  devops: Server,
  seguranca: ShieldCheck,
  "system-design": Network,
};

const TRACK_TAGS: Record<string, string[]> = {
  introducao: ["Sem código", "Computador", "HTTP & Redes", "Lógica"],
  "git-github": ["Commits", "Branches", "Conflitos", "Pull Request"],
  "http-apis": ["REST", "Status HTTP", "JWT & CORS", "OpenAPI"],
  "spring-boot": ["IoC/DI", "Records", "Transações", "RBAC"],
  "react-nextjs": ["TypeScript", "Hooks", "App Router", "Dashboard"],
  java: ["JDK 25", "POO", "Streams", "Records"],
  js: ["Node.js", "Arrays", "Async/Await", "Funções"],
  "html-css": ["Semântica", "Flexbox", "CSS Grid", "Animações"],
  web: ["DOM", "Eventos", "LocalStorage", "Mini-Apps"],
  mysql: ["SELECT & JOIN", "GROUP BY", "Índices", "Procedures"],
  postgresql: ["ILIKE & JSONB", "CTEs", "Window Fn", "MVCC"],
  oracle: ["DUAL & NVL", "ROWNUM", "Sequences", "PL/SQL"],
  "linux-terminal": ["Bash", "Pipes & Grep", "Automação", "Scripting"],
  devops: ["Docker", "CI/CD", "Kubernetes", "Observabilidade"],
  seguranca: ["OWASP", "LGPD", "RBAC & JWT", "Blue Team"],
  "system-design": ["Load Balancing", "Cache & CDN", "Sharding", "Simulador Visual"],
};

export function TracksGrid({ tracks }: { tracks: TrackMeta[] }) {
  const { xp, progressMap, getTrackCompletedCount } = usePlatform();
  const [selectedCareer, setSelectedCareer] = useState<CareerPathId>("todas");

  useEffect(() => {
    setSelectedCareer(getSavedCareer());
  }, []);

  const handleCareerChange = (careerId: CareerPathId) => {
    setSelectedCareer(careerId);
    saveCareer(careerId);
  };

  const levelInfo = getLevelInfo(xp);
  const streak = computeStudyStreak(Object.values(progressMap));

  const totalExercises = Object.values(TRACK_TOTALS).reduce((acc, n) => acc + n, 0);
  const completedItems = Object.values(progressMap).filter((p) => p.situacao === "concluido");
  const completedAll = completedItems.length;
  const overallPct = Math.round((completedAll / totalExercises) * 100);

  const todayIsoPrefix = new Date().toISOString().slice(0, 10);
  const completedToday = completedItems.filter((p) =>
    (p.data_conclusao ?? "").startsWith(todayIsoPrefix)
  ).length;
  const dailyGoalPct = Math.min(100, Math.round((completedToday / 3) * 100));

  // Descobre o último exercício em andamento ou sugere Java ex01
  const inProgressItem = Object.values(progressMap).find(
    (p) => p.situacao === "em_andamento"
  );
  const continueHref = inProgressItem
    ? `/trilha/${inProgressItem.trilha_slug}/${inProgressItem.exercicio_slug}`
    : "/trilha/java/ex01";

  const activeCareer = getCareerById(selectedCareer);
  const isCareerFiltered = selectedCareer !== "todas";
  const trackBySlug = new Map(tracks.map((track) => [track.slug, track]));
  const displayedTracks: TrackMeta[] = isCareerFiltered
    ? activeCareer.trackSlugs
        .map((slug) => trackBySlug.get(slug))
        .filter((track): track is TrackMeta => Boolean(track))
    : tracks;

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-[var(--shadow-card)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand/10 blur-3xl"
        />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Aprenda programação escrevendo código de verdade.
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              Sem enrolação: instruções diretas ao ponto, execução instantânea de{" "}
              <strong className="font-semibold text-foreground">Java 25</strong>,{" "}
              <strong className="font-semibold text-foreground">JavaScript</strong>,{" "}
              <strong className="font-semibold text-foreground">HTML/CSS/Web</strong>,{" "}
              <strong className="font-semibold text-foreground">Linux/Bash</strong>,{" "}
              <strong className="font-semibold text-foreground">DevOps</strong> e{" "}
              <strong className="font-semibold text-foreground">Segurança</strong> direto no
              celular ou computador, com sistema de XP e soluções da comunidade.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link href={continueHref}>
                <Button
                  variant="brand"
                  size="md"
                  leftIcon={<Play className="h-4 w-4" />}
                >
                  {completedAll > 0 || inProgressItem
                    ? "Continuar estudando"
                    : "Começar agora"}
                </Button>
              </Link>
              <Link href="/roadmap">
                <Button
                  variant="outline"
                  size="md"
                  leftIcon={<MapIcon className="h-4 w-4" />}
                >
                  Mapa de Estudos
                </Button>
              </Link>
              <Link href="/playground">
                <Button
                  variant="ghost"
                  size="md"
                  leftIcon={<Terminal className="h-4 w-4" />}
                >
                  Playground Livre
                </Button>
              </Link>
            </div>
          </div>

          {/* Animated ASCII / Terminal Tech Art (Desktop xl+) */}
          <TechTerminalArt />

          {/* Personal Progress Summary Card */}
          <div className="w-full lg:w-72 shrink-0 rounded-xl border border-border bg-surface-muted/60 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Sua Evolução
              </span>
              <Badge variant="primary" className="px-2.5 py-0.5 text-xs">
                Nv. {levelInfo.level} · {levelInfo.title}
              </Badge>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-extrabold tabular-nums text-foreground">
                {xp} XP
              </span>
              <span className="text-xs text-muted-foreground tabular-nums">
                {completedAll}/{totalExercises} concluídos
              </span>
            </div>
            <Progress value={overallPct} size="sm" tone="primary" />
            <div className="pt-2 border-t border-border space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                  <Flame
                    className={
                      streak.studiedToday
                        ? "h-3.5 w-3.5 text-amber-500 fill-amber-500"
                        : "h-3.5 w-3.5 text-amber-500"
                    }
                  />
                  Meta Diária
                </span>
                <span className="tabular-nums text-muted-foreground">
                  {Math.min(3, completedToday)}/3 hoje ·{" "}
                  <strong className="font-semibold text-foreground">
                    {streak.currentStreak}d
                  </strong>{" "}
                  ofensiva
                </span>
              </div>
              <Progress
                value={dailyGoalPct}
                size="sm"
                tone={dailyGoalPct === 100 ? "success" : "warning"}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Painel de Retorno, Carreira Alvo e Ofensiva */}
      <HomeDashboardSection
        tracks={tracks}
        selectedCareer={selectedCareer}
        onCareerChange={handleCareerChange}
      />

      {/* Mobile-First KPI Carousel (Lopes UI) */}
      <section aria-label="Indicadores da plataforma">
        <KpiCarousel
          desktopColumns={4}
          mobileCardWidth="half"
          items={[
            {
              id: "kpi-exercicios",
              title: "Desafios Práticos",
              numericValue: totalExercises,
              numberFormat: "integer",
            },
            {
              id: "kpi-concluidos",
              title: "Seus Concluídos",
              numericValue: completedAll,
              numberFormat: "integer",
            },
            {
              id: "kpi-xp",
              title: "XP Acumulado",
              numericValue: xp,
              numberFormat: "integer",
              suffix: " XP",
            },
            {
              id: "kpi-progresso",
              title: "Conclusão Geral",
              numericValue: overallPct,
              numberFormat: "percent",
              decimals: 0,
            },
          ]}
        />
      </section>

      {/* Tech Bento Grid (Architecture, Live Telemetry & Dev Shortcuts) */}
      <TechBentoSection />

      {/* Tracks Section */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                {isCareerFiltered
                  ? `Trilhas · ${activeCareer.title}`
                  : "Trilhas de Formação"}
              </h2>
              {isCareerFiltered && (
                <Badge variant="primary" className="text-[11px]">
                  {displayedTracks.length} etapas ordenadas
                </Badge>
              )}
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {isCareerFiltered
                ? "Siga a ordem recomendada de etapas abaixo para conquistar seu objetivo."
                : "Escolha uma tecnologia e avance exercício por exercício no seu ritmo."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {isCareerFiltered && (
              <Button
                variant="outline"
                size="sm"
                leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                onClick={() => handleCareerChange("todas")}
              >
                Ver todas as trilhas
              </Button>
            )}
            <Link
              href="/diagnostico"
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
            >
              Fazer avaliação diagnóstica
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/comunidade"
              className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-brand hover:underline"
            >
              Ver resoluções da comunidade
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {displayedTracks.map((track, i) => {
            const total = TRACK_TOTALS[track.slug] ?? 20;
            const done = getTrackCompletedCount(track.slug);
            const pct = Math.min(100, Math.round((done / total) * 100));
            const Icon = TRACK_ICONS[track.slug] ?? Terminal;
            const tags = TRACK_TAGS[track.slug] ?? [];
            const examReady = pct >= 80;

            return (
              <motion.div
                key={track.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.06, ease: "easeOut" }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.99 }}
              >
                <SpotlightCard className="group h-full rounded-2xl p-5 sm:p-6 hover:border-brand transition-colors">
                  <div className="flex h-full flex-col justify-between gap-4">
                    <Link
                      href={`/trilha/${track.slug}`}
                      className="flex flex-1 flex-col justify-between gap-5 focus:outline-none"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="tech-spring-hover flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand-soft-foreground border border-brand-border group-hover:scale-105 group-hover:-rotate-3">
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            {isCareerFiltered && (
                              <Badge
                                variant="primary"
                                className="px-2.5 py-1 text-xs font-semibold"
                              >
                                Etapa {i + 1}
                              </Badge>
                            )}
                            <Badge
                              variant="neutral"
                              className="px-2.5 py-1 text-xs font-medium"
                            >
                              {track.badge}
                            </Badge>
                            {track.prerequisites && track.prerequisites.length > 0 && (
                              <Badge
                                variant="neutral"
                                className="px-2 py-0.5 text-[10px] font-medium"
                              >
                                Pré-req: {track.prerequisites.join(", ")}
                              </Badge>
                            )}
                          </div>
                          <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand" />
                        </div>

                        <div>
                          <h3 className="text-base sm:text-lg font-bold text-foreground">
                            {track.title}
                          </h3>
                          <p className="mt-1 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                            {track.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-border bg-surface-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5 pt-3 border-t border-border">
                        <div className="flex items-center justify-between text-xs">
                          <span className="inline-flex items-center gap-1 font-medium text-muted-foreground">
                            {pct === 100 && (
                              <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                            )}
                            {done} de {total} concluídos
                          </span>
                          <span className="font-semibold tabular-nums text-foreground">
                            {pct}%
                          </span>
                        </div>
                        <Progress
                          value={pct}
                          size="sm"
                          tone={pct === 100 ? "success" : "primary"}
                        />
                      </div>
                    </Link>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/60 text-[11px]">
                      <span className="text-muted-foreground">
                        {examReady
                          ? "Pronto para certificação"
                          : "Avaliação prática disponível"}
                      </span>
                      <Link
                        href={`/trilha/${track.slug}/prova`}
                        className={[
                          "inline-flex items-center gap-1 font-semibold hover:underline",
                          examReady ? "text-success" : "text-brand",
                        ].join(" ")}
                      >
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        Prova &amp; Certificado
                      </Link>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
