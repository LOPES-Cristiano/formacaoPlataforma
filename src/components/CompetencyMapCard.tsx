"use client";

import Link from "next/link";
import { ArrowRight, Brain, Clock, Compass } from "lucide-react";
import { Badge, Card, Progress } from "lopes-ui";
import { usePlatform } from "@/context/PlatformContext";
import {
  computeCompetencyMap,
  computeSpacedReviewQueue,
} from "@/lib/competency-map";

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
    <div className="grid gap-4 lg:grid-cols-12 lg:items-start">
      <Card className="p-5 bg-surface lg:col-span-7 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-brand" />
            <h2 className="text-base font-bold text-foreground">
              Mapa de Competências
            </h2>
          </div>
          <Badge variant="neutral">Domínio por eixo</Badge>
        </div>
        <p className="text-xs text-muted-foreground">
          Avalia sua evolução real por área da engenharia de software (não apenas XP acumulado).
        </p>
        <div className="space-y-3">
          {axes.map((axis) => (
            <div key={axis.id} className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-foreground">{axis.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground tabular-nums">
                    {axis.completed}/{axis.total} ({axis.masteryPct}%)
                  </span>
                  <Badge variant={LEVEL_VARIANT[axis.level]}>{axis.level}</Badge>
                </div>
              </div>
              <Progress value={axis.masteryPct} />
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5 bg-surface lg:col-span-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Brain className="h-4 w-4 text-brand" />
            <h2 className="text-base font-bold text-foreground">
              Revisão Espaçada (SRS)
            </h2>
          </div>
          <Badge variant="info">{srsQueue.length} pendentes</Badge>
        </div>
        <p className="text-xs text-muted-foreground">
          Exercícios já concluídos que entraram na janela ideal de revisão para retenção de longo prazo.
        </p>

        {srsQueue.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border p-5 text-center text-xs text-muted-foreground">
            Nenhuma revisão vencida no momento. Conclua novos exercícios e volte em alguns dias para reforçar a memória!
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
                    <Clock className="h-3 w-3" />
                    <span>Concluído há {item.daysSinceCompleted} dia(s)</span>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-brand shrink-0" />
              </Link>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
