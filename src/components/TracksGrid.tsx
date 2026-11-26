"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  Play,
  RotateCcw,
  Target,
} from "lucide-react";
import { Badge, Button, Progress } from "lopes-ui";
import type { TrackMeta } from "@/lib/tracks";
import { usePlatform } from "@/context/PlatformContext";
import {
  computeStudyStreak,
  getLevelInfo,
  TRACK_TOTALS,
} from "@/lib/gamification";
import {
  CAREER_PATHS,
  getCareerById,
  getSavedCareer,
  saveCareer,
  type CareerPathId,
} from "@/lib/careers";
import { HomeHero } from "@/components/home/HomeHero";
import { TechMarquee } from "@/components/home/TechMarquee";
import { HomeBento } from "@/components/home/HomeBento";
import {
  TrackBrandIcon,
  getTrackBrandTheme,
} from "@/components/tech/TrackBrandIcon";

export const TRACK_TAGS: Record<string, string[]> = {
  introducao: ["Sem código", "Computador", "HTTP & Redes", "Lógica"],
  "git-github": ["Commits", "Branches", "Conflitos", "Pull Request"],
  "http-apis": ["REST", "Status HTTP", "JWT & CORS", "OpenAPI"],
  "spring-boot": ["IoC/DI", "Records", "Transações", "RBAC"],
  "react-nextjs": ["TypeScript", "Hooks", "App Router", "Dashboard"],
  java: ["JDK 25", "POO", "Streams", "Records"],
  js: ["Node.js", "Arrays", "Async/Await", "Funções"],
  "html-css": ["Semântica", "Flexbox", "CSS Grid", "Animações"],
  "css-avancado": ["Shorthands", "Nesting & :has()", "3D & Sombras", "Animações 60fps"],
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
    : "/trilha/introducao/ex01";

  const activeCareer = getCareerById(selectedCareer);
  const isCareerFiltered = selectedCareer !== "todas";
  const trackBySlug = new Map(tracks.map((track) => [track.slug, track]));
  const displayedTracks: TrackMeta[] = isCareerFiltered
    ? activeCareer.trackSlugs
        .map((slug) => trackBySlug.get(slug))
        .filter((track): track is TrackMeta => Boolean(track))
    : tracks;

  return (
    <div className="mx-auto w-full max-w-[1480px] space-y-14 sm:space-y-16">
      <HomeHero
        tracksCount={tracks.length}
        totalExercises={totalExercises}
        continueHref={continueHref}
        hasProgress={completedAll > 0 || Boolean(inProgressItem)}
        xp={xp}
        level={levelInfo.level}
        levelTitle={levelInfo.title}
        completedAll={completedAll}
        overallPct={overallPct}
        streakDays={streak.currentStreak}
        studiedToday={streak.studiedToday}
        completedToday={completedToday}
        dailyGoalPct={dailyGoalPct}
      />

      <TechMarquee tracks={tracks} />

      <HomeBento />

      {/* Trilhas de Formação com Filtro de Carreira Integrado */}
      <section id="trilhas" className="scroll-mt-24 space-y-5">
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                  {isCareerFiltered
                    ? `Trilhas · ${activeCareer.title}`
                    : "Trilhas de Formação"}
                </h2>
                <span className="rounded border border-border bg-surface-muted px-2 py-0.5 font-mono text-[11px] font-semibold text-muted-foreground">
                  {displayedTracks.length} {displayedTracks.length === 1 ? "trilha" : "trilhas"}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {isCareerFiltered
                  ? `${activeCareer.subtitle} (~${activeCareer.estimatedHours}h estimadas)`
                  : "Filtre por objetivo de carreira ou escolha qualquer tecnologia abaixo."}
              </p>
            </div>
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
          </div>

          {/* Pills compactas de filtro por carreira */}
          <div className="flex flex-wrap items-center gap-1.5">
            {CAREER_PATHS.map((career) => {
              const active = career.id === selectedCareer;
              return (
                <button
                  key={career.id}
                  type="button"
                  onClick={() => handleCareerChange(career.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? "border-brand bg-brand text-brand-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-brand/50 hover:text-foreground"
                  }`}
                >
                  <span>{career.title}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      active ? "opacity-85" : "text-muted-foreground/70"
                    }`}
                  >
                    {career.trackSlugs.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {displayedTracks.map((track, i) => {
            const total = TRACK_TOTALS[track.slug] ?? 20;
            const done = getTrackCompletedCount(track.slug);
            const pct = Math.min(100, Math.round((done / total) * 100));
            const tags = (TRACK_TAGS[track.slug] ?? []).slice(0, 3);
            const examReady = pct >= 80;
            const brand = getTrackBrandTheme(track.slug);

            return (
              <motion.div
                key={track.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: Math.min(i * 0.03, 0.3), ease: "easeOut" }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
              >
                <div
                  className="gb group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border border-t-2 bg-card/85 p-5 shadow-2xs backdrop-blur transition-all hover:shadow-[var(--shadow-floating)]"
                  style={{
                    borderTopColor: brand.accent,
                    backgroundImage: `linear-gradient(145deg, ${brand.accent}0f 0%, transparent 52%)`,
                  }}
                >
                  {/* Marca d'água sutil do ícone oficial no fundo */}
                  <div
                    className="pointer-events-none absolute -bottom-3 -right-3 opacity-[0.055] transition-transform duration-300 group-hover:scale-110 group-hover:opacity-[0.09]"
                    aria-hidden="true"
                  >
                    <TrackBrandIcon slug={track.slug} className="h-24 w-24" />
                  </div>

                  <Link
                    href={`/trilha/${track.slug}`}
                    className="relative z-10 flex flex-1 flex-col gap-3 focus:outline-none"
                  >
                    {/* Topo: Logo oficial + contagem em pill */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-card shadow-2xs"
                          style={{ borderColor: `${brand.accent}45` }}
                        >
                          <TrackBrandIcon slug={track.slug} className="h-5 w-5" />
                        </span>
                        {isCareerFiltered && (
                          <span
                            className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold"
                            style={{
                              backgroundColor: `${brand.accent}18`,
                              color: brand.accent,
                            }}
                          >
                            ETAPA {i + 1}
                          </span>
                        )}
                      </div>

                      <span className="rounded-md border border-border bg-surface-muted/80 px-2 py-0.5 font-mono text-[11px] font-semibold text-muted-foreground">
                        {track.badge}
                      </span>
                    </div>

                    {/* Título + descrição enxuta */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="truncate text-[15px] font-extrabold tracking-tight text-foreground group-hover:text-brand transition-colors">
                          {track.title}
                        </h3>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand" />
                      </div>
                      <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {track.description}
                      </p>
                    </div>

                    {/* Palavras-chave limpas separadas por ponto */}
                    <p className="truncate text-[11px] font-medium text-muted-foreground/85">
                      {tags.join(" · ")}
                      {track.prerequisites && track.prerequisites.length > 0
                        ? ` · Pré-req: ${track.prerequisites.join(", ")}`
                        : ""}
                    </p>
                  </Link>

                  {/* Rodapé com barra de progresso na cor da tech + pill Prova */}
                  <div className="relative z-10 mt-3.5 space-y-2 border-t border-border/70 pt-3">
                    <div className="h-1.5 w-full overflow-hidden rounded-sm bg-surface-muted">
                      <div
                        className="h-full rounded-sm transition-all duration-300"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: pct === 100 ? "#10b981" : brand.accent,
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="inline-flex items-center gap-1 font-mono font-medium text-muted-foreground tabular-nums">
                        {pct === 100 && (
                          <CheckCircle2 className="h-3 w-3 text-success" />
                        )}
                        {done}/{total} · {pct}%
                      </span>
                      <Link
                        href={`/trilha/${track.slug}/prova`}
                        className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-semibold transition hover:opacity-85"
                        style={{
                          backgroundColor: examReady ? "#10b98118" : `${brand.accent}15`,
                          color: examReady ? "#10b981" : brand.accent,
                        }}
                      >
                        <Award className="h-3 w-3" aria-hidden="true" />
                        Prova
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}