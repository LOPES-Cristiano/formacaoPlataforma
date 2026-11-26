"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Check, Play } from "lucide-react";
import { usePlatform } from "@/context/PlatformContext";
import { INTRO_LESSONS } from "@/lib/intro-lessons";
import { StaticSolid } from "./BenchFigure";
import { boxCorners, fitProjection, slabOf } from "./kit/iso-kit";
import { KIND_LABEL } from "./LessonScreen";
import s from "./IsoHome.module.css";

const BASE = "/trilha/introducao";
const LESSONS = Object.values(INTRO_LESSONS);
const MODULES = [1, 2, 3, 4].map((n) => {
  const lessons = LESSONS.filter((l) => l.moduleNumber === n);
  return { n, title: lessons[0]?.moduleTitle.replace(/^Módulo \d+ — /, "") ?? "", lessons };
});

const BLURB: Record<number, string> = {
  1: "O que é programar, quem faz o quê num sistema e como um programa nasce.",
  2: "CPU, memória, disco e o que acontece quando você aperta Enter.",
  3: "Navegador, servidor, HTTP e o caminho de uma página até a sua tela.",
  4: "Pensar em passos, decisões e repetições antes de escrever a primeira linha.",
};

/* Torre do módulo: uma camada por aula; as concluídas acendem. */
const TOWER_PROJ = fitProjection(boxCorners({ x: 0, y: 0, w: 40, d: 40, r: 0 }, 0, 34), 110, 92, { pad: 6 });
const towerLayers = (count: number) =>
  Array.from({ length: count }, (_, k) => slabOf({ x: 0, y: 0, w: 40, d: 40, r: 4 }, k * (32 / count + 1), 32 / count - 1.5, TOWER_PROJ, 6, 0.8));

function Tower({ done, total }: { done: number; total: number }) {
  const layers = useMemo(() => towerLayers(total), [total]);
  return (
    <div className="isx shrink-0" style={{ width: 86, minWidth: 86, aspectRatio: "110 / 92" }} aria-hidden="true">
      <svg className="isx-svg" viewBox="0 0 110 92" focusable="false">
        {layers.map((paths, k) => (
          <StaticSolid key={k} paths={paths} tone={k < done ? (done === total ? "ok" : "brand") : "mid"} />
        ))}
      </svg>
    </div>
  );
}

export function TrackOverview() {
  const { getExerciseProgress } = usePlatform();
  const isDone = (slug: string) => getExerciseProgress("introducao", slug)?.situacao === "concluido";
  const doneCount = LESSONS.filter((l) => isDone(l.slug)).length;
  const nextLesson = LESSONS.find((l) => !isDone(l.slug)) ?? LESSONS[0]!;

  return (
    <div className={s.root}>
      <div className="flex w-full flex-1 flex-col px-4 py-6 sm:px-6 lg:px-10 lg:py-6">
        <header className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-end">
          <div className="space-y-5">
            <span className={s.pillBrand}>Etapa 0 · sem código</span>
            <h1 className="text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl">
              Do zero absoluto: como a tecnologia <span style={{ color: "var(--iso-brand-left)" }}>realmente funciona</span>.
            </h1>
            <p className={`${s.muted} max-w-xl text-base leading-relaxed`}>
              {LESSONS.length} aulas curtas em {MODULES.length} módulos. Cada aula é uma bancada: você vê as peças se mexerem, lê um conceito por vez e
              termina com uma atividade.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={`${BASE}/${nextLesson.slug}`} className={s.btnBrand}>
                <Play className="h-4 w-4" aria-hidden="true" />
                {doneCount > 0 ? "Continuar de onde parei" : "Começar a trilha"}
              </Link>
            </div>
          </div>

          <dl className={`${s.card} grid grid-cols-3 gap-px overflow-hidden`}>
            {[
              { k: "Módulos", v: MODULES.length },
              { k: "Aulas", v: LESSONS.length },
              { k: "Concluídas", v: doneCount, brand: true },
            ].map((h) => (
              <div key={h.k} className="px-3 py-4">
                <dt className={`${s.mono} ${s.muted} text-[10px] font-bold uppercase tracking-[0.12em]`}>{h.k}</dt>
                <dd className={`${s.mono} mt-1 text-2xl font-extrabold tabular-nums`} style={h.brand ? { color: "var(--iso-brand-left)" } : undefined}>
                  {h.v}
                </dd>
              </div>
            ))}
          </dl>
        </header>

        <section className="mt-12 space-y-5" aria-label="Módulos">
          <div className="flex items-end justify-between">
            <div className="space-y-2">
              <span className={s.pill}>Curso</span>
              <h2 className="text-3xl font-extrabold tracking-tight">Módulos e aulas</h2>
            </div>
            <span className={`${s.mono} ${s.muted} text-xs`}>
              {doneCount} / {LESSONS.length} concluídas
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4">
            {MODULES.map((m) => {
              const done = m.lessons.filter((l) => isDone(l.slug)).length;
              return (
                <article key={m.n} className={`${s.card} flex min-w-0 flex-col gap-4 p-5`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1.5">
                      <span className={`${s.mono} ${s.muted} text-[10.5px] font-bold tracking-[0.12em]`}>
                        MÓDULO {String(m.n).padStart(2, "0")} · {done}/{m.lessons.length}
                      </span>
                      <h3 className="text-lg font-bold leading-snug tracking-tight">{m.title}</h3>
                      <p className={`${s.muted} text-[13px] leading-relaxed`}>{BLURB[m.n]}</p>
                    </div>
                    <Tower done={done} total={m.lessons.length} />
                  </div>

                  <ul className="space-y-1">
                    {m.lessons.map((l) => (
                      <li key={l.slug}>
                        <Link href={`${BASE}/${l.slug}`} className={s.lessonRow}>
                          <span className={`${s.navDot} ${isDone(l.slug) ? s.navDotDone : ""}`} aria-hidden="true">
                            {isDone(l.slug) ? <Check className="h-2.5 w-2.5" /> : null}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[13.5px] font-semibold">{l.title}</span>
                            <span className={`${s.mono} ${s.muted} text-[10.5px]`}>
                              {l.slug.replace("ex", "Aula ")} · {KIND_LABEL[l.activityKind]}
                            </span>
                          </span>
                          <ArrowRight className="h-4 w-4 shrink-0 opacity-50" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
