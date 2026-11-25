"use client";

import Link from "next/link";
import { ArrowRight, Brain, Clock, Compass } from "lucide-react";
import { Progress } from "lopes-ui";
import { usePlatform } from "@/context/PlatformContext";
import {
  computeCompetencyMap,
  computeSpacedReviewQueue,
} from "@/lib/competency-map";
import { Pill } from "@/components/tech/Pill";

const LEVEL_VARIANT = {
  Inicial: "neutral",
  "Em evolução": "info",
  Consolidado: "primary",
  Avançado: "success",
} as const;

export function CompetencyMapCard() {
  const { progressMap } = usePlatform();
  const axes = computeCompetencyMap(progressMap);
  const srsQueue = computeSpacedReviewQueue(progressMap, 4);

  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
      <section className="gb space-y-4 rounded-2xl border border-border bg-card/85 p-5 backdrop-blur sm:p-6 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand ring-1 ring-brand/20">
              <Compass className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="text-base font-extrabold tracking-tight text-foreground">
              Mapa de Competências
            </h2>
          </div>
          <Pill variant="neutral">Domínio por eixo</Pill>
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          Avalia sua evolução real por área da engenharia de software, além do XP acumulado.
        </p>
        <div className="space-y-3.5 pt-1">
          {axes.map((axis) => (
            <div key={axis.id} className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-foreground">{axis.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground tabular-nums">
                    {axis.completed}/{axis.total} ({axis.masteryPct}%)
                  </span>
                  <Pill variant={LEVEL_VARIANT[axis.level]}>{axis.level}</Pill>
                </div>
              </div>
              <Progress
                value={axis.masteryPct}
                size="sm"
                tone={axis.masteryPct >= 80 ? "success" : "primary"}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="gb space-y-4 rounded-2xl border border-border bg-card/85 p-5 backdrop-blur sm:p-6 lg:col-span-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand ring-1 ring-brand/20">
              <Brain className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="text-base font-extrabold tracking-tight text-foreground">
              Revisão Espaçada (SRS)
            </h2>
          </div>
          <Pill variant="info">{srsQueue.length} pendentes</Pill>
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          Exercícios já concluídos que entraram na janela ideal de revisão para fixação de longo prazo.
        </p>

        {srsQueue.length === 0 ? (
          <div className="rounded-xl border-2 border-dashed border-border bg-surface-muted/30 p-5 text-center text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Nenhuma revisão vencida no momento. Conclua novos exercícios e volte em alguns dias para reforçar a memória.
          </div>
        ) : (
          <div className="space-y-2">
            {srsQueue.map((item) => (
              <Link
                key={item.key}
                href={`/trilha/${item.trilhaSlug}/${item.exercicioSlug}`}
                className="flex items-center justify-between gap-2 rounded-xl border border-border bg-surface-muted/40 px-3.5 py-2.5 text-xs hover:border-brand transition"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-foreground truncate">
                    {item.trilhaSlug} • {item.exercicioSlug.toUpperCase()}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-muted-foreground mt-0.5">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    <span>Concluído há {item.daysSinceCompleted} dia(s)</span>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-brand shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
