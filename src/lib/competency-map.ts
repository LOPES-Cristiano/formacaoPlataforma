import type { ProgressoItem } from "@/context/PlatformContext";
import { TRACK_TOTALS } from "./gamification";

export interface CompetencyAxis {
  id: string;
  label: string;
  tracks: string[];
  completed: number;
  total: number;
  masteryPct: number;
  level: "Inicial" | "Em evolução" | "Consolidado" | "Avançado";
}

export interface SpacedReviewItem {
  key: string;
  trilhaSlug: string;
  exercicioSlug: string;
  daysSinceCompleted: number;
  recommendedIntervalDays: number;
  urgency: "hoje" | "breve";
}

const COMPETENCY_AXES: Array<{ id: string; label: string; tracks: string[] }> = [
  { id: "etapa0", label: "Modelo Mental & Lógica", tracks: ["introducao"] },
  { id: "fundamentos", label: "Fundamentos (Java & JS)", tracks: ["java", "js"] },
  { id: "ferramentas", label: "Git, HTTP & Terminal", tracks: ["git-github", "http-apis", "linux-terminal"] },
  { id: "dados", label: "Banco de Dados & SQL", tracks: ["postgresql", "mysql", "oracle"] },
  { id: "backend", label: "Especialização Backend", tracks: ["spring-boot"] },
  { id: "frontend", label: "Especialização Frontend", tracks: ["html-css", "css-avancado", "web", "react-nextjs"] },
  { id: "engenharia", label: "Engenharia, DevOps & AppSec", tracks: ["devops", "seguranca", "system-design"] },
];

export function computeCompetencyMap(
  progressMap: Record<string, ProgressoItem>
): CompetencyAxis[] {
  const completedItems = Object.values(progressMap).filter(
    (p) => p.situacao === "concluido"
  );

  return COMPETENCY_AXES.map((axis) => {
    const completed = completedItems.filter((p) =>
      axis.tracks.includes(p.trilha_slug)
    ).length;
    const total = axis.tracks.reduce((acc, slug) => acc + (TRACK_TOTALS[slug] ?? 10), 0);
    const masteryPct = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;

    let level: CompetencyAxis["level"] = "Inicial";
    if (masteryPct >= 75) level = "Avançado";
    else if (masteryPct >= 40) level = "Consolidado";
    else if (masteryPct >= 10) level = "Em evolução";

    return {
      id: axis.id,
      label: axis.label,
      tracks: axis.tracks,
      completed,
      total,
      masteryPct,
      level,
    };
  });
}

/**
 * Revisão Espaçada (SRS): calcula quais exercícios concluídos entraram na janela
 * de revisão (1d, 3d, 7d, 14d, 30d), priorizando itens com mais tentativas.
 */
export function computeSpacedReviewQueue(
  progressMap: Record<string, ProgressoItem>,
  limit = 5
): SpacedReviewItem[] {
  const now = Date.now();
  const DAY_MS = 24 * 60 * 60 * 1000;
  const items: SpacedReviewItem[] = [];

  for (const [key, item] of Object.entries(progressMap)) {
    if (item.situacao !== "concluido" || !item.data_conclusao) continue;
    const completedAt = Date.parse(item.data_conclusao);
    if (Number.isNaN(completedAt)) continue;

    const daysSinceCompleted = Math.floor((now - completedAt) / DAY_MS);
    // Exercícios que exigiram mais tentativas entram em revisão mais cedo
    const recommendedIntervalDays =
      item.tentativas >= 4 ? 1 : item.tentativas >= 2 ? 3 : 7;

    if (daysSinceCompleted >= recommendedIntervalDays) {
      items.push({
        key,
        trilhaSlug: item.trilha_slug,
        exercicioSlug: item.exercicio_slug,
        daysSinceCompleted,
        recommendedIntervalDays,
        urgency: daysSinceCompleted >= recommendedIntervalDays * 2 ? "hoje" : "breve",
      });
    }
  }

  return items
    .sort((a, b) => b.daysSinceCompleted - a.daysSinceCompleted)
    .slice(0, limit);
}
