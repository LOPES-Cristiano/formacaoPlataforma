"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BookOpenCheck, Check, Copy, Play, RotateCcw, Search, X } from "lucide-react";
import { toast } from "lopes-ui";
import { CHEATSHEETS } from "@/lib/cheatsheets-data";
import { TRACKS } from "@/lib/track-meta";
import { MarkdownDoc } from "@/components/MarkdownDoc";
import { BenchFigure } from "@/components/iso/BenchFigure";
import {
  BOUNCY,
  BZ,
  makeScene,
  sinkTo,
  type Group,
  type PartDef,
  type Scene,
} from "@/components/iso/kit/scene";
import { TrackBrandIcon, getTrackBrandTheme } from "@/components/tech/TrackBrandIcon";
import s from "@/components/iso/IsoHome.module.css";

const TRACK_LABELS: Record<string, string> = {
  introducao: "Etapa 0",
  "git-github": "Git & GitHub",
  "http-apis": "HTTP & APIs",
  "spring-boot": "Spring Boot",
  "react-nextjs": "React & Next.js",
  java: "Java 25",
  js: "JavaScript",
  "html-css": "HTML & CSS",
  "css-avancado": "CSS Avançado",
  web: "Web & DOM",
  mysql: "MySQL",
  postgresql: "PostgreSQL",
  oracle: "Oracle SQL",
  "linux-terminal": "Linux & Bash",
  devops: "DevOps",
  seguranca: "Segurança",
  "system-design": "System Design",
};

/* ============================================================================
   MINI-CENA ISOMÉTRICA (2 PASSOS): FICHÁRIO DE SINTAXE -> CONSOLE PLAYGROUND
   ============================================================================ */

const INDEX_CARDS = Array.from({ length: 8 }, (_, i) => ({
  i,
  col: i % 4,
  row: Math.floor(i / 4),
})).filter((c) => c.i !== 5); // posição 5 é o cartão destacado `snip-card`

const PG_LINES = [44, 30, 50, 26];

const COLA_PARTS: PartDef[] = [
  // Estante / Fichário de Cartões de Sintaxe (esquerda: x 24..132, y 38..146)
  {
    id: "rack-base",
    kind: "slab",
    tone: "base",
    r: 4,
    bevel: 0.8,
    ariaLabel: "Fichário de cartões de sintaxe",
    enter: () => ({ h: 0 }),
  },
  ...INDEX_CARDS.map(
    ({ i }): PartDef => ({
      id: `idx-${i}`,
      kind: "slab",
      tone: i % 3 === 0 ? "ink" : "mid",
      r: 1.6,
      steps: 3,
      bevel: 0.5,
      ariaLabel: "Consultar fichário",
      enter: sinkTo(BZ),
    }),
  ),
  {
    id: "snip-card",
    kind: "slab",
    tone: "brand",
    r: 2,
    steps: 3,
    bevel: 0.6,
    hatch: true,
    label: "CODE",
    labelSize: 6.5,
    spring: BOUNCY,
    ariaLabel: "Cartão de sintaxe selecionado",
    enter: sinkTo(BZ),
  },

  // Console do Playground (direita: x 156..274, y 36..136)
  {
    id: "pg-body",
    kind: "slab",
    tone: "ink",
    r: 7,
    bevel: 1.1,
    ariaLabel: "Console do Playground",
    enter: () => ({ h: 0 }),
  },
  {
    id: "pg-screen",
    kind: "slab",
    tone: "screen",
    r: 3,
    steps: 4,
    ariaLabel: "Tela do Playground",
    enter: sinkTo(BZ),
  },
  {
    id: "pg-slot",
    kind: "slab",
    tone: "mid",
    r: 2,
    steps: 3,
    bevel: 0.5,
    enter: sinkTo(BZ),
  },
  ...PG_LINES.map(
    (_, k): PartDef => ({
      id: `pg-ln${k}`,
      kind: "slab",
      tone: k === 3 ? "ok" : k % 2 === 1 ? "mid" : "brand",
      r: 0.8,
      steps: 2,
      enter: () => ({ w: 0 }),
      bias: 2,
    }),
  ),
  {
    id: "pg-cur",
    kind: "slab",
    tone: "ok",
    r: 0.5,
    steps: 2,
    blink: true,
    enter: () => ({ w: 0 }),
    bias: 2,
  },
  {
    id: "pg-led",
    kind: "cyl",
    tone: "ok",
    steps: 20,
    glow: true,
    enter: sinkTo(BZ),
  },
];

