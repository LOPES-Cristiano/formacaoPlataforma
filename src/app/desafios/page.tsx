"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Bug,
  CheckCircle2,
  Eye,
  FilterX,
  HelpCircle,
  Puzzle,
  RotateCcw,
  Sparkles,
  Target,
  XCircle,
  Zap,
} from "lucide-react";
import { toast } from "lopes-ui";
import {
  CHALLENGES_BANK,
  type ChallengeCategory,
  type ChallengeDifficulty,
  type ChallengeItem,
  type ChallengeTrack,
} from "@/lib/challenges-bank";
import { usePlatform } from "@/context/PlatformContext";
import { InlineCodeChallengeCard } from "@/components/InlineCodeChallengeCard";
import { SmartReviewWidget } from "@/components/SmartReviewWidget";
import { BenchFigure } from "@/components/iso/BenchFigure";
import {
  BOUNCY,
  BZ,
  LIVE_FIT,
  makeScene,
  sinkTo,
  type Group,
  type PartDef,
  type Scene,
} from "@/components/iso/kit/scene";
import s from "@/components/iso/IsoHome.module.css";

/* ------------------------------------------------------------------ */
/* Metadados das modalidades, dificuldades e trilhas                   */
/* ------------------------------------------------------------------ */

const CATEGORY_META: Record<
  ChallengeCategory,
  {
    label: string;
    shortLabel: string;
    icon: typeof HelpCircle;
    step: number;
    machineTitle: string;
    machineNote: string;
  }
> = {
  fixacao: {
    label: "Fixação",
    shortLabel: "Fixação",
    icon: HelpCircle,
    step: 1,
    machineTitle: "Leitor de Conceitos",
    machineNote: "Valida fundamentos essenciais comparando alternativas diretas sem pegadinhas.",
  },
  complete: {
    label: "Complete o código",
    shortLabel: "Complete",
    icon: Puzzle,
    step: 2,
    machineTitle: "Bancada de Encaixe Sintático",
    machineNote: "A peça de código desce na lacuna exata para destravar a expressão.",
  },
  erro: {
    label: "Caça ao bug",
    shortLabel: "Caça ao bug",
    icon: Bug,
    step: 3,
    machineTitle: "Scanner Óptico de Anomalias",
    machineNote: "A lupa inspeciona o bloco defeituoso em vermelho para isolar a causa raiz.",
  },
  previsao: {
    label: "Previsão de saída",
    shortLabel: "Previsão",
    icon: Eye,
    step: 4,
    machineTitle: "Console de Execução Mental",
    machineNote: "Simule o código de cabeça antes do terminal emitir o resultado na saída.",
  },
};

const DIFFICULTY_META: Record<
  ChallengeDifficulty,
  { label: string; color: string }
> = {
  facil: { label: "Fácil", color: "var(--iso-ok-left)" },
  medio: { label: "Médio", color: "var(--iso-brand-left)" },
  dificil: { label: "Difícil", color: "var(--iso-warn-left)" },
  especialista: { label: "Especialista", color: "#d2453d" },
};

const ALL_TRACK_OPTIONS: Array<{ value: "todas" | ChallengeTrack; label: string }> = [
  { value: "todas", label: "Todas as trilhas" },
  { value: "introducao", label: "Introdução" },
  { value: "git-github", label: "Git & GitHub" },
  { value: "http-apis", label: "HTTP & APIs" },
  { value: "java", label: "Java 25" },
  { value: "spring-boot", label: "Spring Boot" },
  { value: "js", label: "JavaScript" },
  { value: "html-css", label: "HTML & CSS" },
  { value: "css-avancado", label: "CSS Avançado" },
  { value: "web", label: "Web Completo" },
  { value: "react-nextjs", label: "React & Next.js" },
  { value: "mysql", label: "MySQL" },
  { value: "postgresql", label: "PostgreSQL" },
  { value: "oracle", label: "Oracle SQL" },
  { value: "linux-terminal", label: "Linux & Bash" },
  { value: "devops", label: "DevOps" },
  { value: "seguranca", label: "Segurança" },
  { value: "system-design", label: "System Design" },
];

const DIFFICULTY_OPTIONS: Array<{ value: "todas" | ChallengeDifficulty; label: string }> = [
  { value: "todas", label: "Todas as dificuldades" },
  { value: "facil", label: "Fácil" },
  { value: "medio", label: "Médio" },
  { value: "dificil", label: "Difícil" },
  { value: "especialista", label: "Especialista" },
];

const OPTION_LETTERS = ["A", "B", "C", "D", "E"];

/* ------------------------------------------------------------------ */
/* Cena Isométrica Viva das 4 Modalidades                              */
/* ------------------------------------------------------------------ */

