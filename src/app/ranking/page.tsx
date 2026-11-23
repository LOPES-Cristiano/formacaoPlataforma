"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Award, Crown, LogIn, Sparkles } from "lucide-react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  LeaderboardPodium,
  Skeleton,
  State,
  type LeaderboardPodiumItem,
} from "lopes-ui";
import { usePlatform } from "@/context/PlatformContext";
import { getLevelInfo, LEVELS } from "@/lib/gamification";
import { SpotlightCard } from "@/components/tech/SpotlightCard";

interface RankingEntry {
  posicao: number;
  id: string;
  nome: string;
  github_usuario: string | null;
  avatar_url: string | null;
  xp: number;
  exercicios_concluidos: number;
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

  const podiumItems = useMemo<LeaderboardPodiumItem[]>(() => {
    return ranking.slice(0, 3).map((r, i) => {
      const lvl = getLevelInfo(r.xp);
      return {
        id: r.id,
        rank: (i + 1) as 1 | 2 | 3,
        name: r.nome,
        subtitle: `${r.exercicios_concluidos} exercícios · ${lvl.title}`,
        avatarUrl: r.avatar_url,
        value: r.xp,
        valueFormat: "integer",
        valueLabel: "XP",
        progressPct: Math.min(100, Math.round((r.exercicios_concluidos / 140) * 100)),
        badgeText: `Nv. ${lvl.level}`,
        badgeTone: i === 0 ? "amber" : i === 1 ? "blue" : "emerald",
      };
    });
  }, [ranking]);

  const minhaPosicao = useMemo(() => {
    if (!perfil) return null;
    return ranking.find((r) => r.id === perfil.id)?.posicao ?? null;
  }, [perfil, ranking]);

  const myLevel = getLevelInfo(xp);

  return (
    <main className="mx-auto w-full w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Ranking de Alunos
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
            Acumule XP resolvendo exercícios e desbloqueando conquistas nas trilhas práticas.
          </p>
        </div>

        {!isAuthenticated ? (
          <Link href="/login">
            <Button variant="brand" size="sm" leftIcon={<LogIn className="h-4 w-4" />}>
              Entrar para participar do Ranking
            </Button>
          </Link>
        ) : (
          <Card variant="default" radius="xl" className="px-4 py-3 flex items-center gap-3">
            <Crown className="h-5 w-5 text-amber-500 shrink-0" />
            <div className="text-xs">
              <p className="font-semibold text-foreground">
                {minhaPosicao ? `${minhaPosicao}º lugar geral` : "Sua pontuação"}
              </p>
              <p className="text-muted-foreground tabular-nums">
                {xp} XP · {myLevel.title}
              </p>
            </div>
          </Card>
        )}
      </div>

      {/* Podium + Leaderboard */}
      {carregando ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Skeleton className="h-40 rounded-xl" />
            <Skeleton className="h-44 rounded-xl" />
            <Skeleton className="h-40 rounded-xl" />
          </div>
          <Skeleton className="h-64 rounded-xl" />
        </div>
      ) : ranking.length === 0 ? (
        <Card variant="default" radius="xl" className="p-6">
          <State
            kind="empty"
            title="O pódio está esperando pelos primeiros alunos!"
            description="Entre com sua conta e conclua seu primeiro exercício para inaugurar o ranking oficial da Formação Dev."
            actions={[
              {
                label: isAuthenticated ? "Resolver 1º exercício" : "Criar conta gratuita",
                href: isAuthenticated ? "/trilha/java/ex01" : "/login",
                variant: "primary",
              },
            ]}
          />
        </Card>
      ) : (
        <div className="space-y-6">
          {podiumItems.length > 0 && (
            <LeaderboardPodium
              title="Top Alunos"
              subtitle="Líderes em XP acumulado na plataforma"
              items={podiumItems}
              variant="auto"
            />
          )}

          <Card variant="default" radius="xl" className="overflow-hidden">
            <div className="border-b border-border bg-surface-muted/50 px-4 py-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Classificação Geral
              </span>
              <span className="text-xs text-muted-foreground">
                {ranking.length} {ranking.length === 1 ? "aluno" : "alunos"}
              </span>
            </div>

            <div className="divide-y divide-border">
              {ranking.map((item, idx) => {
                const lvl = getLevelInfo(item.xp);
                const isMe = perfil?.id === item.id;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, delay: Math.min(idx * 0.03, 0.35) }}
                    className={`flex items-center justify-between gap-3 px-4 py-3.5 transition-colors ${
                      isMe
                        ? "border-l-2 border-l-brand bg-brand-soft/40"
                        : "hover:bg-surface-hover/50"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums ${
                          item.posicao === 1
                            ? "bg-amber-500 text-white"
                            : item.posicao === 2
                              ? "bg-slate-500 text-white"
                              : item.posicao === 3
                                ? "bg-orange-600 text-white"
                                : "bg-surface-muted text-muted-foreground"
                        }`}
                      >
                        {item.posicao}º
                      </span>

                      <Avatar
                        src={item.avatar_url ?? undefined}
                        name={item.nome}
                        size="sm"
                      />

                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="truncate text-sm font-semibold text-foreground">
                            {item.nome}
                          </p>
                          {isMe && (
                            <Badge variant="primary" className="px-2 py-0.5 text-[10px]">
                              Você
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {item.exercicios_concluidos} concluídos · Nv. {lvl.level} ({lvl.title})
                        </p>
                      </div>
                    </div>

                    <Badge
                      variant={lvl.badgeVariant}
                      className="shrink-0 px-2.5 py-1 text-xs font-semibold tabular-nums"
                    >
                      <Sparkles className="mr-1 h-3 w-3 inline" />
                      {item.xp} XP
                    </Badge>
                  </motion.div>
                );
              })}
            </div>
          </Card>
        </div>
      )}

      {/* Levels / Patentes Guide */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Award className="h-4 w-4 text-brand" />
          <h2 className="text-base font-bold text-foreground">Patentes de Evolução</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {LEVELS.map((lvl) => {
            const reached = xp >= lvl.minXp;
            return (
              <SpotlightCard
                key={lvl.level}
                className={`scroll-reveal-card rounded-xl p-4 ${
                  reached ? "border-brand-border bg-brand-soft/20" : "opacity-80"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Badge variant={lvl.badgeVariant} className="px-2 py-0.5 text-[11px]">
                      Nível {lvl.level}
                    </Badge>
                    <span className="text-xs font-semibold tabular-nums text-muted-foreground">
                      {lvl.minXp}+ XP
                    </span>
                  </div>
                  <p className="text-sm font-bold text-foreground">{lvl.title}</p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </section>
    </main>
  );
}