function createColaScene(totalCards: number, totalTechs: number): Scene {
  const baseRack = (): Group => {
    const g: Group = {
      "rack-base": { x: 24, y: 38, w: 108, d: 108, z: BZ, h: 8 },
    };
    for (const { i, col, row } of INDEX_CARDS) {
      g[`idx-${i}`] = {
        x: 33 + col * 23,
        y: 48 + row * 46,
        w: 15,
        d: 34,
        z: BZ + 8,
        h: 26,
      };
    }
    return g;
  };

  const baseConsole = (active: boolean): Group => {
    const g: Group = {
      "pg-body": { x: 156, y: 36, w: 118, d: 100, z: BZ, h: 22 },
      "pg-screen": { x: 166, y: 46, w: 72, d: 80, z: BZ + 22, h: 1.2 },
      "pg-slot": { x: 246, y: 52, w: 20, d: 44, z: BZ + 22, h: 3.5 },
      "pg-led": {
        x: 252,
        y: 108,
        w: 10,
        d: 10,
        z: BZ + 22,
        h: 3,
        g: active ? 1 : 0.15,
      },
    };
    PG_LINES.forEach((w, k) => {
      g[`pg-ln${k}`] = {
        x: 173,
        y: 56 + k * 14,
        w: active ? w : Math.round(w * 0.35),
        d: 4.5,
        z: BZ + 23.2,
        h: 0.9,
        delay: active ? 140 + k * 70 : 0,
      };
    });
    if (active) {
      g["pg-cur"] = {
        x: 173 + PG_LINES[3]! + 4,
        y: 56 + 3 * 14,
        w: 3,
        d: 4.5,
        z: BZ + 23.2,
        h: 0.9,
        delay: 420,
      };
    }
    return g;
  };

  // Passo 0: Cartão salta do fichário pronto p/ copiar
  const pose0: Group = {
    ...baseRack(),
    ...baseConsole(false),
    "snip-card": { x: 56, y: 94, w: 15, d: 34, z: BZ + 32, h: 28 },
  };

  // Passo 1: Cartão encaixa no console do Playground e roda ao vivo
  const pose1: Group = {
    ...baseRack(),
    ...baseConsole(true),
    "snip-card": { x: 249, y: 58, w: 14, d: 32, z: BZ + 25.5, h: 18 },
  };

  return makeScene({
    parts: COLA_PARTS,
    poses: [pose0, pose1],
    height: 310,
    wires: [
      {
        id: "w-rack-pg",
        points: [
          [132, 92, BZ + 0.6],
          [156, 92, BZ + 0.6],
        ],
        steps: [1],
        tone: "ok",
      },
    ],
    callouts: [
      {
        id: "cola-c0",
        part: "snip-card",
        text: `${totalCards} cartões · ${totalTechs} stacks`,
        tone: "brand",
        steps: [0],
        stem: 20,
      },
      {
        id: "cola-c1",
        part: "pg-screen",
        text: "Testar no Playground ✓",
        tone: "ok",
        steps: [1],
        stem: 26,
      },
    ],
  });
}