const ARENA_PARTS: PartDef[] = [
  // 1. Fixação (Leitor de Conceitos)
  {
    id: "quiz-base",
    kind: "slab",
    tone: "base",
    r: 4,
    bevel: 0.8,
    ariaLabel: "Filtrar por Fixação",
    enter: () => ({ h: 0 }),
  },
  {
    id: "quiz-opt0",
    kind: "slab",
    tone: "mid",
    r: 2,
    steps: 3,
    bevel: 0.5,
    label: "A",
    labelSize: 7.5,
    ariaLabel: "Modalidade Fixação",
    enter: sinkTo(BZ),
  },
  {
    id: "quiz-opt1",
    kind: "slab",
    tone: "ok",
    r: 2,
    steps: 3,
    bevel: 0.6,
    hatch: true,
    label: "B",
    labelSize: 8,
    spring: BOUNCY,
    ariaLabel: "Alternativa correta em Fixação",
    enter: (p) => ({ z: p.z + 36 }),
  },
  {
    id: "quiz-opt2",
    kind: "slab",
    tone: "mid",
    r: 2,
    steps: 3,
    bevel: 0.5,
    label: "C",
    labelSize: 7.5,
    ariaLabel: "Modalidade Fixação",
    enter: sinkTo(BZ),
  },
  {
    id: "quiz-lamp",
    kind: "cyl",
    tone: "ok",
    steps: 24,
    bevel: 0.4,
    glow: true,
    ariaLabel: "Indicador de resposta correta",
    enter: sinkTo(BZ),
  },

  // 2. Complete o Código (Peça encaixando na lacuna)
  {
    id: "comp-base",
    kind: "slab",
    tone: "ink",
    r: 5,
    bevel: 1,
    ariaLabel: "Filtrar por Complete o código",
    enter: () => ({ h: 0 }),
  },
  {
    id: "comp-left",
    kind: "slab",
    tone: "mid",
    r: 2,
    steps: 3,
    bevel: 0.5,
    ariaLabel: "Bloco esquerdo de código",
    enter: sinkTo(BZ),
  },
  {
    id: "comp-slot",
    kind: "slab",
    tone: "screen",
    r: 1.8,
    steps: 3,
    ariaLabel: "Lacuna sintática",
    enter: sinkTo(BZ),
  },
  {
    id: "comp-right",
    kind: "slab",
    tone: "mid",
    r: 2,
    steps: 3,
    bevel: 0.5,
    ariaLabel: "Bloco direito de código",
    enter: sinkTo(BZ),
  },
  {
    id: "comp-piece",
    kind: "slab",
    tone: "brand",
    r: 2,
    steps: 3,
    bevel: 0.6,
    hatch: true,
    label: "TOKEN",
    labelSize: 6.8,
    spring: BOUNCY,
    ariaLabel: "Peça encaixando na lacuna",
    enter: (p) => ({ z: p.z + 52 }),
  },

  // 3. Caça ao Bug (Lupa / Scanner sobre bloco vermelho)
  {
    id: "bug-base",
    kind: "slab",
    tone: "base",
    r: 4,
    bevel: 0.8,
    ariaLabel: "Filtrar por Caça ao bug",
    enter: () => ({ h: 0 }),
  },
  {
    id: "bug-ok0",
    kind: "slab",
    tone: "mid",
    r: 2,
    steps: 3,
    bevel: 0.5,
    ariaLabel: "Bloco íntegro",
    enter: sinkTo(BZ),
  },
  {
    id: "bug-err",
    kind: "slab",
    tone: "danger",
    r: 2,
    steps: 3,
    bevel: 0.6,
    hatch: true,
    label: "BUG",
    labelSize: 7.2,
    ariaLabel: "Bloco com bug detectado",
    enter: (p) => ({ z: p.z + 32 }),
  },
  {
    id: "bug-ok1",
    kind: "slab",
    tone: "mid",
    r: 2,
    steps: 3,
    bevel: 0.5,
    ariaLabel: "Bloco íntegro",
    enter: sinkTo(BZ),
  },
  {
    id: "bug-post",
    kind: "cyl",
    tone: "ink",
    steps: 20,
    knurl: 12,
    ariaLabel: "Coluna do scanner",
    enter: () => ({ h: 0 }),
  },
  {
    id: "bug-ring",
    kind: "cyl",
    tone: "ink",
    steps: 32,
    bevel: 0.8,
    knurl: 20,
    ariaLabel: "Lupa óptica de inspeção",
    enter: (p) => ({ z: p.z + 36 }),
  },
  {
    id: "bug-lens",
    kind: "cyl",
    tone: "warn",
    steps: 28,
    bevel: 0.3,
    glow: true,
    bias: 2,
    ariaLabel: "Feixe de diagnóstico sobre o bug",
    enter: (p) => ({ z: p.z + 36 }),
  },

  // 4. Previsão de Saída (Terminal emitindo stdout)
  {
    id: "out-term",
    kind: "slab",
    tone: "ink",
    r: 5,
    bevel: 1,
    ariaLabel: "Filtrar por Previsão de saída",
    enter: () => ({ h: 0 }),
  },
  {
    id: "out-screen",
    kind: "slab",
    tone: "screen",
    r: 2.5,
    steps: 4,
    label: "RUN",
    labelSize: 7.5,
    ariaLabel: "Tela do terminal",
    enter: sinkTo(BZ),
  },
  {
    id: "out-ln0",
    kind: "slab",
    tone: "brand",
    r: 0.8,
    steps: 2,
    bias: 2,
    enter: () => ({ w: 0 }),
  },
  {
    id: "out-ln1",
    kind: "slab",
    tone: "mid",
    r: 0.8,
    steps: 2,
    bias: 2,
    enter: () => ({ w: 0 }),
  },
  {
    id: "out-ln2",
    kind: "slab",
    tone: "ok",
    r: 0.8,
    steps: 2,
    bias: 2,
    enter: () => ({ w: 0 }),
  },
  {
    id: "out-cursor",
    kind: "slab",
    tone: "ok",
    r: 0.5,
    steps: 2,
    blink: true,
    bias: 2,
    enter: () => ({ w: 0 }),
  },
  {
    id: "out-box",
    kind: "slab",
    tone: "ok",
    r: 3,
    steps: 3,
    bevel: 0.7,
    hatch: true,
    label: "OUT",
    labelSize: 8,
    spring: BOUNCY,
    ariaLabel: "Saída emitida pelo terminal",
    enter: (p) => ({ z: p.z + 42 }),
  },
];

