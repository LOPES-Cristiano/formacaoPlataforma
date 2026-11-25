"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Award, Crown, LogIn, Sparkles, Trophy, Users } from "lucide-react";
import { Avatar, Button, Skeleton } from "lopes-ui";
import { usePlatform } from "@/context/PlatformContext";
import { getLevelInfo, LEVELS } from "@/lib/gamification";
import { PageHeader } from "@/components/tech/PageHeader";
import { Pill } from "@/components/tech/Pill";

interface RankingEntry {
  posicao: number;
  id: string;
  nome: string;
  github_usuario: string | null;
  avatar_url: string | null;
  xp: number;
  exercicios_concluidos: number;
}

const PODIUM_STYLES = {
  1: {
    height: "h-44 sm:h-48",
    ring: "ring-amber-400/70",
    glow: "shadow-[0_0_60px_-10px_rgba(251,191,36,0.55)]",
    badge: "bg-amber-400 text-amber-950",
    label: "1º",
  },
  2: {
    height: "h-32 sm:h-36",
    ring: "ring-slate-300/70",
    glow: "shadow-[0_0_40px_-12px_rgba(148,163,184,0.5)]",
    badge: "bg-slate-300 text-slate-900",
    label: "2º",
  },
  3: {
    height: "h-20 sm:h-24",
    ring: "ring-orange-400/70",
    glow: "shadow-[0_0_40px_-12px_rgba(251,146,60,0.45)]",
    badge: "bg-orange-400 text-orange-950",
    label: "3º",
  },
} as const;

