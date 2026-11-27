"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Award, Crown, LogIn, Sparkles, Trophy, Users } from "lucide-react";
import { Avatar, Skeleton } from "lopes-ui";
import { usePlatform } from "@/context/PlatformContext";
import { getLevelInfo, LEVELS } from "@/lib/gamification";
import {
  BenchFigure,
  BOUNCY,
  BZ,
  combinePresets,
  createCoinStackPreset,
  LIVE_FIT,
  makeScene,
  type CalloutDef,
  type Group,
  type PartDef,
  type Scene,
} from "@/components/iso";
import s from "@/components/iso/IsoHome.module.css";

interface RankingEntry {
  posicao: number;
  id: string;
  nome: string;
  github_usuario: string | null;
  avatar_url: string | null;
  xp: number;
  exercicios_concluidos: number;
}

const p1Coins = createCoinStackPreset({
  id: "p1xp",
  x: 129,
  y: 84,
  z: BZ + 51,
  tone: "brand",
  label: "XP",
  ariaLabel: "Pilha de moedas XP do 1º lugar",
  count: 4,
});

const PODIUM_PARTS: PartDef[] = [
  {
    id: "p2-base",
    kind: "slab",
    tone: "mid",
    r: 5,
    bevel: 1,
    label: "2º",
    labelSize: 10,
    ariaLabel: "Pedestal do 2º lugar",
    enter: () => ({ h: 0 }),
  },
  {
    id: "p2-medal",
    kind: "cyl",
    tone: "brand",
    steps: 32,
    bevel: 0.6,
    knurl: 20,
    ariaLabel: "Medalha do 2º lugar",
    spring: BOUNCY,
    enter: (p) => ({ z: p.z + 48 }),
  },
  {
    id: "p1-base",
    kind: "slab",
    tone: "brand",
    r: 6,
    bevel: 1.2,
    hatch: true,
    ariaLabel: "Pedestal do 1º lugar",
    enter: () => ({ h: 0 }),
  },
  {
    id: "p1-pad",
    kind: "slab",
    tone: "ok",
    r: 4,
    steps: 4,
    bevel: 0.6,
    glow: true,
    ariaLabel: "Topo iluminado do 1º lugar",
    enter: () => ({ h: 0 }),
  },
  ...combinePresets(p1Coins),
  {
    id: "p3-base",
    kind: "slab",
    tone: "warn",
    r: 5,
    bevel: 1,
    label: "3º",
    labelSize: 10,
    ariaLabel: "Pedestal do 3º lugar",
    enter: () => ({ h: 0 }),
  },
  {
    id: "p3-medal",
    kind: "cyl",
    tone: "warn",
    steps: 32,
    bevel: 0.6,
    knurl: 20,
    ariaLabel: "Medalha do 3º lugar",
    spring: BOUNCY,
    enter: (p) => ({ z: p.z + 48 }),
  },
];

function shortName(fullName: string): string {
  const clean = fullName.trim().replace(/\s+/g, " ");
  if (clean.length <= 16) return clean;
  const parts = clean.split(" ");
  if (parts.length >= 2) {
    const firstTwo = `${parts[0]} ${parts[1][0]}.`;
    if (firstTwo.length <= 16) return firstTwo;
  }
  return `${clean.slice(0, 14)}…`;
}