function overviewPose(): Group {
  return {
    // Quadrante 1: Fixação (trás-esquerda)
    "quiz-base": { x: 22, y: 20, w: 106, d: 68, z: BZ, h: 8 },
    "quiz-opt0": { x: 30, y: 34, w: 24, d: 38, z: BZ + 8, h: 8, delay: 40 },
    "quiz-opt1": { x: 60, y: 30, w: 24, d: 42, z: BZ + 8, h: 16, delay: 120 },
    "quiz-opt2": { x: 90, y: 34, w: 24, d: 38, z: BZ + 8, h: 8, delay: 80 },
    "quiz-lamp": { x: 112, y: 24, w: 10, d: 10, z: BZ + 8, h: 3, g: 1, delay: 220 },

    // Quadrante 2: Complete o código (trás-direita)
    "comp-base": { x: 162, y: 20, w: 114, d: 68, z: BZ, h: 10 },
    "comp-left": { x: 170, y: 32, w: 28, d: 44, z: BZ + 10, h: 9, delay: 60 },
    "comp-slot": { x: 202, y: 32, w: 34, d: 44, z: BZ + 10, h: 1.5, delay: 60 },
    "comp-right": { x: 240, y: 32, w: 28, d: 44, z: BZ + 10, h: 9, delay: 60 },
    "comp-piece": { x: 204, y: 35, w: 30, d: 38, z: BZ + 24, h: 11, delay: 240 },

    // Quadrante 3: Caça ao bug (frente-esquerda)
    "bug-base": { x: 22, y: 110, w: 106, d: 72, z: BZ, h: 8 },
    "bug-ok0": { x: 30, y: 128, w: 24, d: 40, z: BZ + 8, h: 9, delay: 70 },
    "bug-err": { x: 60, y: 126, w: 26, d: 44, z: BZ + 8, h: 14, delay: 140 },
    "bug-ok1": { x: 92, y: 128, w: 24, d: 40, z: BZ + 8, h: 9, delay: 90 },
    "bug-post": { x: 68, y: 114, w: 10, d: 10, z: BZ + 8, h: 30, delay: 110 },
    "bug-ring": { x: 55, y: 130, w: 36, d: 36, z: BZ + 36, h: 5, delay: 240 },
    "bug-lens": { x: 61, y: 136, w: 24, d: 24, z: BZ + 41, h: 1.6, g: 1, delay: 300 },

    // Quadrante 4: Previsão de saída (frente-direita, respeitando plaqueta)
    "out-term": { x: 162, y: 106, w: 72, d: 58, z: BZ, h: 14 },
    "out-screen": { x: 170, y: 114, w: 56, d: 42, z: BZ + 14, h: 1.2, delay: 80 },
    "out-ln0": { x: 175, y: 121, w: 34, d: 4, z: BZ + 15.2, h: 0.8, delay: 160 },
    "out-ln1": { x: 175, y: 130, w: 24, d: 4, z: BZ + 15.2, h: 0.8, delay: 210 },
    "out-ln2": { x: 175, y: 139, w: 38, d: 4, z: BZ + 15.2, h: 0.8, delay: 260 },
    "out-cursor": { x: 216, y: 139, w: 3, d: 4, z: BZ + 15.2, h: 0.8, delay: 320 },
    "out-box": { x: 242, y: 114, w: 36, d: 42, z: BZ, h: 20, delay: 280 },
  };
}

function fixacaoPose(): Group {
  return {
    "quiz-base": { x: 64, y: 44, w: 172, d: 112, z: BZ, h: 12 },
    "quiz-opt0": { x: 78, y: 66, w: 40, d: 68, z: BZ + 12, h: 12, delay: 60 },
    "quiz-opt1": { x: 130, y: 60, w: 42, d: 74, z: BZ + 12, h: 26, delay: 180 },
    "quiz-opt2": { x: 184, y: 66, w: 40, d: 68, z: BZ + 12, h: 12, delay: 100 },
    "quiz-lamp": { x: 210, y: 50, w: 16, d: 16, z: BZ + 12, h: 5, g: 1, delay: 340 },
  };
}

function completePose(): Group {
  return {
    "comp-base": { x: 56, y: 46, w: 188, d: 108, z: BZ, h: 16 },
    "comp-left": { x: 70, y: 66, w: 46, d: 68, z: BZ + 16, h: 14, delay: 70 },
    "comp-slot": { x: 122, y: 64, w: 56, d: 72, z: BZ + 16, h: 2, delay: 70 },
    "comp-right": { x: 184, y: 66, w: 46, d: 68, z: BZ + 16, h: 14, delay: 70 },
    "comp-piece": { x: 125, y: 68, w: 50, d: 64, z: BZ + 18, h: 18, delay: 260 },
  };
}

