"use client";

import { useEffect, useMemo, useRef } from "react";
import { CalendarDays } from "lucide-react";
import s from "@/components/iso/IsoHome.module.css";

export interface ActivityHeatmapProps {
  dailyCounts: Record<string, number>;
  title?: string;
}

interface HeatmapCell {
  dateStr: string;
  count: number;
  isFuture: boolean;
}

const WEEKS = 53;
const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

function toIsoDay(d: Date): string {
  const year = d.getUTCFullYear();
  const month = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getIntensityClass(count: number, isFuture: boolean): string {
  if (isFuture) return "bg-transparent border-transparent pointer-events-none";
  if (count <= 0) return "bg-background/80 border-[var(--iso-line)]";
  if (count === 1) return "bg-emerald-500/30 border-emerald-500/35";
  if (count === 2) return "bg-emerald-500/60 border-emerald-500/55";
  return "bg-emerald-500 border-emerald-600/65";
}

const WEEKDAY_LABELS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

export function ActivityHeatmap({
  dailyCounts,
  title = "Atividade de estudos (últimos 12 meses)",
}: ActivityHeatmapProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const { weeks, monthLabels, totalInPeriod, activeDays } = useMemo(() => {
    const now = new Date();
    const todayUtc = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
    );
    const todayDow = todayUtc.getUTCDay(); // 0 = Dom .. 6 = Sáb

    // 53 colunas (semanas), começando no domingo de 52 semanas atrás
    const startDate = new Date(todayUtc);
    startDate.setUTCDate(startDate.getUTCDate() - ((WEEKS - 1) * 7 + todayDow));

    const builtWeeks: HeatmapCell[][] = [];
    const labels: string[] = [];
    let total = 0;
    let active = 0;
    let lastMonth = -1;

    const cursor = new Date(startDate);
    for (let w = 0; w < WEEKS; w++) {
      const column: HeatmapCell[] = [];
      const month = cursor.getUTCMonth();
      labels.push(month !== lastMonth ? MONTHS[month] : "");
      lastMonth = month;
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
      monthLabels: labels,
      totalInPeriod: total,
      activeDays: active,
    };
  }, [dailyCounts]);

  // Em telas estreitas, começa mostrando as semanas mais recentes.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);

  return (
    <div className={`${s.root} ${s.card} !min-h-0 !flex-none space-y-4 p-5 sm:p-6`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <CalendarDays
            className="h-4 w-4 shrink-0"
            style={{ color: "var(--iso-brand-left)" }}
            aria-hidden="true"
          />
          <h3 className="text-sm font-extrabold tracking-tight">{title}</h3>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className={s.pillBrand}>
            {totalInPeriod} {totalInPeriod === 1 ? "exercício" : "exercícios"}
          </span>
          <span className={s.pill}>
            {activeDays} {activeDays === 1 ? "dia ativo" : "dias ativos"}
          </span>
        </div>
      </div>

      <div className={`${s.stage} p-3.5`}>
        <div ref={scrollRef} className="thin-scrollbar overflow-x-auto pb-1">
          <div className="flex min-w-max items-start gap-2">
            {/* Rótulos dos dias da semana */}
            <div
              className={`${s.mono} ${s.muted} sticky left-0 z-[1] mt-[18px] grid select-none grid-rows-7 gap-1 pr-1.5 text-[10px] leading-none`}
              style={{ backgroundColor: "var(--iso-stage)" }}
              aria-hidden="true"
            >
              {WEEKDAY_LABELS.map((label, idx) => (
                <span key={label} className="flex h-3.5 items-center justify-end sm:h-[18px]">
                  {idx === 1 || idx === 3 || idx === 5 ? label : ""}
                </span>
              ))}
            </div>

            <div className="space-y-1">
              {/* Rótulos dos meses */}
              <div
                className={`${s.mono} ${s.muted} grid select-none auto-cols-[18px] grid-flow-col gap-0 text-[10px] uppercase leading-none sm:auto-cols-[22px]`}
                aria-hidden="true"
              >
                {monthLabels.map((label, i) => (
                  <span key={i} className="h-3.5 whitespace-nowrap">
                    {label}
                  </span>
                ))}
              </div>

              {/* Grade de 53 semanas x 7 dias */}
              <div className="grid grid-flow-col grid-rows-7 gap-1" role="grid" aria-label={title}>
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
                        className={`h-3.5 w-3.5 rounded-[4px] border transition-colors sm:h-[18px] sm:w-[18px] ${getIntensityClass(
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
        </div>
      </div>

      {/* Legenda */}
      <div className={`flex flex-wrap items-center justify-between gap-2 border-t ${s.line} pt-3 text-[11px] ${s.muted}`}>
        <span className={s.mono}>Últimos 12 meses de prática</span>
        <div className="inline-flex items-center gap-1.5" aria-label="Legenda de intensidade">
          <span>Menos</span>
          <span
            className={`h-3 w-3 rounded-[3px] border ${s.line} bg-background/80`}
            title="0 exercícios"
          />
          <span
            className="h-3 w-3 rounded-[3px] border border-emerald-500/35 bg-emerald-500/30"
            title="1 exercício"
          />
          <span
            className="h-3 w-3 rounded-[3px] border border-emerald-500/55 bg-emerald-500/60"
            title="2 exercícios"
          />
          <span
            className="h-3 w-3 rounded-[3px] border border-emerald-600/65 bg-emerald-500"
            title="3 ou mais exercícios"
          />
          <span>Mais</span>
        </div>
      </div>
    </div>
  );
}
