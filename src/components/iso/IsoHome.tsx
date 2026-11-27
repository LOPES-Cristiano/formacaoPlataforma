"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  Lightbulb,
  Map as MapIcon,
  Pause,
  Play,
  Puzzle,
  RotateCcw,
  Target,
  Terminal,
} from "lucide-react";
import { usePlatform } from "@/context/PlatformContext";
import { computeStudyStreak, getLevelInfo, TRACK_TOTALS } from "@/lib/gamification";
import {
  CAREER_PATHS,
  getCareerById,
  getSavedCareer,
  saveCareer,
  type CareerPathId,
} from "@/lib/careers";
import type { TrackMeta } from "@/lib/track-meta";
import { BenchFigure } from "./BenchFigure";
import { createHomeScene } from "./bench-scene";
import { useStillness } from "./kit/live";
import { TrackBrandIcon, getTrackBrandTheme } from "@/components/tech/TrackBrandIcon";
import { TRACK_TAGS } from "@/components/TracksGrid";
import s from "./IsoHome.module.css";

export interface IsoTrack {
  slug: string;
  title: string;
  description: string;
  badge: string;
  prerequisites?: number | readonly string[];
}

/* ------------------------------------------------------------------ */
/* Roteiro: o texto de cada passo. A cena 3D de cada passo está em      */
/* bench-scene.ts (mesmos índices).                                    */
/* ------------------------------------------------------------------ */

interface Step {
  tag: string;
  title: string;
  text: string;
  note: string;
  changes: Array<["+" | "~", string]>;
}

const STEP_MS = 5600;

function buildSteps(tracksCount: number, level: number): Step[] {
  return [
    {
      tag: "Escolher",
      title: "Escolha uma trilha",
      text: `São ${tracksCount} trilhas, guardadas como cartuchos numa estante. Do zero absoluto até System Design: você escolhe uma e ela sai do lugar.`,
      note: "Não sabe por onde começar? O diagnóstico de 2 minutos indica a trilha ideal.",
      changes: [
        ["+", "cartucho Java selecionado"],
        ["~", "as outras trilhas seguem na estante"],
      ],
    },
    {
      tag: "Praticar",
      title: "Escreva código de verdade",
      text: "O cartucho encaixa no console: um editor de verdade dentro do navegador. Nada de instalar JDK, Node ou banco.",
      note: "Cada exercício é um ticket com contexto real, não um quiz decorado.",
      changes: [
        ["+", "console com editor"],
        ["+", "5 linhas de código"],
      ],
    },
    {
      tag: "Validar",
      title: "Os testes rodam sozinhos",
      text: "O console manda seu código pelo cabo até o executor. Cada lâmpada que acende é um teste automático aprovado.",
      note: "Errou? O tradutor de erros explica a mensagem do compilador em português.",
      changes: [
        ["+", "executor de testes"],
        ["+", "4 lâmpadas acesas"],
      ],
    },
    {
      tag: "Evoluir",
      title: "Ganhe XP e suba de nível",
      text: `Cada exercício concluído vira uma ficha de XP na pilha. Você está no nível ${level}: mantenha a ofensiva diária para subir mais rápido.`,
      note: "Ranking, conquistas e mapa de atividade mostram sua evolução semana a semana.",
      changes: [
        ["+", "6 fichas de XP"],
        ["~", "o executor dá lugar à pilha"],
      ],
    },
    {
      tag: "Certificar",
      title: "Prove o que aprendeu",
      text: "No fim da trilha, uma prova final emite um certificado com código público de verificação.",
      note: "O certificado entra no seu portfólio público em /dev/seu-usuario.",
      changes: [
        ["+", "certificado emitido"],
        ["~", "o console é guardado"],
      ],
    },
  ];
}

/* ------------------------------------------------------------------ */

const HOME_PART_TO_STEP: Record<string, number> = {
  tray: 0,
  cart: 0,
  console: 1,
  screen: 1,
  slot: 1,
  tester: 2,
  lamp0: 2,
  lamp1: 2,
  lamp2: 2,
  lamp3: 2,
  coin0: 3,
  coin1: 3,
  coin2: 3,
  coin3: 3,
  coin4: 3,
  coin5: 3,
  stand: 4,
  plate: 4,
  seal: 4,
};