function erroPose(): Group {
  return {
    "bug-base": { x: 58, y: 44, w: 184, d: 112, z: BZ, h: 11 },
    "bug-ok0": { x: 72, y: 74, w: 42, d: 64, z: BZ + 11, h: 12, delay: 60 },
    "bug-err": { x: 126, y: 70, w: 46, d: 70, z: BZ + 11, h: 20, delay: 140 },
    "bug-ok1": { x: 184, y: 74, w: 42, d: 64, z: BZ + 11, h: 12, delay: 90 },
    "bug-post": { x: 142, y: 50, w: 14, d: 14, z: BZ + 11, h: 46, delay: 120 },
    "bug-ring": { x: 123, y: 80, w: 52, d: 52, z: BZ + 50, h: 7, delay: 260 },
    "bug-lens": { x: 131, y: 88, w: 36, d: 36, z: BZ + 57, h: 2, g: 1, delay: 340 },
  };
}

function previsaoPose(): Group {
  return {
    "out-term": { x: 38, y: 44, w: 122, d: 102, z: BZ, h: 22 },
    "out-screen": { x: 48, y: 54, w: 98, d: 82, z: BZ + 22, h: 1.4, delay: 70 },
    "out-ln0": { x: 56, y: 66, w: 58, d: 5, z: BZ + 23.4, h: 1, delay: 160 },
    "out-ln1": { x: 56, y: 82, w: 42, d: 5, z: BZ + 23.4, h: 1, delay: 240 },
    "out-ln2": { x: 56, y: 98, w: 66, d: 5, z: BZ + 23.4, h: 1, delay: 320 },
    "out-cursor": { x: 126, y: 98, w: 4, d: 5, z: BZ + 23.4, h: 1, delay: 420 },
    "out-box": { x: 196, y: 66, w: 68, d: 62, z: BZ, h: 30, delay: 340 },
  };
}

function createArenaScene(counts: Record<string, number>): Scene {
  return makeScene({
    parts: ARENA_PARTS,
    fit: LIVE_FIT,
    height: 360,
    headroom: 42,
    poses: [overviewPose(), fixacaoPose(), completePose(), erroPose(), previsaoPose()],
    wires: [
      {
        id: "w-stdout",
        points: [
          [160, 96, BZ + 0.6],
          [196, 96, BZ + 0.6],
        ],
        steps: [4],
        tone: "ok",
      },
    ],
    callouts: [
      { id: "c-all-quiz", part: "quiz-opt1", text: `fixação · ${counts.fixacao ?? 0}`, tone: "ok", steps: [0], stem: 18 },
      { id: "c-all-comp", part: "comp-piece", text: `complete · ${counts.complete ?? 0}`, tone: "brand", steps: [0], stem: 18 },
      { id: "c-all-bug", part: "bug-ring", text: `caça ao bug · ${counts.erro ?? 0}`, tone: "danger", steps: [0], stem: 18 },
      { id: "c-all-out", part: "out-box", text: `previsão · ${counts.previsao ?? 0}`, tone: "ok", steps: [0], stem: 18 },

      { id: "c-fix-1", part: "quiz-opt1", text: `alternativa certa · ${counts.fixacao ?? 0} desafios`, tone: "ok", steps: [1], stem: 24 },
      { id: "c-comp-1", part: "comp-piece", text: `encaixe na lacuna · ${counts.complete ?? 0} desafios`, tone: "brand", steps: [2], stem: 24 },
      { id: "c-bug-1", part: "bug-ring", text: `scanner de anomalia · ${counts.erro ?? 0} desafios`, tone: "danger", steps: [3], stem: 22 },
      { id: "c-out-1", part: "out-screen", text: "código executado", tone: "brand", steps: [4], stem: 22 },
      { id: "c-out-2", part: "out-box", text: `stdout · ${counts.previsao ?? 0} desafios`, tone: "ok", steps: [4], stem: 24 },
    ],
  });
}

/* ------------------------------------------------------------------ */
/* Markdown inline para crases                                         */
/* ------------------------------------------------------------------ */

