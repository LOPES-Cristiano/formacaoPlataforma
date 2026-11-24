"use client";

import { useMemo } from "react";
import { CalendarDays } from "lucide-react";

interface ActivityHeatmapProps {
  dailyCounts: Record<string, number>;
  title?: string;
}

interface HeatmapCell {
  dateStr: string;
  count: number;
  isFuture: boolean;
}

function toIsoDay(d: Date): string {
  const year = d.getUTCFullYear();
  const month = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getIntensityClass(count: number, isFuture: boolean): string {
  if (isFuture) return "bg-transparent border-transparent pointer-events-none";
  if (count <= 0) return "bg-surface-muted border-border/60";
  if (count === 1) return "bg-emerald-500/30 border-emerald-500/30";
  if (count === 2) return "bg-emerald-500/60 border-emerald-500/50";
  return "bg-emerald-500 border-emerald-600/60";
}

const WEEKDAY_LABELS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

export function ActivityHeatmap({
  dailyCounts,
  title = "Atividade de Estudos (últimas 13 semanas)",
}: ActivityHeatmapProps) {
  const { weeks, totalInPeriod, activeDays } = useMemo(() => {
    const now = new Date();
    const todayUtc = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
    );
    const todayDow = todayUtc.getUTCDay(); // 0 = Dom .. 6 = Sáb

    // 13 colunas (semanas), começando no domingo de 12 semanas atrás
    const startDate = new Date(todayUtc);
    startDate.setUTCDate(startDate.getUTCDate() - (12 * 7 + todayDow));

    const builtWeeks: HeatmapCell[][] = [];
    let total = 0;
    let active = 0;

    const cursor = new Date(startDate);
    for (let w = 0; w < 13; w++) {
      const column: HeatmapCell[] = [];
      for (let d = 0; d < 7; d++) {
        const isFuture = cursor.getTime() > todayUtc.getTime();
        const dateStr = toIsoDay(cursor);
        const count = isFuture ? 0 : (dailyCounts[dateStr] ?? 0);
        if (!isFuture && count > 0) {
          total += count;
          active += 1;
        }
        column.push({ dateStr, count, isFuture });
        cursor.setUTCDate(cursor.getUTCDate() + 1);
      }
      builtWeeks.push(column);
    }

    return {
      weeks: builtWeeks,
      totalInPeriod: total,
      activeDays: active,
    };
  }, [dailyCounts]);

  return (
    <div className="rounded-xl border border-border bg-card p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-brand shrink-0" aria-hidden="true" />
          <h3 className="text-sm font-bold text-foreground">{title}</h3>
        </div>
        <p className="text-xs text-muted-foreground tabular-nums">
          <strong className="font-semibold text-foreground">{totalInPeriod}</strong>{" "}
          {totalInPeriod === 1 ? "exercício" : "exercícios"} em{" "}
          <strong className="font-semibold text-foreground">{activeDays}</strong>{" "}
          {activeDays === 1 ? "dia ativo" : "dias ativos"}
        </p>
      </div>

      <div className="overflow-x-auto thin-scrollbar pb-1">
        <div className="inline-flex items-start gap-2 min-w-max">
          {/* Rótulos dos dias da semana */}
          <div
            className="grid grid-rows-7 gap-1.5 pr-1 text-[10px] leading-none text-muted-foreground select-none"
            aria-hidden="true"
          >
            {WEEKDAY_LABELS.map((label, idx) => (
              <span
                key={label}
                className="flex h-3.5 sm:h-4 items-center justify-end"
              >
                {idx === 1 || idx === 3 || idx === 5 ? label : ""}
              </span>
            ))}
          </div>

          {/* Grade de 13 semanas x 7 dias */}
          <div
            className="grid grid-flow-col grid-rows-7 gap-1.5"
            role="grid"
            aria-label={title}
          >
            {weeks.map((week, wIdx) =>
              week.map((cell, dIdx) => {
                const tooltip = `${cell.dateStr}: ${cell.count} ${
                  cell.count === 1 ? "exercício" : "exercícios"
                }`;
                return (
                  <div
                    key={`${wIdx}-${dIdx}-${cell.dateStr}`}
                    role="gridcell"
                    title={cell.isFuture ? undefined : tooltip}
                    aria-label={cell.isFuture ? undefined : tooltip}
                    className={`h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-[4px] border transition-colors ${getIntensityClass(
                      cell.count,
                      cell.isFuture
                    )}`}
                  />
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Legenda */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-border/60 text-[11px] text-muted-foreground">
        <span>Últimos ~91 dias de prática contínua</span>
        <div className="inline-flex items-center gap-1.5" aria-label="Legenda de intensidade">
          <span>Menos</span>
          <span
            className="h-3 w-3 rounded-[3px] border border-border/60 bg-surface-muted"
            title="0 exercícios"
          />
          <span
            className="h-3 w-3 rounded-[3px] border border-emerald-500/30 bg-emerald-500/30"
            title="1 exercício"
          />
          <span
            className="h-3 w-3 rounded-[3px] border border-emerald-500/50 bg-emerald-500/60"
            title="2 exercícios"
          />
          <span
            className="h-3 w-3 rounded-[3px] border border-emerald-600/60 bg-emerald-500"
            title="3 ou mais exercícios"
          />
          <span>Mais</span>
        </div>
      </div>
    </div>
  );
}