function createPodiumScene(
  top1?: RankingEntry,
  top2?: RankingEntry,
  top3?: RankingEntry,
  selectedRank: 1 | 2 | 3 | null = null,
): Scene {
  const lift1 = selectedRank === 1 ? 5 : 0;
  const lift2 = selectedRank === 2 ? 5 : 0;
  const lift3 = selectedRank === 3 ? 5 : 0;

  const pose: Group = {
    "p2-base": { x: 58, y: 131, w: 60, d: 60, z: BZ, h: 30 + lift2, delay: 80 },
    "p1-base": { x: 120, y: 75, w: 64, d: 64, z: BZ, h: 48 + lift1, delay: 0 },
    "p1-pad": {
      x: 125,
      y: 80,
      w: 54,
      d: 54,
      z: BZ + 48 + lift1,
      h: 3,
      g: top1 ? 1 : 0.45,
      delay: 140,
    },
    "p3-base": { x: 186, y: 23, w: 60, d: 60, z: BZ, h: 20 + lift3, delay: 140 },
  };

  if (top2) {
    pose["p2-medal"] = {
      x: 74,
      y: 147,
      w: 28,
      d: 28,
      z: BZ + 30 + lift2,
      h: 5,
      delay: 260,
    };
  }

  const coinCount = top1 ? 4 : 2;
  const rawCoins = p1Coins.pose({ count: coinCount, delay: 200 });
  for (const [k, v] of Object.entries(rawCoins)) {
    pose[k] = { ...v, z: v.z + lift1 };
  }

  if (top3) {
    pose["p3-medal"] = {
      x: 202,
      y: 39,
      w: 28,
      d: 28,
      z: BZ + 20 + lift3,
      h: 5,
      delay: 320,
    };
  }

  const topCoinPart = `p1xp-coin${coinCount - 1}`;
  const callouts: CalloutDef[] = [
    {
      id: "c-rank-2",
      part: top2 ? "p2-medal" : "p2-base",
      text: top2 ? `2º ${shortName(top2.nome)} · ${top2.xp} XP` : "2º Vaga aberta",
      tone: "brand",
      steps: [0],
      stem: 20,
    },
    {
      id: "c-rank-1",
      part: topCoinPart,
      text: top1 ? `1º ${shortName(top1.nome)} · ${top1.xp} XP` : "1º Vaga aberta",
      tone: "ok",
      steps: [0],
      stem: 22,
    },
    {
      id: "c-rank-3",
      part: top3 ? "p3-medal" : "p3-base",
      text: top3 ? `3º ${shortName(top3.nome)} · ${top3.xp} XP` : "3º Vaga aberta",
      tone: "warn",
      steps: [0],
      stem: 20,
    },
  ];

  return makeScene({
    parts: PODIUM_PARTS,
    poses: [pose],
    callouts,
    fit: LIVE_FIT,
    headroom: 62,
  });
}

const PART_TO_RANK: Record<string, 1 | 2 | 3> = {
  "p1-base": 1,
  "p1-pad": 1,
  "p1xp-coin0": 1,
  "p1xp-coin1": 1,
  "p1xp-coin2": 1,
  "p1xp-coin3": 1,
  "p2-base": 2,
  "p2-medal": 2,
  "p3-base": 3,
  "p3-medal": 3,
};

const RANK_META = {
  1: {
    label: "1º Lugar",
    accent: "var(--iso-ok-left)",
    tagTone: "Campeão XP",
  },
  2: {
    label: "2º Lugar",
    accent: "var(--iso-brand-left)",
    tagTone: "Vice-líder",
  },
  3: {
    label: "3º Lugar",
    accent: "var(--iso-warn-left)",
    tagTone: "Top 3",
  },
} as const;

function PodiumCard({
  rank,
  entry,
  selected,
  isMe,
  onSelect,
}: {
  rank: 1 | 2 | 3;
  entry?: RankingEntry;
  selected: boolean;
  isMe: boolean;
  onSelect: () => void;
}) {
  const meta = RANK_META[rank];
  const lvl = entry ? getLevelInfo(entry.xp) : null;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`${s.trackCard} flex min-w-0 flex-col justify-between gap-4 p-4 text-left sm:p-5 cursor-pointer`}
      style={{
        borderColor: selected ? meta.accent : undefined,
        boxShadow: selected
          ? `0 0 0 1px ${meta.accent}, 0 14px 28px -18px rgba(0,0,0,0.35)`
          : undefined,
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <span
          className={s.pill}
          style={{
            color: meta.accent,
            borderColor: `color-mix(in oklab, ${meta.accent} 40%, var(--iso-line))`,
          }}
        >
          {rank === 1 && <Crown className="h-3 w-3" aria-hidden="true" />}
          {meta.label}
        </span>
        {isMe ? (
          <span className={s.pillBrand}>Você</span>
        ) : (
          <span className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.08em]`}>
            {meta.tagTone}
          </span>
        )}
      </div>

      {entry ? (
        <div className="flex min-w-0 items-center gap-3">
          <Avatar src={entry.avatar_url ?? undefined} name={entry.nome} size="md" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-extrabold tracking-tight sm:text-base">
              {entry.nome}
            </p>
            <p className={`${s.muted} truncate text-xs`}>
              Nv. {lvl?.level} · {lvl?.title}
            </p>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-3 py-1">
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-dashed ${s.line} ${s.muted}`}
          >
            <Users className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-bold">Vaga aberta</p>
            <p className={`${s.muted} text-xs`}>Resolva exercícios para assumir</p>
          </div>
        </div>
      )}

      <div className={`flex items-baseline justify-between gap-2 border-t ${s.line} pt-3`}>
        <p className={`${s.mono} text-lg font-black tabular-nums`} style={{ color: meta.accent }}>
          {entry ? entry.xp : "—"}
          <span className={`${s.muted} ml-1 text-xs font-semibold`}>XP</span>
        </p>
        <span className={`${s.mono} ${s.muted} text-[11px] tabular-nums`}>
          {entry ? `${entry.exercicios_concluidos} concluídos` : "0 concluídos"}
        </span>
      </div>
    </button>
  );
}