export default function ColaDevPage() {
  const [filtroTrilha, setFiltroTrilha] = useState("todas");
  const [busca, setBusca] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [benchStep, setBenchStep] = useState<0 | 1>(0);

  // Todas as trilhas presentes em CHEATSHEETS (ordenadas pela formação)
  const filters = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of CHEATSHEETS) {
      counts.set(item.track, (counts.get(item.track) ?? 0) + 1);
    }

    const canonicalOrder = TRACKS.map((t) => t.slug as string);
    const allPresent = Array.from(counts.keys()).sort((a, b) => {
      const ia = canonicalOrder.indexOf(a);
      const ib = canonicalOrder.indexOf(b);
      if (ia === -1 && ib === -1) return a.localeCompare(b);
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });

    return [
      { value: "todas", label: "Todas", count: CHEATSHEETS.length },
      ...allPresent.map((slug) => ({
        value: slug,
        label: TRACK_LABELS[slug] ?? slug,
        count: counts.get(slug) ?? 0,
      })),
    ];
  }, []);

  const totalTechs = filters.length - 1;

  const scene = useMemo(
    () => createColaScene(CHEATSHEETS.length, totalTechs),
    [totalTechs],
  );

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return CHEATSHEETS.filter((item) => {
      if (filtroTrilha !== "todas" && item.track !== filtroTrilha) return false;
      if (!q) return true;
      const trackName = (TRACK_LABELS[item.track] ?? item.track).toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        trackName.includes(q)
      );
    });
  }, [busca, filtroTrilha]);

  function handleCopy(id: string, code: string) {
    navigator.clipboard?.writeText(code).then(() => {
      setCopiedId(id);
      toast.info("Código copiado!");
      setTimeout(() => setCopiedId(null), 1800);
    });
  }

  const hasActiveFilter = filtroTrilha !== "todas" || busca.trim().length > 0;

  return (
    <div className={s.root}>
      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col space-y-8 px-4 py-6 pb-24 sm:px-6 md:pb-12 lg:px-8 lg:py-8">
        {/* ===================================================================
            HEADER EM 2 COLUNAS: PROPOSTA + HUD NUMÉRICO + FICHÁRIO ISOMÉTRICO
            =================================================================== */}
        <header className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Coluna Esquerda: Título + HUD */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="space-y-3.5">
              <span className={s.pillBrand}>
                <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Cola Dev · Referência de Bolso
              </span>
              <h1 className="text-2xl font-black leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                Sintaxe na{" "}
                <span style={{ color: "var(--iso-brand-left)" }}>ponta dos dedos</span>.
              </h1>
              <p className={`${s.muted} max-w-xl text-sm leading-relaxed sm:text-base`}>
                Esqueceu como funciona um Stream no Java 25, uma CTE no PostgreSQL, Hooks no React ou Flexbox no CSS? Consulte cartões diretos ao ponto, copie em 1 clique ou execute direto no Playground.
              </p>
            </div>

            <dl className={`${s.card} grid grid-cols-3 gap-px overflow-hidden`}>
              <div className="min-w-0 px-2.5 py-3 sm:px-4 sm:py-3.5">
                <dt className={`${s.mono} ${s.muted} truncate text-[9.5px] font-bold uppercase tracking-[0.06em] sm:text-[10px] sm:tracking-[0.12em]`}>
                  Cartões
                </dt>
                <dd className={`${s.mono} mt-1 text-xl font-extrabold tabular-nums sm:text-2xl`}>
                  {CHEATSHEETS.length}
                </dd>
              </div>
              <div className="min-w-0 px-2.5 py-3 sm:px-4 sm:py-3.5">
                <dt className={`${s.mono} ${s.muted} truncate text-[9.5px] font-bold uppercase tracking-[0.06em] sm:text-[10px] sm:tracking-[0.12em]`}>
                  Tecnologias
                </dt>
                <dd className={`${s.mono} mt-1 text-xl font-extrabold tabular-nums sm:text-2xl`}>
                  {totalTechs}
                </dd>
              </div>
              <div className="min-w-0 px-2.5 py-3 sm:px-4 sm:py-3.5">
                <dt className={`${s.mono} ${s.muted} truncate text-[9.5px] font-bold uppercase tracking-[0.06em] sm:text-[10px] sm:tracking-[0.12em]`}>
                  Exibindo
                </dt>
                <dd
                  className={`${s.mono} mt-1 text-xl font-extrabold tabular-nums sm:text-2xl`}
                  style={{ color: "var(--iso-brand-left)" }}
                >
                  {filtrados.length}
                </dd>
              </div>
            </dl>
          </div>

          {/* Coluna Direita: Mini-Cena Isométrica (Fichário -> Playground) */}
          <div className={`${s.stage} flex flex-col justify-between overflow-hidden lg:col-span-6`}>
            <div className={`flex flex-wrap items-center justify-between gap-2 border-b ${s.line} px-4 py-2.5`}>
              <span className={s.pill}>Fichário de Sintaxe</span>
              <div className="flex items-center gap-1.5" role="group" aria-label="Modo da bancada">
                <button
                  type="button"
                  aria-pressed={benchStep === 0}
                  onClick={() => setBenchStep(0)}
                  className={`${s.opt} ${benchStep === 0 ? s.optOn : ""} px-2.5 py-1 text-[11px] cursor-pointer`}
                >
                  01 Consultar
                </button>
                <button
                  type="button"
                  aria-pressed={benchStep === 1}
                  onClick={() => setBenchStep(1)}
                  className={`${s.opt} ${benchStep === 1 ? s.optOn : ""} px-2.5 py-1 text-[11px] cursor-pointer`}
                >
                  02 Playground
                </button>
              </div>
            </div>

            <div className="relative flex flex-1 items-center justify-center px-2 py-2">
              <BenchFigure
                scene={scene}
                step={benchStep}
                tilt
                label={
                  benchStep === 0
                    ? "Fichário isométrico com cartão de sintaxe destacado para consulta rápida"
                    : "Cartão de sintaxe encaixado no console do Playground para execução imediata"
                }
                onPartClick={(partId) => {
                  if (partId.startsWith("pg-")) setBenchStep(1);
                  else if (partId.startsWith("rack-") || partId.startsWith("idx-")) setBenchStep(0);
                  else setBenchStep((prev) => (prev === 0 ? 1 : 0));
                }}
              />
            </div>

            <div className={`grid grid-cols-2 gap-2 border-t ${s.line} px-4 py-2.5`}>
              {[
                { idx: 0 as const, label: "01 Selecionar & Copiar" },
                { idx: 1 as const, label: "02 Testar no Console" },
              ].map((st) => (
                <button
                  key={st.label}
                  type="button"
                  aria-pressed={benchStep === st.idx}
                  onClick={() => setBenchStep(st.idx)}
                  className="text-left cursor-pointer"
                >
                  <div className={s.step}>
                    <div
                      className={s.stepFill}
                      style={{
                        transform: benchStep === st.idx ? "scaleX(1)" : "scaleX(0)",
                        transition: "transform 0.25s ease",
                      }}
                    />
                  </div>
                  <span
                    className={`${s.mono} mt-1 block truncate text-[10px] font-bold uppercase tracking-[0.08em] ${
                      benchStep === st.idx ? "" : s.muted
                    }`}
                  >
                    {st.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* ===================================================================
            BARRA DE BUSCA EM TEMPO REAL + FILTROS DE TODAS AS TRILHAS
            =================================================================== */}
        <section
          aria-label="Filtros e busca de sintaxe"
          className={`${s.card} z-20 space-y-3 p-3.5 sm:sticky sm:top-[4.25rem] backdrop-blur-xl`}
        >
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search
                className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${s.muted}`}
                aria-hidden="true"
              />
              <input
                type="search"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Buscar sintaxe, comando ou conceito (ex: printf, reduce, JSONB, flexbox, chmod)..."
                aria-label="Buscar sintaxe"
                className="w-full rounded-lg border py-2 pl-10 pr-9 text-sm focus:outline-none"
                style={{
                  borderColor: "var(--iso-line)",
                  background: "var(--iso-stage)",
                  color: "var(--iso-text)",
                }}
              />
              {busca && (
                <button
                  type="button"
                  aria-label="Limpar busca"
                  onClick={() => setBusca("")}
                  className={`${s.mini} absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer`}
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={() => {
                  setFiltroTrilha("todas");
                  setBusca("");
                }}
                className={`${s.btn} shrink-0 text-xs cursor-pointer`}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Limpar filtros
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filtrar por tecnologia"
            className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
          >
            {filters.map((f) => {
              const active = filtroTrilha === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFiltroTrilha(f.value)}
                  className={`${s.opt} ${
                    active ? s.optOn : ""
                  } inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap px-3 py-1.5 text-xs cursor-pointer`}
                >
                  {f.value !== "todas" && (
                    <TrackBrandIcon slug={f.value} className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>{f.label}</span>
                  <span className={`${s.mono} ${s.muted} text-[10px]`}>{f.count}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* ===================================================================
            GRADE DE CARTÕES DE SINTAXE
            =================================================================== */}
        {filtrados.length === 0 ? (
          <div className={`${s.stage} space-y-3 p-10 text-center`}>
            <Search className={`mx-auto h-8 w-8 ${s.muted}`} aria-hidden="true" />
            <p className="text-base font-extrabold">Nenhum cartão encontrado</p>
            <p className={`${s.muted} text-sm`}>
              Tente outro termo de busca ou volte para o filtro &quot;Todas&quot;.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => {
                  setFiltroTrilha("todas");
                  setBusca("");
                }}
                className={`${s.btn} text-xs cursor-pointer`}
              >
                Exibir todos os {CHEATSHEETS.length} cartões
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)] items-stretch gap-5 md:grid-cols-2">
            {filtrados.map((item) => {
              const brand = getTrackBrandTheme(item.track);
              const isCopied = copiedId === item.id;
              return (
                <article
                  key={item.id}
                  className={`${s.trackCard} flex h-full min-w-0 flex-col justify-between gap-4 p-5 sm:p-6`}
                  style={{ ["--acc" as string]: brand.accent }}
                >
                  <div className="min-w-0 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={s.pillBrand}>
                          <TrackBrandIcon slug={item.track} className="h-3.5 w-3.5" />
                          {TRACK_LABELS[item.track] ?? item.track}
                        </span>
                        <span className={s.tag}>{item.category}</span>
                      </div>
                      <span className={`${s.mono} ${s.muted} text-[10.5px] uppercase`}>
                        {item.playgroundLang}
                      </span>
                    </div>

                    <h2 className="text-lg font-extrabold leading-snug tracking-tight">
                      {item.title}
                    </h2>

                    <p className={`${s.muted} text-sm leading-relaxed`}>{item.summary}</p>

                    <div className="min-w-0 max-w-full overflow-x-auto">
                      <MarkdownDoc content={`\`\`\`${item.playgroundLang}\n${item.code}\n\`\`\``} />
                    </div>
                  </div>

                  <div className={`flex flex-wrap items-center justify-end gap-2 border-t ${s.line} pt-4`}>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, item.code)}
                      className={`${s.btn} text-xs cursor-pointer`}
                    >
                      {isCopied ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5"
                            style={{ color: "var(--iso-ok-left)" }}
                            aria-hidden="true"
                          />
                          Copiado
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copiar
                        </>
                      )}
                    </button>

                    <Link
                      href={`/playground?lang=${item.playgroundLang}&snippet=${encodeURIComponent(item.id)}`}
                      className={`${s.btnBrand} text-xs`}
                    >
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      Testar no Playground
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