function InlineMd({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("`") && part.endsWith("`") && part.length > 2 ? (
          <code
            key={i}
            className={`${s.mono} rounded border px-1.5 py-0.5 text-[0.84em]`}
            style={{
              borderColor: "var(--iso-line)",
              background: "var(--iso-stage)",
              color: "var(--iso-text)",
            }}
          >
            {part.slice(1, -1)}
          </code>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Página Principal da Arena de Desafios                               */
/* ------------------------------------------------------------------ */

export default function DesafiosPage() {
  const { solvedChallenges, markChallengeSolved } = usePlatform();
  const [categoria, setCategoria] = useState<"todas" | ChallengeCategory>("todas");
  const [dificuldade, setDificuldade] = useState<"todas" | ChallengeDifficulty>("todas");
  const [trilha, setTrilha] = useState<string>("todas");
  const [respostas, setRespostas] = useState<Record<string, number>>({});

  const countByCategory = useMemo(() => {
    const map: Record<string, number> = { todas: CHALLENGES_BANK.length };
    for (const item of CHALLENGES_BANK) {
      map[item.category] = (map[item.category] ?? 0) + 1;
    }
    return map;
  }, []);

  const countByTrack = useMemo(() => {
    const map: Record<string, number> = { todas: CHALLENGES_BANK.length };
    for (const item of CHALLENGES_BANK) {
      map[item.track] = (map[item.track] ?? 0) + 1;
    }
    return map;
  }, []);

  const trackOptions = useMemo(
    () =>
      ALL_TRACK_OPTIONS.filter(
        (opt) => opt.value === "todas" || (countByTrack[opt.value] ?? 0) > 0,
      ),
    [countByTrack],
  );

  const filtrados = useMemo(() => {
    return CHALLENGES_BANK.filter((item) => {
      if (categoria !== "todas" && item.category !== categoria) return false;
      if (dificuldade !== "todas" && item.difficulty !== dificuldade) return false;
      if (trilha !== "todas" && item.track !== trilha) return false;
      return true;
    });
  }, [categoria, dificuldade, trilha]);

  const arenaScene = useMemo(() => createArenaScene(countByCategory), [countByCategory]);

  function handleAnswer(item: ChallengeItem, idx: number) {
    setRespostas((prev) => ({ ...prev, [item.id]: idx }));
    if (idx === item.correctIndex) {
      const newlySolved = markChallengeSolved(item.id, idx, item.xp);
      if (newlySolved) {
        toast.success(`Acertou! +${item.xp} XP`, { description: item.title });
      }
    }
  }

  function handleResetAnswer(itemId: string) {
    setRespostas((prev) => {
      if (!(itemId in prev)) return prev;
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  }

  function handleBenchPartClick(partId: string) {
    if (partId.startsWith("quiz-")) {
      setCategoria((prev) => (prev === "fixacao" ? "todas" : "fixacao"));
    } else if (partId.startsWith("comp-")) {
      setCategoria((prev) => (prev === "complete" ? "todas" : "complete"));
    } else if (partId.startsWith("bug-")) {
      setCategoria((prev) => (prev === "erro" ? "todas" : "erro"));
    } else if (partId.startsWith("out-")) {
      setCategoria((prev) => (prev === "previsao" ? "todas" : "previsao"));
    }
  }

  const totalAcertos = useMemo(
    () => CHALLENGES_BANK.filter((item) => solvedChallenges[item.id] !== undefined).length,
    [solvedChallenges],
  );

  const xpGanho = useMemo(
    () =>
      CHALLENGES_BANK.filter((item) => solvedChallenges[item.id] !== undefined).reduce(
        (sum, item) => sum + item.xp,
        0,
      ),
    [solvedChallenges],
  );

  const precisaoPct = useMemo(() => {
    let respondidos = 0;
    let corretos = 0;
    for (const item of CHALLENGES_BANK) {
      const pick = respostas[item.id] ?? solvedChallenges[item.id];
      if (pick !== undefined) {
        respondidos += 1;
        if (pick === item.correctIndex) corretos += 1;
      }
    }
    return respondidos > 0 ? Math.round((corretos / respondidos) * 100) : 100;
  }, [respostas, solvedChallenges]);

  const progressLit = Math.round(
    (totalAcertos / Math.max(1, CHALLENGES_BANK.length)) * 12,
  );

  const filtroAtivo =
    categoria !== "todas" || dificuldade !== "todas" || trilha !== "todas";

  const arenaStep = categoria === "todas" ? 0 : CATEGORY_META[categoria].step;

  const activeStageInfo =
    categoria === "todas"
      ? {
          tag: "4 Modalidades",
          title: "Visão geral da bancada",
          note: "Clique em uma máquina 3D ou nos filtros para focar em Fixação, Complete o Código, Caça ao Bug ou Previsão de Saída.",
        }
      : {
          tag: CATEGORY_META[categoria].label,
          title: CATEGORY_META[categoria].machineTitle,
          note: CATEGORY_META[categoria].machineNote,
        };

  const categoryChips: Array<{ value: "todas" | ChallengeCategory; label: string; short: string }> = [
    { value: "todas", label: "Todos", short: "Geral" },
    { value: "fixacao", label: "Fixação", short: "Fixação" },
    { value: "complete", label: "Complete o código", short: "Complete" },
    { value: "erro", label: "Caça ao bug", short: "Bug" },
    { value: "previsao", label: "Previsão de saída", short: "Saída" },
  ];

  const selectStyle: CSSProperties = {
    background: "var(--iso-paper)",
    borderColor: "var(--iso-line)",
    color: "var(--iso-text)",
  };

  return (
    <div className={s.root}>
      <main className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col gap-7 px-4 py-6 pb-24 sm:px-6 sm:py-8 md:pb-12 lg:px-8">
        {/* ---------------- HEADER 2 COLUNAS + BANCADA VIVA ---------------- */}
        <section className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1.18fr)] lg:items-stretch">
          {/* Coluna 1: Proposta + HUD numérico */}
          <div className="flex min-w-0 flex-col justify-between gap-6 py-1">
            <div className="space-y-4">
              <span className={s.pillBrand}>
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                Arena de Desafios Rápidos
              </span>

              <h1 className="text-2xl font-black leading-[1.08] tracking-tight sm:text-4xl lg:text-[2.5rem]">
                Treine o raciocínio em{" "}
                <span style={{ color: "var(--iso-brand-left)" }}>poucos minutos</span>.
              </h1>

              <p className={`${s.muted} max-w-xl text-sm leading-relaxed sm:text-base`}>
                Fixação conceitual, complete o código, caça ao bug e previsão de saída. Questões
                curtas e práticas para aquecer antes ou revisar depois de programar.
              </p>

              <div className={`${s.note} px-3.5 py-2.5`}>
                <p
                  className={`${s.mono} text-[10.5px] font-bold uppercase tracking-[0.12em]`}
                  style={{ color: "var(--iso-brand-left)" }}
                >
                  Estação ativa · {activeStageInfo.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed sm:text-sm">{activeStageInfo.note}</p>
              </div>
            </div>

            {/* HUD Numérico + Medidor de 12 segmentos */}
            <div
              className={`${s.card} overflow-hidden`}
              style={{ ["--acc" as string]: "var(--iso-brand-left)" }}
            >
              <dl className="grid grid-cols-1 divide-y sm:grid-cols-3 sm:divide-x sm:divide-y-0" style={{ borderColor: "var(--iso-line)" }}>
                <div className="min-w-0 px-3.5 py-2.5 sm:px-4 sm:py-3">
                  <dt
                    className={`${s.mono} ${s.muted} truncate text-[10px] font-bold uppercase tracking-[0.12em]`}
                  >
                    Total
                  </dt>
                  <dd className={`${s.mono} mt-1 text-xl font-extrabold tabular-nums sm:text-2xl`}>
                    {CHALLENGES_BANK.length}
                  </dd>
                  <span className={`${s.mono} ${s.muted} text-[10.5px]`}>
                    {filtrados.length} filtrados
                  </span>
                </div>

                <div className="min-w-0 px-3.5 py-2.5 sm:px-4 sm:py-3">
                  <dt
                    className={`${s.mono} ${s.muted} truncate text-[10px] font-bold uppercase tracking-[0.12em]`}
                  >
                    Resolvidos
                  </dt>
                  <dd className={`${s.mono} mt-1 text-xl font-extrabold tabular-nums sm:text-2xl`}>
                    {totalAcertos}
                    <span className={`${s.muted} text-xs font-semibold`}>
                      /{CHALLENGES_BANK.length}
                    </span>
                  </dd>
                  <span className={`${s.mono} ${s.muted} text-[10.5px]`}>
                    {Math.round((totalAcertos / Math.max(1, CHALLENGES_BANK.length)) * 100)}% do banco
                  </span>
                </div>

                <div className="min-w-0 px-3.5 py-2.5 sm:px-4 sm:py-3">
                  <dt
                    className={`${s.mono} ${s.muted} truncate text-[10px] font-bold uppercase tracking-[0.12em]`}
                  >
                    Precisão / XP
                  </dt>
                  <dd
                    className={`${s.mono} mt-1 text-xl font-extrabold tabular-nums sm:text-2xl`}
                    style={{ color: "var(--iso-brand-left)" }}
                  >
                    +{xpGanho}
                    <span className="text-xs font-bold"> XP</span>
                  </dd>
                  <span className={`${s.mono} ${s.muted} text-[10.5px]`}>
                    {precisaoPct}% de precisão
                  </span>
                </div>
              </dl>

              <div className={`border-t ${s.line} px-4 py-2.5 space-y-1.5`}>
                <div className={s.meter} aria-hidden="true">
                  {Array.from({ length: 12 }).map((_, k) => (
                    <span key={k} data-on={k < progressLit ? "" : undefined} />
                  ))}
                </div>
                <div className={`${s.mono} ${s.muted} flex flex-wrap items-center justify-between gap-1 text-[10.5px]`}>
                  <span>Progresso geral na arena</span>
                  <span>
                    {totalAcertos} concluídos · {CHALLENGES_BANK.length - totalAcertos} restantes
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Coluna 2: Bancada Isométrica Viva das 4 Modalidades */}
          <div className={`${s.stage} flex min-w-0 flex-col overflow-hidden`}>
            <div
              className={`flex min-w-0 flex-wrap items-center justify-between gap-2 border-b ${s.line} px-4 py-2.5`}
            >
              <div className="flex items-center gap-2">
                <span className={s.pill}>Bancada viva</span>
                <span className={`${s.mono} ${s.muted} text-xs`}>
                  {activeStageInfo.tag}
                </span>
              </div>
              {categoria !== "todas" && (
                <button
                  type="button"
                  onClick={() => setCategoria("todas")}
                  className={`${s.btn} !px-2.5 !py-1 !text-xs cursor-pointer`}
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Ver 4 estações</span>
                </button>
              )}
            </div>

            <div className="relative flex flex-1 items-center justify-center px-3 py-3">
              <div className="w-full max-w-[400px]">
                <BenchFigure
                  scene={arenaScene}
                  step={arenaStep}
                  tilt
                  label={`Bancada isométrica das modalidades: ${activeStageInfo.title}`}
                  onPartClick={handleBenchPartClick}
                />
              </div>
            </div>

            <ol
              className={`grid grid-cols-5 gap-1.5 border-t ${s.line} px-3 py-2.5 sm:px-3.5`}
              aria-label="Selecionar estação na bancada"
            >
              {categoryChips.map((chip, idx) => {
                const active = categoria === chip.value;
                return (
                  <li key={chip.value} className="min-w-0">
                    <button
                      type="button"
                      onClick={() => setCategoria(chip.value)}
                      aria-pressed={active}
                      aria-label={`Estação ${String(idx).padStart(2, "0")}: ${chip.label}`}
                      className="w-full text-left cursor-pointer"
                    >
                      <div className={s.step}>
                        <div
                          className={s.stepFill}
                          style={{ transform: active ? "scaleX(1)" : "scaleX(0)" }}
                        />
                      </div>
                      <span
                        className={`${s.mono} mt-1 block truncate text-[10px] font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] ${
                          active ? "" : s.muted
                        }`}
                      >
                        {String(idx).padStart(2, "0")}
                        <span className="hidden sm:inline"> {chip.short}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ---------------- REFORÇO INTELIGENTE (SRS 3 MIN) ---------------- */}
        <SmartReviewWidget />

        {/* ---------------- BARRA UNIFICADA DE FILTROS ---------------- */}
        <section
          aria-label="Filtros de desafios"
          className={`${s.card} space-y-3 p-3.5 sm:p-4`}
        >
          <div
            role="group"
            aria-label="Filtrar por tipo de desafio"
            className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5"
          >
            {categoryChips.map((chip) => {
              const active = categoria === chip.value;
              return (
                <button
                  key={chip.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategoria(chip.value)}
                  className={`${s.topnavItem} ${
                    active ? s.topnavOn : ""
                  } shrink-0 whitespace-nowrap cursor-pointer`}
                >
                  <span>{chip.label}</span>
                  <span className={`${s.mono} text-[10.5px] opacity-75`}>
                    {countByCategory[chip.value] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>

          <div className={`flex flex-wrap items-center gap-2.5 border-t ${s.line} pt-3`}>
            <label className="sr-only" htmlFor="filtro-dificuldade">
              Dificuldade
            </label>
            <select
              id="filtro-dificuldade"
              value={dificuldade}
              onChange={(e) => setDificuldade(e.target.value as "todas" | ChallengeDifficulty)}
              style={selectStyle}
              className="w-full min-w-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition focus:outline-2 focus:outline-brand cursor-pointer sm:w-auto sm:text-sm"
            >
              {DIFFICULTY_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>

            <label className="sr-only" htmlFor="filtro-trilha">
              Trilha
            </label>
            <select
              id="filtro-trilha"
              value={trilha}
              onChange={(e) => setTrilha(e.target.value)}
              style={selectStyle}
              className="w-full min-w-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition focus:outline-2 focus:outline-brand cursor-pointer sm:w-auto sm:text-sm"
            >
              {trackOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.value === "todas"
                    ? o.label
                    : `${o.label} (${countByTrack[o.value] ?? 0})`}
                </option>
              ))}
            </select>

            {filtroAtivo && (
              <button
                type="button"
                onClick={() => {
                  setCategoria("todas");
                  setDificuldade("todas");
                  setTrilha("todas");
                }}
                className={`${s.btn} !px-3 !py-1.5 !text-xs cursor-pointer`}
              >
                <FilterX className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Limpar filtros</span>
              </button>
            )}

            <span
              className={`${s.mono} ${s.muted} ml-auto text-xs tabular-nums`}
              aria-live="polite"
            >
              <strong style={{ color: "var(--iso-text)" }}>{filtrados.length}</strong>{" "}
              {filtrados.length === 1 ? "desafio" : "desafios"}
            </span>
          </div>
        </section>

        {/* ---------------- GRID DE DESAFIOS ---------------- */}
        {filtrados.length === 0 ? (
          <div className={`${s.stage} p-10 text-center`}>
            <Target className={`mx-auto h-8 w-8 ${s.muted}`} aria-hidden="true" />
            <p className="mt-3 text-base font-bold">Nenhum desafio com esses filtros</p>
            <p className={`${s.muted} mt-1 text-sm`}>
              Tente outra combinação de modalidade, dificuldade ou trilha.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)] items-stretch gap-5 md:grid-cols-2">
            {filtrados.map((item) => {
              const selected = respostas[item.id] ?? solvedChallenges[item.id];
              const isSolved = solvedChallenges[item.id] !== undefined;

              if (item.category === "complete") {
                return (
                  <InlineCodeChallengeCard
                    key={item.id}
                    item={item}
                    selected={selected}
                    isSolved={isSolved}
                    onAnswer={handleAnswer}
                    onReset={handleResetAnswer}
                  />
                );
              }

              const meta = CATEGORY_META[item.category];
              const diffMeta = DIFFICULTY_META[item.difficulty];
              const Icon = meta.icon;
              const answeredCorrect = selected !== undefined && selected === item.correctIndex;

              return (
                <article
                  key={item.id}
                  className={`${s.card} flex h-full min-w-0 flex-col justify-between gap-4 p-5 sm:p-6`}
                  style={
                    isSolved
                      ? {
                          borderColor:
                            "color-mix(in oklab, var(--iso-ok-left) 48%, var(--iso-line))",
                        }
                      : undefined
                  }
                >
                  <div className="space-y-4">
                    {/* Cabeçalho do Card */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-2 text-xs font-bold"
                        style={{ color: "var(--iso-brand-left)" }}
                      >
                        <span
                          className="flex h-7 w-7 items-center justify-center rounded-lg border"
                          style={{
                            borderColor: "color-mix(in oklab, var(--brand) 30%, var(--iso-line))",
                            background: "color-mix(in oklab, var(--brand) 10%, var(--iso-paper))",
                          }}
                        >
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        {meta.label}
                      </span>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className={s.pill} style={{ color: diffMeta.color }}>
                          {diffMeta.label}
                        </span>
                        <span className={`${s.tag} uppercase`}>{item.track}</span>
                        {isSolved ? (
                          <span
                            className={s.pill}
                            style={{
                              color: "var(--iso-ok-left)",
                              borderColor:
                                "color-mix(in oklab, var(--iso-ok-left) 40%, var(--iso-line))",
                              background:
                                "color-mix(in oklab, var(--iso-ok-left) 10%, var(--iso-paper))",
                            }}
                          >
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            Concluído
                          </span>
                        ) : (
                          <span className={s.pillBrand}>
                            <Sparkles className="h-3 w-3" aria-hidden="true" />+{item.xp} XP
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Enunciado */}
                    <div className="space-y-1.5">
                      <h2 className="text-lg font-extrabold leading-snug tracking-tight">
                        <InlineMd text={item.title} />
                      </h2>
                      <p className={`${s.muted} text-sm leading-relaxed`}>
                        <InlineMd text={item.prompt} />
                      </p>
                    </div>

                    {/* Código opcional */}
                    {item.code && (
                      <pre
                        className={`${s.code} ${s.mono}`}
                        style={{ maxHeight: "220px" }}
                      >
                        <code>{item.code}</code>
                      </pre>
                    )}

                    {/* Alternativas */}
                    <div className="space-y-2">
                      {item.options.map((opt, idx) => {
                        const isSelected = selected === idx;
                        const isCorrect = idx === item.correctIndex;
                        const revealCorrect =
                          selected !== undefined && !isSelected && isCorrect;

                        let optClass = `${s.opt} ${s.optBlock}`;
                        if (isSelected) {
                          optClass += isCorrect ? ` ${s.optOk}` : ` ${s.optBad}`;
                        } else if (revealCorrect) {
                          optClass += ` ${s.optOk}`;
                        }

                        return (
                          <motion.button
                            key={opt}
                            type="button"
                            whileTap={{ scale: 0.99 }}
                            animate={
                              isSelected
                                ? isCorrect
                                  ? { scale: [1, 1.012, 1] }
                                  : { x: [0, -4, 4, -2, 0] }
                                : { x: 0, scale: 1 }
                            }
                            transition={{ duration: 0.24 }}
                            onClick={() => handleAnswer(item, idx)}
                            style={revealCorrect ? { borderStyle: "dashed" } : undefined}
                            className={`${optClass} !flex items-center gap-3 !px-3.5 !py-2.5 cursor-pointer`}
                          >
                            <span
                              className={`${s.mono} flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-[11px] font-bold`}
                              style={
                                isSelected
                                  ? isCorrect
                                    ? {
                                        borderColor: "var(--iso-ok-left)",
                                        background: "var(--iso-ok-left)",
                                        color: "#fff",
                                      }
                                    : {
                                        borderColor: "#e5534b",
                                        background: "#e5534b",
                                        color: "#fff",
                                      }
                                  : {
                                      borderColor: "var(--iso-line)",
                                      background: "var(--iso-stage)",
                                      color: "var(--iso-text-muted)",
                                    }
                              }
                            >
                              {OPTION_LETTERS[idx] ?? idx + 1}
                            </span>

                            <span className="flex-1 leading-snug">
                              <InlineMd text={opt} />
                            </span>

                            {revealCorrect && (
                              <span
                                className={`${s.mono} shrink-0 text-[10px] font-bold uppercase tracking-wider`}
                                style={{ color: "var(--iso-ok-left)" }}
                              >
                                Correta
                              </span>
                            )}

                            {isSelected &&
                              (isCorrect ? (
                                <CheckCircle2
                                  className="h-4 w-4 shrink-0"
                                  style={{ color: "var(--iso-ok-left)" }}
                                  aria-hidden="true"
                                />
                              ) : (
                                <XCircle
                                  className="h-4 w-4 shrink-0"
                                  style={{ color: "#e5534b" }}
                                  aria-hidden="true"
                                />
                              ))}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Explicação */}
                  <AnimatePresence initial={false}>
                    {selected !== undefined && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className={`${
                          answeredCorrect ? s.good : s.bad
                        } flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between`}
                      >
                        <div className="leading-relaxed" style={{ color: "var(--iso-text)" }}>
                          <strong
                            style={{
                              color: answeredCorrect ? "var(--iso-ok-left)" : "#d2453d",
                            }}
                          >
                            {answeredCorrect ? "Correto · " : "Revise · "}
                          </strong>
                          <InlineMd text={item.explanation} />
                        </div>

                        {!answeredCorrect && item.id in respostas && (
                          <button
                            type="button"
                            onClick={() => handleResetAnswer(item.id)}
                            className={`${s.mono} shrink-0 inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-bold hover:underline cursor-pointer`}
                          >
                            <RotateCcw className="h-3 w-3" aria-hidden="true" />
                            Limpar
                          </button>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