function PodiumSpot({ rank, entry }: { rank: 1 | 2 | 3; entry?: RankingEntry }) {
  const s = PODIUM_STYLES[rank];
  const lvl = entry ? getLevelInfo(entry.xp) : null;

  return (
    <div className="flex min-w-0 flex-1 flex-col items-center justify-end gap-3">
      {entry ? (
        <>
          <div className="relative">
            {rank === 1 && (
              <Crown
                className="absolute -top-7 left-1/2 h-6 w-6 -translate-x-1/2 text-amber-400"
                aria-hidden="true"
              />
            )}
            <div className={`rounded-full ring-4 ${s.ring} ${s.glow}`}>
              <Avatar src={entry.avatar_url ?? undefined} name={entry.nome} size="lg" />
            </div>
          </div>
          <div className="w-full min-w-0 text-center">
            <p className="truncate text-sm font-bold text-foreground">{entry.nome}</p>
            <p className="text-xs text-muted-foreground">{lvl?.title}</p>
          </div>
        </>
      ) : (
        <>
          <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-dashed border-border text-muted-foreground">
            <Users className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="text-xs font-medium text-muted-foreground">Vaga aberta</p>
        </>
      )}

      <div
        className={`flex w-full flex-col items-center justify-start gap-1 rounded-2xl border border-border bg-gradient-to-b from-card to-card/40 pt-3 ${s.height}`}
      >
        <span className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-black ${s.badge}`}>
          {s.label}
        </span>
        <p className="text-lg font-extrabold tabular-nums text-foreground">
          {entry ? entry.xp : "—"}
          <span className="ml-1 text-xs font-semibold text-muted-foreground">XP</span>
        </p>
        {entry && (
          <p className="text-[11px] text-muted-foreground tabular-nums">
            {entry.exercicios_concluidos} exercícios
          </p>
        )}
      </div>
    </div>
  );
}

export default function RankingPage() {
  const { isAuthenticated, perfil, xp } = usePlatform();
  const [ranking, setRanking] = useState<RankingEntry[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    fetch("/api/ranking")
      .then((r) => r.json())
      .then((d) => setRanking(d.ranking ?? []))
      .catch(() => setRanking([]))
      .finally(() => setCarregando(false));
  }, []);

  const minhaPosicao = useMemo(() => {
    if (!perfil) return null;
    return ranking.find((r) => r.id === perfil.id)?.posicao ?? null;
  }, [perfil, ranking]);

  const myLevel = getLevelInfo(xp);
  const rest = ranking.slice(3);

  return (
    <main className="mx-auto w-full max-w-[1100px] space-y-14 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <PageHeader
        eyebrow="Ranking de alunos"
        icon={Trophy}
        title={
          <>
            Quem está <span className="text-gradient">no topo</span> da formação?
          </>
        }
        description="Ganhe XP resolvendo exercícios, mantendo a ofensiva e desbloqueando conquistas."
        actions={
          !isAuthenticated ? (
            <Link href="/login">
              <Button variant="brand" size="lg" leftIcon={<LogIn className="h-4 w-4" />}>
                Entrar para participar
              </Button>
            </Link>
          ) : (
            <div className="gb flex items-center gap-3 rounded-2xl border border-border bg-card/85 px-5 py-3.5 backdrop-blur">
              <Crown className="h-6 w-6 shrink-0 text-amber-500" aria-hidden="true" />
              <div className="leading-tight">
                <p className="text-sm font-bold text-foreground">
                  {minhaPosicao ? `${minhaPosicao}º lugar geral` : "Sua pontuação"}
                </p>
                <p className="text-xs text-muted-foreground tabular-nums">
                  {xp} XP · {myLevel.title}
                </p>
              </div>
            </div>
          )
        }
      />

      {carregando ? (
        <div className="space-y-4">
          <Skeleton className="h-72 rounded-3xl" />
          <Skeleton className="h-48 rounded-2xl" />
        </div>
      ) : (
        <>
          {/* Podio */}
          <section aria-label="Pódio" className="space-y-4">
            <div className="gb relative overflow-hidden rounded-3xl border border-border bg-card/70 px-4 pb-8 pt-14 sm:px-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-amber-400/10 blur-3xl"
              />
              <div className="relative flex items-end justify-center gap-3 sm:gap-6">
                <PodiumSpot rank={2} entry={ranking[1]} />
                <PodiumSpot rank={1} entry={ranking[0]} />
                <PodiumSpot rank={3} entry={ranking[2]} />
              </div>
            </div>

            {ranking.length === 0 && (
              <p className="text-center text-sm text-muted-foreground">
                O pódio está esperando os primeiros alunos.{" "}
                <Link
                  href={isAuthenticated ? "/trilha/java/ex01" : "/login"}
                  className="font-semibold text-brand hover:underline"
                >
                  {isAuthenticated ? "Resolva seu 1º exercício" : "Crie sua conta gratuita"}
                </Link>{" "}
                e inaugure o ranking.
              </p>
            )}
          </section>

          {/* Demais colocados */}
          {rest.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold tracking-tight text-foreground">
                  Demais colocados
                </h2>
                <span className="text-xs text-muted-foreground">{ranking.length} alunos no total</span>
              </div>
              <ul className="overflow-hidden rounded-2xl border border-border bg-card/80 backdrop-blur divide-y divide-border">
                {rest.map((item, idx) => {
                  const lvl = getLevelInfo(item.xp);
                  const isMe = perfil?.id === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.24, delay: Math.min(idx * 0.03, 0.35) }}
                      className={`flex items-center justify-between gap-3 px-4 py-3.5 ${
                        isMe ? "bg-brand-soft/40" : "hover:bg-surface-hover/50"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="w-8 shrink-0 text-center font-mono text-sm font-bold tabular-nums text-muted-foreground">
                          {item.posicao}º
                        </span>
                        <Avatar src={item.avatar_url ?? undefined} name={item.nome} size="sm" />
                        <div className="min-w-0">
                          <p className="flex items-center gap-2 truncate text-sm font-semibold text-foreground">
                            {item.nome}
                            {isMe && <Pill variant="primary">Você</Pill>}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {item.exercicios_concluidos} concluídos · Nv. {lvl.level} {lvl.title}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 text-sm font-bold tabular-nums text-foreground">
                        <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                        {item.xp} XP
                      </span>
                    </motion.li>
                  );
                })}
              </ul>
            </section>
          )}
        </>
      )}

      {/* Escada de patentes */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-brand" aria-hidden="true" />
          <h2 className="text-lg font-extrabold tracking-tight text-foreground">
            Patentes de evolução
          </h2>
        </div>
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {LEVELS.map((lvl) => {
            const reached = xp >= lvl.minXp;
            const isCurrent = lvl.level === myLevel.level;
            return (
              <li
                key={lvl.level}
                className={`relative rounded-2xl border p-4 transition ${
                  isCurrent
                    ? "border-brand/60 bg-brand-soft/40 shadow-[0_0_0_4px_color-mix(in_oklab,var(--brand)_10%,transparent)]"
                    : reached
                    ? "border-brand/25 bg-card/80"
                    : "border-border bg-card/50 opacity-70"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Nível {lvl.level}
                  </span>
                  {isCurrent && <Pill variant="primary">Você</Pill>}
                </div>
                <p className="mt-2 text-base font-extrabold text-foreground">{lvl.title}</p>
                <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">{lvl.minXp}+ XP</p>
              </li>
            );
          })}
        </ol>
      </section>
    </main>
  );
}
