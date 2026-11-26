export interface LevelInfo {
  level: number;
  title: string;
  minXp: number;
  nextXp: number | null;
  progressPct: number;
  badgeVariant: "neutral" | "info" | "success" | "warning" | "primary";
}

export const TRACK_TOTALS: Record<string, number> = {
  introducao: 12,
  "git-github": 8,
  "http-apis": 8,
  "spring-boot": 24,
  "react-nextjs": 24,
  java: 90,
  js: 84,
  "html-css": 30,
  "css-avancado": 30,
  web: 35,
  mysql: 50,
  postgresql: 50,
  oracle: 50,
  "linux-terminal": 30,
  devops: 36,
  seguranca: 36,
  "system-design": 12,
};

export interface StudyStreakInfo {
  currentStreak: number;
  longestStreak: number;
  studiedToday: boolean;
  activeDates: string[];
  dailyCounts: Record<string, number>;
}

/**
 * Calcula ofensiva (streak) diária e mapa de atividade a partir das datas de conclusão.
 */
export function computeStudyStreak(
  items: Array<{ data_conclusao?: string | null; situacao?: string }>
): StudyStreakInfo {
  const dailyCounts: Record<string, number> = {};
  for (const item of items) {
    if (item.situacao && item.situacao !== "concluido") continue;
    const raw = item.data_conclusao;
    if (!raw || raw.length < 10) continue;
    const day = raw.slice(0, 10);
    dailyCounts[day] = (dailyCounts[day] ?? 0) + 1;
  }

  const activeDates = Object.keys(dailyCounts).sort();
  if (activeDates.length === 0) {
    return {
      currentStreak: 0,
      longestStreak: 0,
      studiedToday: false,
      activeDates: [],
      dailyCounts,
    };
  }

  const today = new Date();
  const toIsoDay = (d: Date) => d.toISOString().slice(0, 10);
  const todayStr = toIsoDay(today);
  const yesterday = new Date(today);
  yesterday.setUTCDate(yesterday.getUTCDate() - 1);
  const yesterdayStr = toIsoDay(yesterday);

  const dateSet = new Set(activeDates);
  const studiedToday = dateSet.has(todayStr);

  // Calcula currentStreak (a partir de hoje ou ontem)
  let currentStreak = 0;
  const cursor = new Date(studiedToday ? today : yesterday);
  if (studiedToday || dateSet.has(yesterdayStr)) {
    while (dateSet.has(toIsoDay(cursor))) {
      currentStreak += 1;
      cursor.setUTCDate(cursor.getUTCDate() - 1);
    }
  }

  // Calcula longestStreak percorrendo datas ordenadas
  let longestStreak = 1;
  let run = 1;
  for (let i = 1; i < activeDates.length; i++) {
    const prev = new Date(`${activeDates[i - 1]}T00:00:00Z`);
    const curr = new Date(`${activeDates[i]}T00:00:00Z`);
    const diffDays = Math.round((curr.getTime() - prev.getTime()) / 86_400_000);
    if (diffDays === 1) {
      run += 1;
      if (run > longestStreak) longestStreak = run;
    } else if (diffDays > 1) {
      run = 1;
    }
  }

  return {
    currentStreak,
    longestStreak: Math.max(longestStreak, currentStreak),
    studiedToday,
    activeDates,
    dailyCounts,
  };
}

export const LEVELS: {
  level: number;
  title: string;
  minXp: number;
  badgeVariant: LevelInfo["badgeVariant"];
}[] = [
  { level: 1, title: "Iniciante", minXp: 0, badgeVariant: "neutral" },
  { level: 2, title: "Dev Júnior", minXp: 150, badgeVariant: "info" },
  { level: 3, title: "Dev Pleno", minXp: 450, badgeVariant: "primary" },
  { level: 4, title: "Dev Sênior", minXp: 1000, badgeVariant: "success" },
  { level: 5, title: "Especialista", minXp: 2000, badgeVariant: "warning" },
  { level: 6, title: "Staff Engineer", minXp: 3500, badgeVariant: "primary" },
  { level: 7, title: "Principal Engineer", minXp: 6000, badgeVariant: "warning" },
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
    description: "Concluiu exercícios em pelo menos 4 trilhas diferentes.",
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