const STUDY_TOOLS = [
  {
    href: "/diagnostico",
    tag: "2 MIN",
    title: "Avaliação Diagnóstica",
    description: "10 perguntas rápidas para descobrir sua trilha ideal e pular o que você já domina.",
    accent: "#2563eb",
    icon: Target,
  },
  {
    href: "/roadmap",
    tag: "ORDEM GUIADA",
    title: "Mapa de Carreiras",
    description: "Sequência recomendada para Full-Stack, Back-End Java, Front-End, Dados ou DevOps.",
    accent: "#0ea5e9",
    icon: MapIcon,
  },
  {
    href: "/lab",
    tag: "LAB PRO",
    title: "Laboratório Profissional",
    description: "Resolva tickets reais de bugfix, segurança e performance com critérios de aceite.",
    accent: "#10b981",
    icon: Briefcase,
  },
  {
    href: "/desafios",
    tag: "3 MIN · +XP",
    title: "Desafios Rápidos",
    description: "Reforço curto de leitura de código e pegadinhas clássicas entre as sessões de estudo.",
    accent: "#f59e0b",
    icon: Puzzle,
  },
  {
    href: "/playground",
    tag: "SANDBOX",
    title: "Playground Livre",
    description: "Execute experimentos em Java 25, Node.js ou HTML/CSS/JS direto no navegador.",
    accent: "#8b5cf6",
    icon: Terminal,
  },
  {
    href: "/cola",
    tag: "SINTAXE",
    title: "Cola Dev",
    description: "Guias rápidos e snippets prontos de Java 25, JS, SQL, Flexbox, Grid e Linux.",
    accent: "#ec4899",
    icon: Lightbulb,
  },
];

type FilterOptionId = CareerPathId | "iniciante";

const INICIANTE_SLUGS = ["introducao", "git-github", "http-apis", "html-css", "js"];

const PILL_SHORT_LABELS: Record<FilterOptionId, string> = {
  todas: "Todas",
  iniciante: "Iniciante Absoluto",
  "full-stack": "Full-Stack",
  "back-end": "Backend Java",
  "front-end": "Frontend React",
  "dados-sql": "Dados & SQL",
  devsecops: "DevOps & SRE",
};

