"use client";

import Link from "next/link";
import { ArrowRight, Brain, Clock, Compass } from "lucide-react";
import { usePlatform } from "@/context/PlatformContext";
import {
  computeCompetencyMap,
  computeSpacedReviewQueue,
  type CompetencyAxis,
} from "@/lib/competency-map";
import s from "@/components/iso/IsoHome.module.css";

const LEVEL_COLORS: Record<CompetencyAxis["level"], string> = {
  Inicial: "var(--iso-text-muted)",
  "Em evolução": "var(--iso-warn-left)",
  Consolidado: "var(--iso-brand-left)",
  Avançado: "var(--iso-ok-left)",
};

export function CompetencyMapCard() {
  const { progressMap } = usePlatform();
  const axes = computeCompetencyMap(progressMap);
  const srsQueue = computeSpacedReviewQueue(progressMap, 4);

  return (
    <div
      className={s.root}
      style={{ minHeight: "auto", flex: "none", background: "transparent" }}
    >
      <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
        {/* Coluna 1: Mapa de Competências */}
        <section className={`${s.card} space-y-4 p-5 sm:p-6 lg:col-span-7`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
                style={{
                  color: "var(--iso-brand-left)",
                  borderColor: "color-mix(in oklab, var(--brand) 30%, var(--iso-line))",
                  background: "color-mix(in oklab, var(--brand) 10%, var(--iso-paper))",
                }}
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="text-base font-extrabold tracking-tight">
                Mapa de Competências
              </h2>
            </div>
            <span className={s.pillBrand}>Domínio por eixo</span>
          </div>

          <p className={`text-xs leading-relaxed sm:text-sm ${s.muted}`}>
            Avalia sua evolução real por área da engenharia de software, além do XP acumulado.
          </p>

          <div className="space-y-4 pt-1">
            {axes.map((axis) => {
              const lit = Math.round((axis.masteryPct / 100) * 12);
              const accentColor =
                axis.masteryPct >= 75
                  ? "var(--iso-ok-left)"
                  : axis.masteryPct >= 40
                    ? "var(--iso-brand-left)"
                    : "var(--iso-warn-left)";

              return (
                <div
                  key={axis.id}
                  className="space-y-2"
                  style={{ ["--acc" as string]: accentColor }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-bold">{axis.label}</span>
                      {axis.tracks.slice(0, 3).map((tr) => (
                        <span key={tr} className={s.tag}>
                          {tr}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`${s.mono} ${s.muted} text-[11px] tabular-nums`}>
                        {axis.completed}/{axis.total} ({axis.masteryPct}%)
                      </span>
                      <span
                        className={s.pill}
                        style={{ color: LEVEL_COLORS[axis.level] }}
                      >
                        {axis.level}
                      </span>
                    </div>
                  </div>

                  <div className={s.meter} aria-hidden="true">
                    {Array.from({ length: 12 }).map((_, k) => (
                      <span key={k} data-on={k < lit ? "" : undefined} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Coluna 2: Revisão Espaçada (SRS) */}
        <section className={`${s.card} space-y-4 p-5 sm:p-6 lg:col-span-5`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
                style={{
                  color: "var(--iso-brand-left)",
                  borderColor: "color-mix(in oklab, var(--brand) 30%, var(--iso-line))",
                  background: "color-mix(in oklab, var(--brand) 10%, var(--iso-paper))",
                }}
              >
                <Brain className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="text-base font-extrabold tracking-tight">
                Revisão Espaçada (SRS)
              </h2>
            </div>
            <span className={srsQueue.length > 0 ? s.pillBrand : s.pill}>
              {srsQueue.length} pendentes
            </span>
          </div>

          <p className={`text-xs leading-relaxed sm:text-sm ${s.muted}`}>
            Exercícios já concluídos que entraram na janela ideal de revisão para fixação de longo
            prazo.
          </p>

          {srsQueue.length === 0 ? (
            <div className={`${s.stage} p-5 text-center text-xs leading-relaxed sm:text-sm ${s.muted}`}>
              Nenhuma revisão vencida no momento. Conclua novos exercícios e volte em alguns dias
              para reforçar a memória.
            </div>
          ) : (
            <div className="space-y-2">
              {srsQueue.map((item) => (
                <Link
                  key={item.key}
                  href={`/trilha/${item.trilhaSlug}/${item.exercicioSlug}`}
                  className={`${s.lessonRow} ${s.item} justify-between`}
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className={`${s.tag} uppercase`}>{item.trilhaSlug}</span>
                      <span className={`${s.mono} truncate text-xs font-bold`}>
                        {item.exercicioSlug.toUpperCase()}
                      </span>
                      {item.urgency === "hoje" && (
                        <span
                          className={s.pill}
                          style={{ color: "var(--iso-warn-left)" }}
                        >
                          Hoje
                        </span>
                      )}
                    </div>
                    <div className={`flex items-center gap-1 text-[11px] ${s.muted}`}>
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      <span>Concluído há {item.daysSinceCompleted} dia(s)</span>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: "var(--iso-brand-left)" }}
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
