export interface LevelInfo {
  level: number;
  title: string;
  minXp: number;
  nextXp: number | null;
  progressPct: number;
  badgeVariant: "neutral" | "info" | "success" | "warning" | "primary";
}

export const LEVELS: {
  level: number;
  title: string;
  minXp: number;
  badgeVariant: LevelInfo["badgeVariant"];
}[] = [
  { level: 1, title: "Iniciante", minXp: 0, badgeVariant: "neutral" },
  { level: 2, title: "Dev Júnior", minXp: 100, badgeVariant: "info" },
  { level: 3, title: "Dev Pleno", minXp: 300, badgeVariant: "primary" },
  { level: 4, title: "Dev Sênior", minXp: 700, badgeVariant: "success" },
  { level: 5, title: "Especialista", minXp: 1500, badgeVariant: "warning" },
];

export function getLevelInfo(xp: number): LevelInfo {
  const safeXp = Math.max(0, xp || 0);
  let currentIdx = 0;
  for (let i = 0; i < LEVELS.length; i++) {
    if (safeXp >= LEVELS[i].minXp) {
      currentIdx = i;
    }
  }

  const current = LEVELS[currentIdx];
  const next = LEVELS[currentIdx + 1] ?? null;

  if (!next) {
    return {
      level: current.level,
      title: current.title,
      minXp: current.minXp,
      nextXp: null,
      progressPct: 100,
      badgeVariant: current.badgeVariant,
    };
  }

  const span = next.minXp - current.minXp;
  const gained = safeXp - current.minXp;
  const progressPct = Math.min(100, Math.max(0, Math.round((gained / span) * 100)));

  return {
    level: current.level,
    title: current.title,
    minXp: current.minXp,
    nextXp: next.minXp,
    progressPct,
    badgeVariant: current.badgeVariant,
  };
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  xpBonus: number;
  iconName: "Terminal" | "Rocket" | "Flame" | "Award" | "Layers" | "Globe" | "Sparkles" | "Crown";
  check: (stats: {
    completedCount: number;
    tracksStartedCount: number;
    tracksCompletedCount: number;
    xp: number;
    hasExecutedCode: boolean;
  }) => boolean;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: "primeiro-codigo",
    title: "Hello, World!",
    description: "Executou código no playground interativo pela primeira vez.",
    xpBonus: 10,
    iconName: "Terminal",
    check: (s) => s.hasExecutedCode || s.completedCount >= 1,
  },
  {
    id: "primeiro-exercicio",
    title: "Primeiro Passo",
    description: "Concluiu seu primeiro exercício prático na plataforma.",
    xpBonus: 25,
    iconName: "Rocket",
    check: (s) => s.completedCount >= 1,
  },
  {
    id: "cinco-exercicios",
    title: "Ritmo Constante",
    description: "Concluiu 5 exercícios práticos.",
    xpBonus: 50,
    iconName: "Flame",
    check: (s) => s.completedCount >= 5,
  },
  {
    id: "dez-exercicios",
    title: "Dezena de Ouro",
    description: "Concluiu 10 exercícios práticos.",
    xpBonus: 100,
    iconName: "Award",
    check: (s) => s.completedCount >= 10,
  },
  {
    id: "multi-trilha",
    title: "Full-Stack em Formação",
    description: "Concluiu exercícios em pelo menos 2 trilhas diferentes.",
    xpBonus: 50,
    iconName: "Layers",
    check: (s) => s.tracksStartedCount >= 2,
  },
  {
    id: "quatro-trilhas",
    title: "Poliglota Dev",
    description: "Concluiu exercícios nas 4 trilhas (Java, JS, HTML/CSS e Web).",
    xpBonus: 150,
    iconName: "Globe",
    check: (s) => s.tracksStartedCount >= 4,
  },
  {
    id: "cem-xp",
    title: "Centurião XP",
    description: "Acumulou 100 XP ou mais resolvendo desafios.",
    xpBonus: 25,
    iconName: "Sparkles",
    check: (s) => s.xp >= 100,
  },
  {
    id: "quinhentos-xp",
    title: "Lenda da Formação",
    description: "Alcançou a marca de 500 XP acumulados.",
    xpBonus: 100,
    iconName: "Crown",
    check: (s) => s.xp >= 500,
  },
];