export function IsoHome({ tracks }: { tracks: Array<IsoTrack | TrackMeta> }) {
  const { xp, progressMap, getTrackCompletedCount } = usePlatform();
  const reduced = useStillness();

  const [selectedFilter, setSelectedFilter] = useState<FilterOptionId>("todas");

  useEffect(() => {
    setSelectedFilter(getSavedCareer());
  }, []);

  const handleFilterChange = (next: FilterOptionId) => {
    setSelectedFilter(next);
    if (next === "iniciante") {
      saveCareer("todas");
    } else {
      saveCareer(next);
    }
  };

  const levelInfo = getLevelInfo(xp);
  const progressItems = Object.values(progressMap);
  const streak = computeStudyStreak(progressItems);
  const totalExercises = Object.values(TRACK_TOTALS).reduce((a, n) => a + n, 0);
  const completedItems = progressItems.filter((p) => p.situacao === "concluido");
  const completedAll = completedItems.length;

  const todayIsoPrefix = new Date().toISOString().slice(0, 10);
  const completedToday = completedItems.filter((p) =>
    (p.data_conclusao ?? "").startsWith(todayIsoPrefix)
  ).length;
  const dailyGoalTarget = 3;
  const dailyGoalReached = completedToday >= dailyGoalTarget;

  const inProgressExercise = useMemo(
    () => Object.values(progressMap).find((p) => p.situacao === "em_andamento"),
    [progressMap]
  );

  const continueHref = useMemo(() => {
    if (inProgressExercise) {
      return `/trilha/${inProgressExercise.trilha_slug}/${inProgressExercise.exercicio_slug}`;
    }
    const inProgressTrack = tracks.find((t) => {
      const done = getTrackCompletedCount(t.slug);
      return done > 0 && done < (TRACK_TOTALS[t.slug] ?? Infinity);
    });
    if (inProgressTrack) {
      return `/trilha/${inProgressTrack.slug}`;
    }
    return "/trilha/introducao/ex01";
  }, [inProgressExercise, tracks, getTrackCompletedCount]);

  const hasStarted = completedAll > 0 || Boolean(inProgressExercise);

  const steps = useMemo(
    () => buildSteps(tracks.length, levelInfo.level),
    [tracks.length, levelInfo.level]
  );
  const scene = useMemo(
    () => createHomeScene(tracks.length, levelInfo.level),
    [tracks.length, levelInfo.level]
  );

  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (reduced) setPlaying(false);
  }, [reduced]);

  const go = useCallback(
    (next: number) => {
      setStep(((next % steps.length) + steps.length) % steps.length);
      setCycle((c) => c + 1);
    },
    [steps.length]
  );

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => go(step + 1), STEP_MS);
    return () => window.clearTimeout(t);
  }, [playing, step, cycle, go]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(el.tagName))) return;
      if (e.key === "ArrowRight") go(step + 1);
      else if (e.key === "ArrowLeft") go(step - 1);
      else if (e.key.toLowerCase() === "r") go(0);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, step]);

  const current = steps[step];

  const hud = [
    { k: "Trilhas", v: tracks.length },
    { k: "Exercícios", v: totalExercises },
    { k: "Concluídos", v: completedAll },
    { k: "Seu XP", v: xp, brand: true },
    { k: "Ofensiva", v: `${streak.currentStreak}d` },
    { k: "Meta diária", v: `${completedToday}/${dailyGoalTarget}`, ok: dailyGoalReached, goal: true },
  ];

  // Construção das opções de filtro de carreira
  const filterOptions = useMemo(() => {
    const [todasCareer, ...otherCareers] = CAREER_PATHS;
    return [
      {
        id: todasCareer.id as FilterOptionId,
        label: PILL_SHORT_LABELS[todasCareer.id],
        title: todasCareer.title,
        subtitle: todasCareer.subtitle,
        estimatedHours: todasCareer.estimatedHours,
        slugs: todasCareer.trackSlugs as string[],
      },
      {
        id: "iniciante" as FilterOptionId,
        label: PILL_SHORT_LABELS.iniciante,
        title: "Iniciante Absoluto",
        subtitle: "Primeiros passos do zero absoluto sem código até páginas web, lógica em JS, Git e HTTP.",
        estimatedHours: 75,
        slugs: INICIANTE_SLUGS,
      },
      ...otherCareers.map((c) => ({
        id: c.id as FilterOptionId,
        label: PILL_SHORT_LABELS[c.id] ?? c.title,
        title: c.title,
        subtitle: c.subtitle,
        estimatedHours: c.estimatedHours,
        slugs: c.trackSlugs as string[],
      })),
    ];
  }, []);

  const activeFilterMeta = useMemo(() => {
    if (selectedFilter === "iniciante") {
      return filterOptions.find((f) => f.id === "iniciante")!;
    }
    const career = getCareerById(selectedFilter);
    return {
      id: career.id as FilterOptionId,
      label: PILL_SHORT_LABELS[career.id] ?? career.title,
      title: career.title,
      subtitle: career.subtitle,
      estimatedHours: career.estimatedHours,
      slugs: career.trackSlugs as string[],
    };
  }, [selectedFilter, filterOptions]);

  const isCareerFiltered = selectedFilter !== "todas";
  const trackBySlug = useMemo(() => new Map(tracks.map((t) => [t.slug, t])), [tracks]);
  const displayedTracks = useMemo(() => {
    if (!isCareerFiltered) return tracks;
    return activeFilterMeta.slugs
      .map((slug) => trackBySlug.get(slug))
      .filter((t): t is IsoTrack | TrackMeta => Boolean(t));
  }, [isCareerFiltered, activeFilterMeta.slugs, trackBySlug, tracks]);

  return (
    <div className={s.root}>
      <div className="flex w-full flex-1 flex-col px-4 py-5 pb-24 sm:px-6 md:pb-10 lg:px-8 lg:py-6">
        {/* ---------------- HERO / WORKBENCH ---------------- */}
        <section className="grid grid-cols-[minmax(0,1fr)] gap-5 xl:min-h-[calc(100dvh-6rem)] xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.7fr)_minmax(0,0.95fr)]">
          {/* Coluna 1: proposta */}
          <div className="flex min-w-0 flex-col justify-between gap-6 py-1 sm:gap-8 sm:py-2">
            <div className="min-w-0 space-y-5 sm:space-y-6">
              <span className={s.pillBrand}>100% gratuito · código no navegador</span>
              <h1 className="text-[1.75rem] font-black leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                Aprenda programação vendo cada peça{" "}
                <span style={{ color: "var(--iso-brand-left)" }}>se encaixar</span>.
              </h1>
              <p className={`${s.muted} max-w-md text-sm leading-relaxed sm:text-base`}>
                Trilhas práticas do zero até Java 25, React, SQL, DevOps e System Design. Você
                escreve código real, os testes validam na hora e a sua evolução vira blocos
                empilhados.
              </p>
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
                <Link href={continueHref} className={`${s.btnBrand} w-full sm:w-auto`}>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>{hasStarted ? "Continuar estudando" : "Começar agora"}</span>
                </Link>
                <Link href="/diagnostico" className={`${s.btn} w-full sm:w-auto`}>
                  <Target className="h-4 w-4" aria-hidden="true" />
                  <span>Não sei por onde começar</span>
                </Link>
              </div>
            </div>

            <dl className={`${s.card} grid grid-cols-2 gap-px overflow-hidden sm:grid-cols-3 lg:grid-cols-6 xl:grid-cols-3`}>
              {hud.map((h) => (
                <div key={h.k} className="min-w-0 px-3 py-2.5 sm:py-3">
                  <dt className={`${s.mono} ${s.muted} truncate text-[10px] font-bold uppercase tracking-[0.08em] sm:tracking-[0.12em]`}>
                    {h.k}
                  </dt>
                  <dd
                    className={`${s.mono} mt-1 text-lg font-extrabold tabular-nums sm:text-xl`}
                    style={
                      h.ok
                        ? { color: "var(--iso-ok-left)" }
                        : h.brand
                          ? { color: "var(--iso-brand-left)" }
                          : undefined
                    }
                  >
                    {h.v}
                  </dd>
                  {h.goal && (
                    <div
                      className="mt-1.5 grid grid-cols-3 gap-1"
                      aria-label={`Meta diária: ${completedToday} de ${dailyGoalTarget} exercícios concluídos hoje`}
                    >
                      {Array.from({ length: dailyGoalTarget }).map((_, idx) => (
                        <span
                          key={idx}
                          className="h-1 rounded-xs"
                          style={{
                            background:
                              idx < completedToday
                                ? dailyGoalReached
                                  ? "var(--iso-ok-left)"
                                  : "var(--iso-brand-left)"
                                : "var(--iso-line)",
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </dl>
          </div>

          {/* Coluna 2: palco isométrico */}
          <div className={`${s.stage} flex min-w-0 flex-col overflow-hidden`}>
            <div className={`flex min-w-0 flex-wrap items-center justify-between gap-3 border-b ${s.line} px-4 py-3`}>
              <div className="flex items-center gap-2">
                <span className={s.pill}>Como funciona</span>
                <span className={`${s.mono} ${s.muted} hidden text-xs sm:inline`}>
                  Passo {step + 1} de {steps.length}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" className={s.btn} onClick={() => go(0)} aria-label="Repetir do início">
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Repetir</span>
                </button>
                <button
                  type="button"
                  className={s.btn}
                  onClick={() => {
                    setPlaying((p) => !p);
                    setCycle((c) => c + 1);
                  }}
                  aria-pressed={!playing}
                >
                  {playing ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">{playing ? "Pausar" : "Tocar"}</span>
                </button>
              </div>
            </div>

            <div className="relative flex flex-1 items-center justify-center px-2 py-4">
              <BenchFigure
                scene={scene}
                step={step}
                tilt
                className=""
                label={`Bancada isométrica, passo ${step + 1}: ${current.title}`}
                onPartClick={(partId) => {
                  const next = HOME_PART_TO_STEP[partId];
                  if (next !== undefined) go(next);
                }}
              />
            </div>

            <ol className={`grid grid-cols-[repeat(5,minmax(0,1fr))] gap-1.5 border-t ${s.line} px-3 py-2.5 sm:gap-2 sm:px-4 sm:py-3`}>
              {steps.map((st, i) => (
                <li key={st.tag} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => go(i)}
                    className="group w-full text-left"
                    aria-current={i === step ? "step" : undefined}
                    aria-label={`Passo ${i + 1}: ${st.tag}`}
                  >
                    <div className={s.step}>
                      <div
                        key={i === step ? `${cycle}-${playing}` : "idle"}
                        className={`${s.stepFill} ${i === step && playing ? s.stepPlaying : ""}`}
                        style={{
                          transform:
                            i < step || (i === step && !playing)
                              ? "scaleX(1)"
                              : i > step
                                ? "scaleX(0)"
                                : undefined,
                          ["--step-ms" as string]: `${STEP_MS}ms`,
                        }}
                      />
                    </div>
                    <span
                      className={`${s.mono} mt-1.5 block truncate text-[10px] font-bold uppercase tracking-[0.06em] sm:text-[10.5px] sm:tracking-[0.1em] ${
                        i === step ? "" : s.muted
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                      <span className="hidden sm:inline"> {st.tag}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          {/* Coluna 3: inspetor do passo */}
          <aside className="flex min-w-0 flex-col gap-4">
            <div key={step} className={`${s.card} ${s.fadeIn} flex flex-1 flex-col gap-4 p-5`}>
              <div className="flex items-center justify-between">
                <span className={`${s.mono} ${s.muted} text-[11px] font-bold tracking-[0.12em]`}>
                  PASSO {step + 1} / {steps.length}
                </span>
                <span className={s.pillBrand}>{current.tag}</span>
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight">{current.title}</h2>
              <p className={`${s.muted} text-sm leading-relaxed`}>{current.text}</p>

              <div className={`${s.note} px-3.5 py-3`}>
                <p
                  className={`${s.mono} text-[10.5px] font-bold uppercase tracking-[0.12em]`}
                  style={{ color: "var(--iso-brand-left)" }}
                >
                  Repare
                </p>
                <p className="mt-1 text-sm leading-relaxed">{current.note}</p>
              </div>

              <div>
                <p className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.12em]`}>
                  O que mudou
                </p>
                <ul className="mt-2 space-y-1.5">
                  {current.changes.map(([sign, txt]) => (
                    <li key={txt} className={`${s.mono} flex gap-2 text-[12.5px]`}>
                      <span style={{ color: sign === "+" ? "var(--iso-ok-left)" : "var(--iso-warn-left)" }}>
                        {sign}
                      </span>
                      {txt}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto flex gap-2 pt-2">
                <button type="button" className={s.btn} onClick={() => go(step - 1)}>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Voltar
                </button>
                <button type="button" className={`${s.btnBrand} min-w-0 flex-1`} onClick={() => go(step + 1)}>
                  <span className="truncate">Próximo: {steps[(step + 1) % steps.length].title}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
            <p className={`${s.muted} flex flex-wrap items-center gap-1.5 text-xs`}>
              <kbd className={s.kbd}>←</kbd>
              <kbd className={s.kbd}>→</kbd> passo · <kbd className={s.kbd}>R</kbd> repetir
            </p>
          </aside>
        </section>

        {/* ---------------- FERRAMENTAS & ATALHOS DE ESTUDO ---------------- */}
        <section id="ferramentas" className="mt-16 space-y-5" aria-labelledby="ferramentas-titulo">
          <div className="space-y-2">
            <span className={s.pill}>Bancada</span>
            <h2 id="ferramentas-titulo" className="text-3xl font-extrabold tracking-tight">
              Ferramentas &amp; atalhos de estudo
            </h2>
            <p className={`${s.muted} max-w-2xl text-sm`}>
              Muito além das aulas sequenciais: avalie seu nível, resolva chamados de times reais e
              consulte sintaxe na hora.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STUDY_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className={`${s.trackCard} group flex min-w-0 flex-col justify-between gap-4 p-5`}
                  style={{ ["--acc" as string]: tool.accent }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={s.techTile}
                      style={{ height: 44, width: 44, color: tool.accent }}
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className={`${s.mono} ${s.muted} inline-flex items-center gap-1 pt-1 text-[10.5px] font-bold tracking-[0.12em]`}>
                      {tool.tag}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-[16px] font-bold leading-snug tracking-tight">{tool.title}</h3>
                    <p className={`${s.muted} text-[13px] leading-relaxed`}>{tool.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ---------------- TODAS AS TRILHAS ---------------- */}
        <section id="trilhas" className="mt-16 scroll-mt-20 space-y-6" aria-labelledby="curso-titulo">
          <div className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={s.pill}>Curso</span>
                  {isCareerFiltered && (
                    <span className={s.pillBrand}>
                      ~{activeFilterMeta.estimatedHours}h estimadas · {displayedTracks.length}{" "}
                      {displayedTracks.length === 1 ? "trilha" : "trilhas"}
                    </span>
                  )}
                </div>
                <h2 id="curso-titulo" className="text-3xl font-extrabold tracking-tight">
                  {isCareerFiltered ? `Trilhas · ${activeFilterMeta.title}` : "Todas as trilhas"}
                </h2>
                <p className={`${s.muted} max-w-2xl text-sm`}>
                  {isCareerFiltered
                    ? activeFilterMeta.subtitle
                    : "Filtre por objetivo de carreira ou explore qualquer tecnologia. Os 12 segmentos acesos mostram seu avanço real."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {isCareerFiltered && (
                  <button
                    type="button"
                    onClick={() => handleFilterChange("todas")}
                    className={`${s.btn} cursor-pointer`}
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Ver todas as trilhas
                  </button>
                )}
                <span className={`${s.mono} ${s.muted} text-xs tabular-nums`}>
                  {completedAll} / {totalExercises} concluídos
                </span>
              </div>
            </div>

            {/* Filtro de Carreiras em pills isométricas */}
            <div
              className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
              role="group"
              aria-label="Filtrar trilhas por carreira"
            >
              {filterOptions.map((opt) => {
                const active = opt.id === selectedFilter;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleFilterChange(opt.id)}
                    className={`${s.opt} ${active ? s.optOn : ""} inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap cursor-pointer`}
                  >
                    <span>{opt.label}</span>
                    <span className={`${s.mono} ${s.muted} text-[10.5px] tabular-nums`}>
                      {opt.slugs.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {displayedTracks.map((t, i) => {
              const total = TRACK_TOTALS[t.slug] ?? 0;
              const done = getTrackCompletedCount(t.slug);
              const pct = total ? Math.min(1, done / total) : 0;
              const pctInt = Math.round(pct * 100);
              const examReady = pct >= 0.8;
              const brand = getTrackBrandTheme(t.slug);
              const tags = (TRACK_TAGS[t.slug] ?? []).slice(0, 3);
              const lit = Math.round(pct * 12);
              const prereqCount = Array.isArray(t.prerequisites)
                ? t.prerequisites.length
                : (t.prerequisites ?? 0);

              return (
                <article
                  key={t.slug}
                  className={`${s.trackCard} relative flex min-w-0 flex-col gap-4 p-5`}
                  style={{ ["--acc" as string]: brand.accent }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className={s.techTile} aria-hidden="true">
                      <TrackBrandIcon slug={t.slug} className="h-7 w-7" />
                    </span>
                    <div className="flex flex-col items-end gap-1 pt-0.5">
                      <span className={`${s.mono} ${s.muted} text-[10.5px] font-bold tracking-[0.12em]`}>
                        {isCareerFiltered
                          ? `ETAPA ${String(i + 1).padStart(2, "0")} · ${t.badge.toUpperCase()}`
                          : `${String(i + 1).padStart(2, "0")} · ${t.badge.toUpperCase()}`}
                      </span>
                      {examReady && (
                        <Link
                          href={`/trilha/${t.slug}/prova`}
                          className={`${s.mono} relative z-10 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider transition hover:opacity-85`}
                          style={{
                            color: "var(--iso-ok-left)",
                            background: "color-mix(in oklab, var(--iso-ok-left) 14%, var(--iso-paper))",
                            border: "1px solid color-mix(in oklab, var(--iso-ok-left) 35%, transparent)",
                          }}
                        >
                          <Award className="h-3 w-3" aria-hidden="true" />
                          Pronta p/ Prova
                        </Link>
                      )}
                    </div>
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <h3 className="text-[17px] font-bold leading-snug tracking-tight">
                      <Link
                        href={`/trilha/${t.slug}`}
                        className="after:absolute after:inset-0 after:rounded-[14px] focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-brand"
                      >
                        {t.title}
                      </Link>
                    </h3>
                    <p className={`${s.muted} line-clamp-3 text-[13px] leading-relaxed`}>
                      {t.description}
                    </p>
                  </div>

                  {tags.length > 0 && (
                    <ul className="flex flex-wrap gap-1.5">
                      {tags.map((tag) => (
                        <li key={tag} className={s.tag}>
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-auto space-y-2 pt-1">
                    <div className={s.meter} aria-hidden="true">
                      {Array.from({ length: 12 }).map((_, k) => (
                        <span key={k} data-on={k < lit ? "" : undefined} />
                      ))}
                    </div>
                    <div className={`${s.mono} ${s.muted} flex items-center justify-between text-[11px] tabular-nums`}>
                      <span className="inline-flex items-center gap-1">
                        {pctInt === 100 && (
                          <CheckCircle2
                            className="h-3.5 w-3.5"
                            style={{ color: "var(--iso-ok-left)" }}
                            aria-hidden="true"
                          />
                        )}
                        {done}/{total} exercícios ({pctInt}%)
                      </span>
                      <span className="truncate pl-2">
                        {prereqCount ? `${prereqCount} pré-req.` : "sem pré-req."}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