export default function RankingPage() {
  const { isAuthenticated, perfil, xp } = usePlatform();
  const [ranking, setRanking] = useState<RankingEntry[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [selectedSpot, setSelectedSpot] = useState<1 | 2 | 3 | null>(null);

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

  const podiumScene = useMemo(
    () => createPodiumScene(ranking[0], ranking[1], ranking[2], selectedSpot),
    [ranking, selectedSpot],
  );

  return (
    <div className={s.root}>
      <main className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-10 px-4 py-6 pb-24 sm:px-6 sm:py-10 md:pb-12 lg:px-8">
        {/* Cabeçalho + HUD */}
        <header className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="min-w-0 space-y-4">
            <span className={s.pillBrand}>
              <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
              Ranking de alunos
            </span>
            <h1 className="text-2xl font-black leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
              Quem está{" "}
              <span style={{ color: "var(--iso-brand-left)" }}>no topo</span> da formação?
            </h1>
            <p className={`${s.muted} max-w-xl text-sm leading-relaxed sm:text-base`}>
              Ganhe XP resolvendo exercícios práticos, mantendo a ofensiva diária e desbloqueando
              conquistas nas trilhas.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!isAuthenticated ? (
              <Link href="/login" className={s.btnBrand}>
                <LogIn className="h-4 w-4" aria-hidden="true" />
                Entrar para participar
              </Link>
            ) : (
              <div className={`${s.card} flex items-center gap-3.5 px-4 py-3`}>
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    background: "color-mix(in oklab, var(--iso-warn-left) 16%, var(--iso-paper))",
                    color: "var(--iso-warn-left)",
                  }}
                >
                  <Crown className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-extrabold">
                    {minhaPosicao ? `${minhaPosicao}º lugar geral` : "Sua pontuação"}
                  </p>
                  <p className={`${s.mono} ${s.muted} mt-0.5 text-xs tabular-nums`}>
                    {xp} XP · Nv. {myLevel.level} {myLevel.title}
                  </p>
                </div>
              </div>
            )}
          </div>
        </header>

        {carregando ? (
          <div className="space-y-4">
            <Skeleton className="h-80 rounded-2xl" />
            <div className="grid gap-4 sm:grid-cols-3">
              <Skeleton className="h-36 rounded-2xl" />
              <Skeleton className="h-36 rounded-2xl" />
              <Skeleton className="h-36 rounded-2xl" />
            </div>
          </div>
        ) : (
          <>
            {/* Palco Isométrico 3D do Pódio + Cards com Avatar */}
            <section aria-label="Pódio" className="space-y-4">
              <div className={`${s.stage} flex flex-col overflow-hidden`}>
                <div
                  className={`flex flex-wrap items-center justify-between gap-2 border-b ${s.line} px-4 py-3`}
                >
                  <div className="flex items-center gap-2">
                    <span className={s.pill}>Bancada Top 3</span>
                    <span className={`${s.mono} ${s.muted} hidden text-xs sm:inline`}>
                      Clique em um pedestal para destacar
                    </span>
                  </div>
                  <span className={`${s.mono} ${s.muted} text-xs tabular-nums`}>
                    {ranking.length} {ranking.length === 1 ? "aluno" : "alunos"} no ranking
                  </span>
                </div>

                <div className="relative flex items-center justify-center px-2 py-4 sm:py-6">
                  <BenchFigure
                    scene={podiumScene}
                    step={0}
                    tilt
                    className="max-w-[560px]"
                    label="Pódio isométrico 3D com os três primeiros colocados em XP"
                    onPartClick={(partId) => {
                      const r = PART_TO_RANK[partId];
                      if (r) setSelectedSpot((prev) => (prev === r ? null : r));
                    }}
                  />
                </div>
              </div>

              {/* Cards acessíveis com Avatar logo abaixo */}
              <div className="grid gap-3.5 md:grid-cols-3">
                <PodiumCard
                  rank={2}
                  entry={ranking[1]}
                  selected={selectedSpot === 2}
                  isMe={Boolean(perfil && ranking[1]?.id === perfil.id)}
                  onSelect={() => setSelectedSpot((p) => (p === 2 ? null : 2))}
                />
                <PodiumCard
                  rank={1}
                  entry={ranking[0]}
                  selected={selectedSpot === 1}
                  isMe={Boolean(perfil && ranking[0]?.id === perfil.id)}
                  onSelect={() => setSelectedSpot((p) => (p === 1 ? null : 1))}
                />
                <PodiumCard
                  rank={3}
                  entry={ranking[2]}
                  selected={selectedSpot === 3}
                  isMe={Boolean(perfil && ranking[2]?.id === perfil.id)}
                  onSelect={() => setSelectedSpot((p) => (p === 3 ? null : 3))}
                />
              </div>

              {ranking.length === 0 && (
                <div className={`${s.card} p-5 text-center text-sm ${s.muted}`}>
                  O pódio está esperando os primeiros alunos.{" "}
                  <Link
                    href={isAuthenticated ? "/trilha/java/ex01" : "/login"}
                    className="font-bold hover:underline"
                    style={{ color: "var(--iso-brand-left)" }}
                  >
                    {isAuthenticated ? "Resolva seu 1º exercício" : "Crie sua conta gratuita"}
                  </Link>{" "}
                  e inaugure o ranking.
                </div>
              )}
            </section>

            {/* Demais colocados */}
            {rest.length > 0 && (
              <section className="space-y-3" aria-labelledby="demais-colocados-heading">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={s.pill}>Classificação</span>
                    <h2
                      id="demais-colocados-heading"
                      className="text-lg font-extrabold tracking-tight sm:text-xl"
                    >
                      Demais colocados
                    </h2>
                  </div>
                  <span className={`${s.mono} ${s.muted} text-xs tabular-nums`}>
                    4º ao {ranking.length}º lugar
                  </span>
                </div>

                <ul className={`${s.card} divide-y ${s.line} overflow-hidden`}>
                  {rest.map((item) => {
                    const lvl = getLevelInfo(item.xp);
                    const isMe = perfil?.id === item.id;
                    return (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-2.5 px-3 py-3 transition-colors sm:gap-3 sm:px-4 sm:py-3.5"
                        style={
                          isMe
                            ? {
                                background:
                                  "color-mix(in oklab, var(--brand) 10%, var(--iso-paper))",
                              }
                            : undefined
                        }
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`${s.mono} ${s.muted} w-9 shrink-0 text-center text-xs font-bold tabular-nums sm:text-sm`}
                          >
                            {item.posicao}º
                          </span>
                          <Avatar src={item.avatar_url ?? undefined} name={item.nome} size="sm" />
                          <div className="min-w-0">
                            <p className="flex flex-wrap items-center gap-2 truncate text-sm font-bold">
                              <span className="truncate">{item.nome}</span>
                              {isMe && <span className={s.pillBrand}>Você</span>}
                            </p>
                            <p className={`${s.muted} text-xs`}>
                              {item.exercicios_concluidos} concluídos · Nv. {lvl.level} {lvl.title}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`${s.mono} inline-flex shrink-0 items-center gap-1.5 text-sm font-extrabold tabular-nums`}
                          style={{ color: "var(--iso-brand-left)" }}
                        >
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.xp} XP
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}
          </>
        )}

        {/* Escada de patentes */}
        <section className="space-y-4" aria-labelledby="patentes-heading">
          <div className="flex items-center gap-2">
            <span className={s.pill}>
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              Níveis
            </span>
            <h2 id="patentes-heading" className="text-lg font-extrabold tracking-tight sm:text-xl">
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
                  className={`${s.card} flex flex-col justify-between gap-2 p-4 transition`}
                  style={
                    isCurrent
                      ? {
                          borderColor: "var(--brand)",
                          background: "color-mix(in oklab, var(--brand) 10%, var(--iso-paper))",
                        }
                      : !reached
                        ? { opacity: 0.65 }
                        : undefined
                  }
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.1em]`}
                    >
                      Nv. {String(lvl.level).padStart(2, "0")}
                    </span>
                    {isCurrent && <span className={s.pillBrand}>Você</span>}
                  </div>
                  <div>
                    <p className="text-sm font-extrabold leading-snug sm:text-base">{lvl.title}</p>
                    <p className={`${s.mono} ${s.muted} mt-0.5 text-xs tabular-nums`}>
                      {lvl.minXp}+ XP
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      </main>
    </div>
  );
}
