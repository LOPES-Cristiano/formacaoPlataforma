"use client";

import { useCallback, useEffect, useId, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  HelpCircle,
  Layers,
  Layout,
  Rocket,
  RotateCcw,
  Server,
  ShieldCheck,
  Sparkles,
  Target,
  XCircle,
} from "lucide-react";
import {
  DIAGNOSTIC_GOALS,
  DIAGNOSTIC_QUESTIONS,
  DIAGNOSTIC_SKIPPED,
  evaluateDiagnostic,
  loadSavedDiagnostic,
  saveDiagnosticResult,
  type DiagnosticGoal,
  type DiagnosticResult,
} from "@/lib/diagnostic";
import { TRACKS } from "@/lib/track-meta";
import { TRACK_TOTALS } from "@/lib/gamification";
import { usePlatform } from "@/context/PlatformContext";
import { BenchFigure } from "@/components/iso/BenchFigure";
import { IsoTower } from "@/components/iso/IsoTower";
import {
  BOUNCY,
  BZ,
  LIVE_FIT,
  makeScene,
  sinkTo,
  type CalloutDef,
  type Group,
  type PartDef,
  type Scene,
} from "@/components/iso/kit/scene";
import { TrackBrandIcon, getTrackBrandTheme } from "@/components/tech/TrackBrandIcon";
import s from "@/components/iso/IsoHome.module.css";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

const GOAL_ICONS: Record<DiagnosticGoal, typeof Rocket> = {
  zero: Rocket,
  frontend: Layout,
  backend: Server,
  fullstack: Layers,
};

type Phase = "intro" | "quiz" | "result";

/* ============================================================================
   BANCADA ISOMÉTRICA VIVA DE CALIBRAGEM (makeScene inline)
   - Passo 0 (Intro): Radar/medidor de nivelamento em prontidão + matriz standby
   - Passo 1 (Quiz): Sensores 0..9 se iluminam e erguem conforme respostas avançam
   - Passo 2 (Resultado): Cartucho da trilha recomendada se ergue com selo verde
   ============================================================================ */

const SENSOR_SLOTS = Array.from({ length: 10 }, (_, k) => ({
  k,
  col: k % 5,
  row: Math.floor(k / 5),
  sx: 33 + (k % 5) * 31,
  sy: 135 + Math.floor(k / 5) * 23,
}));

const RADAR_LEDS: Array<[number, number]> = [
  [32, 34],
  [94, 34],
  [32, 96],
  [94, 96],
];

const LINE_MAX_W = [38, 28, 42, 32];

const DIAG_PARTS: PartDef[] = [
  // Radar / Medidor de Nivelamento (canto superior-esquerdo)
  {
    id: "radar-base",
    kind: "slab",
    tone: "ink",
    r: 6,
    bevel: 1.0,
    ariaLabel: "Medidor de nivelamento",
    enter: () => ({ h: 0 }),
  },
  {
    id: "radar-dial",
    kind: "cyl",
    tone: "mid",
    steps: 36,
    bevel: 0.7,
    knurl: 24,
    enter: sinkTo(BZ),
  },
  {
    id: "radar-screen",
    kind: "cyl",
    tone: "screen",
    steps: 32,
    enter: sinkTo(BZ),
  },
  {
    id: "radar-core",
    kind: "cyl",
    tone: "brand",
    steps: 24,
    bevel: 0.5,
    glow: true,
    label: "CAL",
    labelSize: 7.5,
    ariaLabel: "Núcleo do calibrador",
    enter: sinkTo(BZ),
  },
  ...RADAR_LEDS.map(
    (_, k): PartDef => ({
      id: `rled-${k}`,
      kind: "cyl",
      tone: "ok",
      steps: 20,
      bevel: 0.3,
      glow: true,
      enter: sinkTo(BZ),
    }),
  ),

  // Bandeja + 10 Sensores das questões (frente-esquerda)
  {
    id: "sensor-tray",
    kind: "slab",
    tone: "base",
    r: 4,
    bevel: 0.8,
    ariaLabel: "Matriz de 10 sensores do diagnóstico",
    enter: () => ({ h: 0 }),
  },
  ...SENSOR_SLOTS.map(
    ({ k }): PartDef => ({
      id: `s-base-${k}`,
      kind: "slab",
      tone: "mid",
      r: 2,
      steps: 3,
      bevel: 0.4,
      ariaLabel: `Ir para pergunta ${k + 1}`,
      enter: sinkTo(BZ),
    }),
  ),
  ...SENSOR_SLOTS.map(
    ({ k }): PartDef => ({
      id: `s-ans-${k}`,
      kind: "slab",
      tone: "brand",
      r: 2,
      steps: 3,
      bevel: 0.5,
      glow: true,
      ariaLabel: `Ir para pergunta ${k + 1}`,
      enter: sinkTo(BZ + 6),
    }),
  ),
  ...SENSOR_SLOTS.map(
    ({ k }): PartDef => ({
      id: `s-ok-${k}`,
      kind: "slab",
      tone: "ok",
      r: 2,
      steps: 3,
      bevel: 0.5,
      glow: true,
      enter: sinkTo(BZ + 6),
    }),
  ),
  ...SENSOR_SLOTS.map(
    ({ k }): PartDef => ({
      id: `s-warn-${k}`,
      kind: "slab",
      tone: "warn",
      r: 2,
      steps: 3,
      bevel: 0.5,
      ariaLabel: `Ir para pergunta ${k + 1}`,
      enter: sinkTo(BZ + 6),
    }),
  ),
  {
    id: "s-cur",
    kind: "cyl",
    tone: "ok",
    steps: 20,
    glow: true,
    blink: true,
    enter: sinkTo(BZ + 6),
    bias: 2,
  },

  // Doca de Recomendação + Cartucho da Trilha Ideal + Selo Verde (direita)
  {
    id: "dock",
    kind: "slab",
    tone: "ink",
    r: 7,
    bevel: 1.1,
    ariaLabel: "Doca da trilha recomendada",
    enter: () => ({ h: 0 }),
  },
  {
    id: "dock-screen",
    kind: "slab",
    tone: "screen",
    r: 3,
    steps: 4,
    enter: sinkTo(BZ),
  },
  ...LINE_MAX_W.map(
    (_, k): PartDef => ({
      id: `dln-${k}`,
      kind: "slab",
      tone: k === 3 ? "ok" : k % 2 === 1 ? "mid" : "brand",
      r: 0.8,
      steps: 2,
      enter: () => ({ w: 0 }),
      bias: 2,
    }),
  ),
  {
    id: "dock-slot",
    kind: "slab",
    tone: "mid",
    r: 2.5,
    steps: 3,
    bevel: 0.5,
    enter: sinkTo(BZ),
  },
  {
    id: "rec-cart",
    kind: "slab",
    tone: "brand",
    r: 2.5,
    steps: 4,
    bevel: 0.7,
    hatch: true,
    label: "IDEAL",
    labelSize: 7,
    spring: BOUNCY,
    ariaLabel: "Cartucho da trilha recomendada",
    enter: sinkTo(BZ + 20),
  },
  {
    id: "rec-seal",
    kind: "cyl",
    tone: "ok",
    steps: 28,
    bevel: 0.6,
    knurl: 16,
    glow: true,
    spring: BOUNCY,
    ariaLabel: "Selo verde de ponto de partida ideal",
    enter: (p) => ({ z: p.z + 42 }),
  },
];

function shortRecTitle(slug: string): string {
  const found = TRACKS.find((t) => t.slug === slug);
  if (!found) return slug;
  return found.title
    .replace(/^Etapa 0\s—\s/, "Etapa 0 · ")
    .replace(/\s*\(.*?\)\s*/g, "")
    .trim();
}

function buildDiagnosticScene(params: {
  goal: DiagnosticGoal;
  qStep: number;
  answers: Record<string, number>;
  result: DiagnosticResult | null;
}): Scene {
  const { goal, qStep, answers, result } = params;
  const totalQ = DIAGNOSTIC_QUESTIONS.length;
  const goalIdx = Math.max(
    0,
    DIAGNOSTIC_GOALS.findIndex((g) => g.id === goal),
  );
  const goalObj = DIAGNOSTIC_GOALS[goalIdx] ?? DIAGNOSTIC_GOALS[0];

  const answeredCount = Object.keys(answers).length;
  const activeSlot = SENSOR_SLOTS[Math.min(SENSOR_SLOTS.length - 1, Math.max(0, qStep))]!;

  // Base comum às 3 poses
  const commonBase = (coreH: number, coreGlow: number): Group => ({
    "radar-base": { x: 24, y: 26, w: 86, d: 86, z: BZ, h: 16 },
    "radar-dial": { x: 33, y: 35, w: 68, d: 68, z: BZ + 16, h: 7 },
    "radar-screen": { x: 41, y: 43, w: 52, d: 52, z: BZ + 23, h: 1.4 },
    "radar-core": { x: 55, y: 57, w: 24, d: 24, z: BZ + 24.4, h: coreH, g: coreGlow },
    "sensor-tray": { x: 24, y: 128, w: 168, d: 58, z: BZ, h: 6 },
    dock: { x: 162, y: 26, w: 114, d: 96, z: BZ, h: 20 },
    "dock-screen": { x: 172, y: 36, w: 54, d: 76, z: BZ + 20, h: 1.2 },
    "dock-slot": { x: 234, y: 44, w: 32, d: 60, z: BZ + 20, h: 4 },
  });

  // POSE 0: INTRODUÇÃO
  const poseIntro: Group = {
    ...commonBase(6.5, 0.7),
    "rec-cart": { x: 240, y: 52, w: 20, d: 44, z: BZ + 24, h: 9 },
  };
  RADAR_LEDS.forEach(([lx, ly], k) => {
    poseIntro[`rled-${k}`] = {
      x: lx,
      y: ly,
      w: 8,
      d: 8,
      z: BZ + 16,
      h: 2.5,
      g: k === goalIdx ? 1 : 0.2,
    };
  });
  SENSOR_SLOTS.forEach(({ k, sx, sy }) => {
    poseIntro[`s-base-${k}`] = { x: sx, y: sy, w: 22, d: 18, z: BZ + 6, h: 4 };
  });
  LINE_MAX_W.forEach((w, k) => {
    poseIntro[`dln-${k}`] = {
      x: 178,
      y: 45 + k * 15,
      w: Math.round(w * (k === 0 ? 0.65 : 0.35)),
      d: 4.5,
      z: BZ + 21.2,
      h: 0.9,
    };
  });

  // POSE 1: QUIZ EM CALIBRAGEM VIVA
  const poseQuiz: Group = {
    ...commonBase(6.5 + answeredCount * 0.45, 1),
    "rec-cart": {
      x: 240,
      y: 52,
      w: 20,
      d: 44,
      z: BZ + 24,
      h: 9 + answeredCount * 1.8,
    },
  };
  RADAR_LEDS.forEach(([lx, ly], k) => {
    const lit = answeredCount >= (k + 1) * 2 || k === 0;
    poseQuiz[`rled-${k}`] = {
      x: lx,
      y: ly,
      w: 8,
      d: 8,
      z: BZ + 16,
      h: 2.5,
      g: lit ? 1 : 0.15,
    };
  });

  let cursorTopZ = BZ + 10.5;
  SENSOR_SLOTS.forEach(({ k, sx, sy }) => {
    poseQuiz[`s-base-${k}`] = { x: sx, y: sy, w: 22, d: 18, z: BZ + 6, h: 4 };
    const q = DIAGNOSTIC_QUESTIONS[k];
    const val = q ? answers[q.id] : undefined;
    if (val !== undefined && val !== DIAGNOSTIC_SKIPPED) {
      poseQuiz[`s-ans-${k}`] = { x: sx + 1, y: sy + 1, w: 20, d: 16, z: BZ + 10, h: 11, g: 1 };
      if (k === activeSlot.k) cursorTopZ = BZ + 21.5;
    } else if (val === DIAGNOSTIC_SKIPPED) {
      poseQuiz[`s-warn-${k}`] = { x: sx + 1, y: sy + 1, w: 20, d: 16, z: BZ + 10, h: 6.5 };
      if (k === activeSlot.k) cursorTopZ = BZ + 17;
    }
  });
  poseQuiz["s-cur"] = {
    x: activeSlot.sx + 7,
    y: activeSlot.sy + 5,
    w: 8,
    d: 8,
    z: cursorTopZ,
    h: 3,
    g: 1,
  };

  const ratio = Math.max(0.15, answeredCount / totalQ);
  LINE_MAX_W.forEach((w, k) => {
    poseQuiz[`dln-${k}`] = {
      x: 178,
      y: 45 + k * 15,
      w: Math.max(8, Math.round(w * Math.min(1, ratio + (k === 0 ? 0.25 : 0)))),
      d: 4.5,
      z: BZ + 21.2,
      h: 0.9,
    };
  });

  // POSE 2: RESULTADO FINAL (Cartucho recomendado erguido + selo verde)
  const poseResult: Group = {
    ...commonBase(12, 1),
    "rec-cart": {
      x: 238,
      y: 50,
      w: 24,
      d: 48,
      z: BZ + 34,
      h: 36,
      g: 1,
    },
    "rec-seal": {
      x: 241,
      y: 65,
      w: 18,
      d: 18,
      z: BZ + 70,
      h: 5.5,
      g: 1,
      delay: 160,
    },
  };
  RADAR_LEDS.forEach(([lx, ly], k) => {
    poseResult[`rled-${k}`] = { x: lx, y: ly, w: 8, d: 8, z: BZ + 16, h: 3, g: 1 };
  });
  SENSOR_SLOTS.forEach(({ k, sx, sy }) => {
    poseResult[`s-base-${k}`] = { x: sx, y: sy, w: 22, d: 18, z: BZ + 6, h: 4 };
    const q = DIAGNOSTIC_QUESTIONS[k];
    const resAns = q ? result?.answers?.[q.id] : undefined;
    if (q && resAns === q.correctIndex) {
      poseResult[`s-ok-${k}`] = {
        x: sx + 1,
        y: sy + 1,
        w: 20,
        d: 16,
        z: BZ + 10,
        h: 13.5,
        g: 1,
        delay: k * 35,
      };
    } else {
      poseResult[`s-warn-${k}`] = {
        x: sx + 1,
        y: sy + 1,
        w: 20,
        d: 16,
        z: BZ + 10,
        h: 6,
        delay: k * 35,
      };
    }
  });
  LINE_MAX_W.forEach((w, k) => {
    poseResult[`dln-${k}`] = {
      x: 178,
      y: 45 + k * 15,
      w,
      d: 4.5,
      z: BZ + 21.2,
      h: 0.9,
    };
  });

  const curQ = DIAGNOSTIC_QUESTIONS[activeSlot.k] ?? DIAGNOSTIC_QUESTIONS[0]!;
  const curVal = answers[curQ.id];
  const recLabel = result ? shortRecTitle(result.recommendedTrack) : "Trilha Ideal";

  const callouts: CalloutDef[] = [
    {
      id: "c-intro-radar",
      part: "radar-core",
      text: `radar pronto · ${goalObj.badge.toLowerCase()}`,
      tone: "brand",
      steps: [0],
      stem: 28,
    },
    {
      id: "c-intro-sensors",
      part: "s-base-2",
      text: `${totalQ} sensores · ~2 min`,
      tone: "ink",
      steps: [0],
      stem: 22,
    },
    {
      id: "c-quiz-radar",
      part: "radar-core",
      text: `calibrando ${answeredCount}/${totalQ}`,
      tone: "brand",
      steps: [1],
      stem: 28,
    },
    {
      id: "c-quiz-cur",
      part: `s-base-${activeSlot.k}`,
      text: `#${activeSlot.k + 1} · ${curQ.areaShortLabel}`,
      tone: curVal === DIAGNOSTIC_SKIPPED ? "warn" : curVal !== undefined ? "ok" : "ink",
      steps: [1],
      stem: 24,
    },
    {
      id: "c-res-cart",
      part: "rec-seal",
      text: `partida: ${recLabel}`,
      tone: "ok",
      steps: [2],
      stem: 18,
    },
    {
      id: "c-res-score",
      part: "radar-core",
      text: result ? `${result.scorePct}% · ${result.totalCorrect}/${result.totalQuestions} ✓` : "calibrado ✓",
      tone: "brand",
      steps: [2],
      stem: 28,
    },
  ];

  return makeScene({
    parts: DIAG_PARTS,
    poses: [poseIntro, poseQuiz, poseResult],
    fit: LIVE_FIT,
    wires: [
      {
        id: "w-radar-tray",
        points: [
          [67, 112, BZ + 0.6],
          [67, 128, BZ + 0.6],
        ],
        steps: [0, 1, 2],
        tone: "brand",
      },
      {
        id: "w-tray-dock",
        points: [
          [192, 148, BZ + 0.6],
          [218, 148, BZ + 0.6],
          [218, 122, BZ + 0.6],
        ],
        steps: [1, 2],
        tone: "brand",
      },
      {
        id: "w-radar-dock",
        points: [
          [110, 68, BZ + 0.6],
          [162, 68, BZ + 0.6],
        ],
        steps: [2],
        tone: "ok",
      },
    ],
    callouts,
  });
}

export function DiagnosticClient() {
  const prefersReducedMotion = useReducedMotion();
  const baseId = useId();
  const { getTrackCompletedCount } = usePlatform();

  const [phase, setPhase] = useState<Phase>("intro");
  const [goal, setGoal] = useState<DiagnosticGoal>("fullstack");
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [savedResult, setSavedResult] = useState<DiagnosticResult | null>(null);
  const [showReview, setShowReview] = useState(false);
  const [liveStatus, setLiveStatus] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = loadSavedDiagnostic();
    if (saved) {
      setSavedResult(saved);
      setResult(saved);
      if (saved.goal) setGoal(saved.goal);
      setPhase("result");
    }
    setReady(true);
  }, []);

  const totalQuestions = DIAGNOSTIC_QUESTIONS.length;
  const currentQuestion = DIAGNOSTIC_QUESTIONS[step]!;
  const selectedVal = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isLast = step === totalQuestions - 1;
  const completedCount = Object.keys(answers).length;
  const progressPct = Math.round(((step + 1) / totalQuestions) * 100);
  const isSkippedSelected = selectedVal === DIAGNOSTIC_SKIPPED;

  const benchStep = phase === "intro" ? 0 : phase === "quiz" ? 1 : 2;

  const scene = useMemo(
    () =>
      buildDiagnosticScene({
        goal,
        qStep: step,
        answers,
        result,
      }),
    [goal, step, answers, result],
  );

  const finishWithAnswers = useCallback(
    (finalAnswers: Record<string, number>) => {
      const evaluated = evaluateDiagnostic(finalAnswers, goal);
      saveDiagnosticResult(evaluated);
      setResult(evaluated);
      setSavedResult(evaluated);
      setShowReview(false);
      setPhase("result");
      setLiveStatus(
        `Diagnóstico concluído. Aproveitamento de ${evaluated.scorePct}%. Nível: ${evaluated.levelLabel}.`,
      );
    },
    [goal],
  );

  const goToStep = useCallback(
    (next: number) => {
      if (next < 0 || next >= totalQuestions || next === step) return;
      setDirection(next > step ? 1 : -1);
      setStep(next);
      setLiveStatus(
        `Pergunta ${next + 1} de ${totalQuestions}: ${DIAGNOSTIC_QUESTIONS[next]!.areaShortLabel}`,
      );
    },
    [step, totalQuestions],
  );

  const handleSelectOption = useCallback(
    (optionIdx: number) => {
      if (!currentQuestion) return;
      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIdx }));
    },
    [currentQuestion],
  );

  const handleSkipQuestion = useCallback(() => {
    if (!currentQuestion) return;
    const nextAnswers = { ...answers, [currentQuestion.id]: DIAGNOSTIC_SKIPPED };
    setAnswers(nextAnswers);
    if (isLast) {
      finishWithAnswers(nextAnswers);
    } else {
      setDirection(1);
      setStep((prev) => prev + 1);
      setLiveStatus(
        `Pergunta ${step + 1} marcada como ainda não sei. Avançando para pergunta ${step + 2} de ${totalQuestions}.`,
      );
    }
  }, [answers, currentQuestion, finishWithAnswers, isLast, step, totalQuestions]);

  const handleNextOrFinish = useCallback(() => {
    if (!currentQuestion) return;
    const currentAns = answers[currentQuestion.id];
    const normalized =
      currentAns === undefined
        ? { ...answers, [currentQuestion.id]: DIAGNOSTIC_SKIPPED }
        : answers;

    if (isLast) {
      finishWithAnswers(normalized);
    } else {
      setAnswers(normalized);
      goToStep(step + 1);
    }
  }, [answers, currentQuestion, finishWithAnswers, goToStep, isLast, step]);

  function handleStartQuiz() {
    setAnswers({});
    setStep(0);
    setDirection(1);
    setPhase("quiz");
    setLiveStatus(`Diagnóstico iniciado. Pergunta 1 de ${totalQuestions}.`);
  }

  function handleRestartToIntro() {
    setAnswers({});
    setStep(0);
    setDirection(1);
    setShowReview(false);
    setPhase("intro");
    setLiveStatus("Avaliação reiniciada. Escolha seu objetivo para começar.");
  }

  const handleBenchPartClick = useCallback(
    (partId: string) => {
      if (phase !== "quiz") return;
      const match = /^s-(?:base|ans|warn)-(\d+)$/.exec(partId);
      if (match) {
        const idx = Number(match[1]);
        if (!Number.isNaN(idx)) goToStep(idx);
      }
    },
    [phase, goToStep],
  );

  // Atalhos de teclado durante o quiz (1-4, A-D, S para pular, Enter para avançar)
  useEffect(() => {
    if (phase !== "quiz") return;

    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "TEXTAREA" ||
          (target.tagName === "INPUT" && (target as HTMLInputElement).type !== "radio"))
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      if (key >= "1" && key <= "4") {
        const idx = Number(key) - 1;
        if (idx < currentQuestion.options.length) {
          e.preventDefault();
          handleSelectOption(idx);
        }
        return;
      }
      const letterIdx = OPTION_LETTERS.findIndex((l) => l.toLowerCase() === key);
      if (letterIdx !== -1 && letterIdx < currentQuestion.options.length) {
        e.preventDefault();
        handleSelectOption(letterIdx);
        return;
      }
      if (key === "s") {
        e.preventDefault();
        handleSkipQuestion();
        return;
      }
      if (e.key === "Enter" && selectedVal !== undefined) {
        e.preventDefault();
        handleNextOrFinish();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    phase,
    currentQuestion,
    selectedVal,
    handleSelectOption,
    handleSkipQuestion,
    handleNextOrFinish,
  ]);

  if (!ready) {
    return <div className="min-h-[60vh] w-full" aria-busy="true" />;
  }

  const recTrack = result ? TRACKS.find((t) => t.slug === result.recommendedTrack) : undefined;
  const nextTrackItems = result
    ? (result.nextTracks ?? [])
        .map((slug) => TRACKS.find((t) => t.slug === slug))
        .filter((t): t is NonNullable<typeof t> => Boolean(t) && t?.slug !== recTrack?.slug)
    : [];

  const phaseLabels = [
    { idx: 0, label: "01 Objetivo" },
    { idx: 1, label: "02 Calibragem" },
    { idx: 2, label: "03 Plano Ideal" },
  ];

  const questionLegendId = `${baseId}-q-${currentQuestion.id}`;

  return (
    <div className="space-y-8">
      <p role="status" aria-live="polite" className="sr-only">
        {liveStatus}
      </p>

      {/* =====================================================================
          WORKBENCH DE 2 COLUNAS: PALCO DE CALIBRAGEM VIVO + PAINEL ATIVO
          ===================================================================== */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Coluna da Bancada Isométrica (mantida montada nas 3 fases p/ física contínua) */}
        <aside
          className={`space-y-4 lg:col-span-5 lg:sticky lg:top-20 ${
            phase === "quiz" ? "order-2 lg:order-1" : "order-1"
          }`}
        >
          <div className={`${s.stage} flex flex-col overflow-hidden`}>
            <div className={`flex flex-wrap items-center justify-between gap-2 border-b ${s.line} px-4 py-3`}>
              <div className="flex items-center gap-2">
                <span className={s.pillBrand}>
                  <Target className="h-3.5 w-3.5" aria-hidden="true" />
                  Bancada de Calibragem
                </span>
              </div>
              <span className={`${s.mono} ${s.muted} text-[11px]`}>
                {phase === "intro"
                  ? "Pronta p/ iniciar"
                  : phase === "quiz"
                  ? `${completedCount}/${totalQuestions} sensores`
                  : result
                  ? `Score ${result.scorePct}%`
                  : "Concluído"}
              </span>
            </div>

            <div className="relative flex items-center justify-center px-2 py-3">
              <BenchFigure
                scene={scene}
                step={benchStep}
                tilt
                label={
                  phase === "intro"
                    ? "Bancada de calibragem pronta com medidor de nivelamento e 10 sensores"
                    : phase === "quiz"
                    ? `Bancada de calibragem: ${completedCount} de ${totalQuestions} sensores iluminados`
                    : `Bancada de calibragem concluída: trilha recomendada ${recTrack?.title ?? ""}`
                }
                onPartClick={phase === "quiz" ? handleBenchPartClick : undefined}
                interactiveParts={
                  phase === "quiz"
                    ? SENSOR_SLOTS.flatMap(({ k }) => [`s-base-${k}`, `s-ans-${k}`, `s-warn-${k}`])
                    : []
                }
              />
            </div>

            <ol className={`grid grid-cols-3 gap-2 border-t ${s.line} px-3.5 py-3 sm:px-4`}>
              {phaseLabels.map((ph) => {
                const done = ph.idx <= benchStep;
                return (
                  <li key={ph.label} className="min-w-0">
                    <div className={s.step}>
                      <div
                        className={s.stepFill}
                        style={{
                          transform: done ? "scaleX(1)" : "scaleX(0)",
                          transition: "transform 0.35s ease",
                        }}
                      />
                    </div>
                    <span
                      className={`${s.mono} mt-1.5 block truncate text-[10px] font-bold uppercase tracking-[0.08em] ${
                        ph.idx === benchStep ? "" : s.muted
                      }`}
                    >
                      {ph.label}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>

          {phase === "intro" && (
            <div className={`${s.card} space-y-3 p-4`}>
              <p className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.12em]`}>
                Como funciona a calibragem
              </p>
              <ol className="space-y-2.5 text-xs">
                <li className="flex items-start gap-2.5">
                  <span className={s.pillBrand}>01</span>
                  <span>
                    <strong>Escolha seu foco:</strong> do zero, Frontend, Backend ou Fullstack.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className={s.pillBrand}>02</span>
                  <span>
                    <strong>10 sensores rápidos:</strong> não sabe alguma? Marque{" "}
                    <em>“Ainda não sei”</em> sem chute nem penalidade.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className={s.pillBrand}>03</span>
                  <span>
                    <strong>Cartucho ideal + dispensas:</strong> receba onde começar e o que já pode pular.
                  </span>
                </li>
              </ol>
              <div className={`flex flex-wrap items-center gap-4 border-t ${s.line} pt-3 text-xs ${s.muted}`}>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" style={{ color: "var(--iso-brand-left)" }} aria-hidden="true" />
                  ~2 minutos
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5" style={{ color: "var(--iso-ok-left)" }} aria-hidden="true" />
                  Sem nota eliminatória
                </span>
              </div>
            </div>
          )}

          {phase === "quiz" && (
            <div className={`${s.note} px-4 py-3 text-xs`}>
              <p className={`${s.mono} text-[10.5px] font-bold uppercase tracking-[0.12em]`} style={{ color: "var(--iso-brand-left)" }}>
                Dica de bancada
              </p>
              <p className="mt-1 leading-relaxed">
                Clique em qualquer sensor na bancada 3D ou na barra numerada para navegar entre as questões. Se ainda não viu o tema, use{" "}
                <strong>Ainda não sei</strong> para calibrar seu plano com precisão.
              </p>
            </div>
          )}
        </aside>

        {/* Coluna Interativa Principal */}
        <div
          className={`min-w-0 space-y-6 lg:col-span-7 ${
            phase === "quiz" ? "order-1 lg:order-2" : "order-2"
          }`}
        >
          {/* ---------------- FASE 1: INTRODUÇÃO ---------------- */}
          {phase === "intro" && (
            <div className={`${s.card} ${s.fadeIn} space-y-6 p-5 sm:p-7`}>
              <div className="space-y-3">
                <span className={s.pillBrand}>Avaliação Diagnóstica · Gratuita</span>
                <h1 className="text-3xl font-black leading-[1.06] tracking-tight sm:text-4xl">
                  Descubra por onde{" "}
                  <span style={{ color: "var(--iso-brand-left)" }}>começar</span> sua formação.
                </h1>
                <p className={`${s.muted} text-sm leading-relaxed sm:text-base`}>
                  Calibre seu nível atual em 2 minutos para destravar o ponto de partida exato e dispensar fundamentos que você já domina.
                </p>
              </div>

              <div className="space-y-3" role="group" aria-labelledby={`${baseId}-goal-heading`}>
                <div>
                  <h2 id={`${baseId}-goal-heading`} className="text-base font-extrabold tracking-tight sm:text-lg">
                    Qual é o seu objetivo hoje?
                  </h2>
                  <p className={`${s.muted} text-xs`}>
                    Sua escolha ajusta o radar e personaliza a trilha recomendada no final.
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {DIAGNOSTIC_GOALS.map((item) => {
                    const Icon = GOAL_ICONS[item.id];
                    const active = goal === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setGoal(item.id)}
                        className={`${s.opt} ${s.optBlock} ${
                          active ? s.optOn : ""
                        } flex flex-col gap-3 p-4 cursor-pointer`}
                      >
                        <div className="flex w-full items-start justify-between gap-2">
                          <span
                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border"
                            style={{
                              borderColor: active ? "var(--brand)" : "var(--iso-line)",
                              background: active
                                ? "color-mix(in oklab, var(--brand) 18%, var(--iso-paper))"
                                : "var(--iso-stage)",
                              color: active ? "var(--iso-brand-left)" : "var(--iso-text-muted)",
                            }}
                          >
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className={active ? s.pillBrand : s.pill}>{item.badge}</span>
                        </div>

                        <div className="space-y-1 text-left">
                          <p className="text-sm font-extrabold tracking-tight">{item.title}</p>
                          <p className={`${s.muted} text-xs font-normal leading-relaxed`}>
                            {item.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={`flex flex-col-reverse items-center justify-between gap-3 border-t ${s.line} pt-5 sm:flex-row`}>
                <div className={`text-xs ${s.muted} text-center sm:text-left`}>
                  {savedResult ? (
                    <button
                      type="button"
                      onClick={() => {
                        setResult(savedResult);
                        setPhase("result");
                      }}
                      className={`${s.btn} text-xs cursor-pointer`}
                    >
                      Ver último diagnóstico ({savedResult.scorePct}%)
                    </button>
                  ) : (
                    <span>Progresso salvo localmente no seu navegador.</span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleStartQuiz}
                  className={`${s.btnBrand} w-full sm:w-auto sm:min-w-[230px] py-2.5 text-sm cursor-pointer`}
                >
                  Começar diagnóstico
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* ---------------- FASE 2: QUIZ GUIADO ---------------- */}
          {phase === "quiz" && (
            <div className="space-y-4">
              {/* Barra superior de navegação e progresso segmentado */}
              <div className={`${s.card} space-y-3 p-4`}>
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleRestartToIntro}
                    className={`${s.btn} px-3 py-1.5 text-xs cursor-pointer`}
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Objetivo
                  </button>

                  <div className={`${s.mono} flex items-center gap-2 text-xs`}>
                    <span className="font-bold tabular-nums">
                      Pergunta {step + 1} / {totalQuestions}
                    </span>
                    <span className={s.muted}>·</span>
                    <span className={`${s.muted} tabular-nums`}>{progressPct}%</span>
                  </div>
                </div>

                <div
                  className="grid grid-cols-10 gap-1.5"
                  role="navigation"
                  aria-label="Navegação entre perguntas do diagnóstico"
                >
                  {DIAGNOSTIC_QUESTIONS.map((q, idx) => {
                    const val = answers[q.id];
                    const isCurrent = idx === step;
                    const isSkipped = val === DIAGNOSTIC_SKIPPED;
                    const isAnswered = val !== undefined && !isSkipped;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => goToStep(idx)}
                        aria-label={`Pergunta ${idx + 1} — ${q.areaShortLabel}${
                          isAnswered ? " (respondida)" : isSkipped ? " (pulada)" : ""
                        }`}
                        aria-current={isCurrent ? "step" : undefined}
                        className="group py-1 cursor-pointer"
                      >
                        <div className={s.step}>
                          <div
                            className={s.stepFill}
                            style={{
                              transform:
                                isCurrent || isAnswered || isSkipped ? "scaleX(1)" : "scaleX(0)",
                              background: isCurrent
                                ? "var(--iso-brand-left)"
                                : isAnswered
                                ? "var(--iso-ok-left)"
                                : isSkipped
                                ? "var(--iso-warn-left)"
                                : undefined,
                              transition: "transform 0.2s ease, background 0.2s ease",
                            }}
                          />
                        </div>
                        <span
                          className={`${s.mono} mt-1 hidden text-center text-[9.5px] font-bold sm:block ${
                            isCurrent ? "" : s.muted
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Card da Questão */}
              <div className={`${s.card} space-y-5 p-5 sm:p-7`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={s.pillBrand}>{currentQuestion.areaLabel}</span>
                    <span className={s.pill}>{currentQuestion.difficulty}</span>
                  </div>
                  {isSkippedSelected && (
                    <span className={s.pill} style={{ color: "var(--iso-warn-left)" }}>
                      Marcada como “Ainda não sei”
                    </span>
                  )}
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentQuestion.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: direction * 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, x: direction * -14 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="space-y-4"
                  >
                    <h2
                      id={questionLegendId}
                      className="text-lg font-extrabold leading-snug tracking-tight sm:text-xl"
                    >
                      {currentQuestion.question}
                    </h2>

                    {currentQuestion.code && (
                      <pre className={`${s.code} ${s.mono}`}>
                        <code>{currentQuestion.code}</code>
                      </pre>
                    )}

                    <div
                      className="space-y-2.5 pt-1"
                      role="group"
                      aria-labelledby={questionLegendId}
                    >
                      {currentQuestion.options.map((opt, idx) => {
                        const active = selectedVal === idx;
                        return (
                          <button
                            key={`${currentQuestion.id}-opt-${idx}`}
                            type="button"
                            aria-pressed={active}
                            onClick={() => handleSelectOption(idx)}
                            className={`${s.opt} ${s.optBlock} ${
                              active ? s.optOn : ""
                            } flex items-center gap-3 px-4 py-3 text-sm cursor-pointer`}
                          >
                            <span
                              className={`${s.mono} inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-xs font-bold`}
                              style={{
                                borderColor: active ? "var(--brand)" : "var(--iso-line)",
                                background: active ? "var(--brand)" : "var(--iso-stage)",
                                color: active ? "var(--brand-foreground, #fff)" : "var(--iso-text-muted)",
                              }}
                            >
                              {OPTION_LETTERS[idx]}
                            </span>
                            <span className="flex-1 text-left leading-relaxed">{opt}</span>
                            {active && (
                              <Check
                                className="h-4 w-4 shrink-0"
                                style={{ color: "var(--iso-brand-left)" }}
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className={`flex flex-wrap items-center justify-between gap-3 border-t ${s.line} pt-4`}>
                  <button
                    type="button"
                    disabled={step === 0}
                    onClick={() => goToStep(step - 1)}
                    className={`${s.btn} text-xs sm:text-sm cursor-pointer`}
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Anterior
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleSkipQuestion}
                      className={`${s.btn} text-xs sm:text-sm cursor-pointer`}
                    >
                      <HelpCircle className="h-4 w-4" aria-hidden="true" />
                      Ainda não sei
                    </button>

                    {!isLast ? (
                      <button
                        type="button"
                        disabled={selectedVal === undefined}
                        onClick={handleNextOrFinish}
                        className={`${s.btnBrand} text-xs sm:text-sm cursor-pointer`}
                      >
                        Próxima
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={selectedVal === undefined && completedCount === 0}
                        onClick={handleNextOrFinish}
                        className={`${s.btnBrand} text-xs sm:text-sm cursor-pointer`}
                      >
                        Ver meu resultado
                        <Award className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <p className={`${s.muted} hidden items-center justify-center gap-1.5 text-xs sm:flex`}>
                <span>Atalhos:</span>
                <kbd className={s.kbd}>A–D</kbd>
                <span>ou</span>
                <kbd className={s.kbd}>1–4</kbd>
                <span>escolher ·</span>
                <kbd className={s.kbd}>S</kbd>
                <span>ainda não sei ·</span>
                <kbd className={s.kbd}>Enter</kbd>
                <span>avançar</span>
              </p>
            </div>
          )}

          {/* ---------------- FASE 3: RESULTADO PRINCIPAL ---------------- */}
          {phase === "result" && result && (
            <div className={`${s.card} ${s.fadeIn} space-y-6 p-5 sm:p-7`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={s.pillBrand}>
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Diagnóstico Concluído
                  </span>
                  {result.goal && (
                    <span className={s.pill}>
                      Foco: {DIAGNOSTIC_GOALS.find((g) => g.id === result.goal)?.title}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleRestartToIntro}
                  className={`${s.btn} px-3 py-1.5 text-xs cursor-pointer`}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Refazer diagnóstico
                </button>
              </div>

              <div className="space-y-2">
                <p
                  className={`${s.mono} text-[11px] font-bold uppercase tracking-[0.12em]`}
                  style={{ color: "var(--iso-brand-left)" }}
                >
                  Seu perfil calibrado
                </p>
                <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
                  {result.levelLabel}
                </h1>
                <p className={`${s.muted} text-sm leading-relaxed`}>{result.summary}</p>
              </div>

              {/* HUD Numérico do Diagnóstico */}
              <dl className={`${s.stage} grid grid-cols-2 gap-px overflow-hidden sm:grid-cols-4`}>
                <div className="px-3.5 py-3">
                  <dt className={`${s.mono} ${s.muted} text-[10px] font-bold uppercase tracking-[0.12em]`}>
                    Aproveitamento
                  </dt>
                  <dd
                    className={`${s.mono} mt-1 text-xl font-extrabold tabular-nums`}
                    style={{ color: "var(--iso-brand-left)" }}
                  >
                    {result.scorePct}%
                  </dd>
                </div>
                <div className="px-3.5 py-3">
                  <dt className={`${s.mono} ${s.muted} text-[10px] font-bold uppercase tracking-[0.12em]`}>
                    Acertos
                  </dt>
                  <dd
                    className={`${s.mono} mt-1 text-xl font-extrabold tabular-nums`}
                    style={{ color: "var(--iso-ok-left)" }}
                  >
                    {result.totalCorrect}/{result.totalQuestions}
                  </dd>
                </div>
                <div className="px-3.5 py-3">
                  <dt className={`${s.mono} ${s.muted} text-[10px] font-bold uppercase tracking-[0.12em]`}>
                    Puladas
                  </dt>
                  <dd
                    className={`${s.mono} mt-1 text-xl font-extrabold tabular-nums`}
                    style={{ color: "var(--iso-warn-left)" }}
                  >
                    {result.totalSkipped}
                  </dd>
                </div>
                <div className="px-3.5 py-3">
                  <dt className={`${s.mono} ${s.muted} text-[10px] font-bold uppercase tracking-[0.12em]`}>
                    Dispensas
                  </dt>
                  <dd className={`${s.mono} mt-1 text-xl font-extrabold tabular-nums`}>
                    {result.exemptedTracks.length}
                  </dd>
                </div>
              </dl>

              {/* Ponto de Partida Ideal (Cartucho Recomendado) */}
              {recTrack && (() => {
                const recBrand = getTrackBrandTheme(recTrack.slug);
                const recTotal = TRACK_TOTALS[recTrack.slug] ?? 12;
                const recDone = getTrackCompletedCount(recTrack.slug);
                return (
                  <div
                    className={`${s.trackCard} space-y-4 p-5`}
                    style={{
                      ["--acc" as string]: recBrand.accent,
                      borderColor: "color-mix(in oklab, var(--brand) 45%, var(--iso-line))",
                    }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5 min-w-0 flex-1">
                        <span className={s.techTile} aria-hidden="true">
                          <TrackBrandIcon slug={recTrack.slug} className="h-6 w-6" />
                        </span>
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={s.pillBrand}>Passo 1 · Ponto de partida ideal</span>
                            <span className={s.tag}>{recTrack.badge}</span>
                          </div>
                          <h2 className="text-lg font-extrabold tracking-tight sm:text-xl">
                            {recTrack.title}
                          </h2>
                          <p className={`${s.muted} text-xs leading-relaxed sm:text-sm`}>
                            {recTrack.description}
                          </p>
                        </div>
                      </div>

                      <IsoTower done={recDone} total={recTotal} size="sm" />
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <Link href={`/trilha/${recTrack.slug}`} className={s.btnBrand}>
                        Iniciar trilha agora
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link href="/roadmap" className={s.btn}>
                        <Compass className="h-4 w-4" aria-hidden="true" />
                        Ver mapa de carreiras
                      </Link>
                    </div>
                  </div>
                );
              })()}

              {/* Próximos passos na sequência */}
              <div className={`${s.item} space-y-3`}>
                <p className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.12em]`}>
                  Na sequência da sua rota
                </p>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {nextTrackItems.slice(0, 3).map((track, idx) => (
                    <li key={track.slug}>
                      <Link href={`/trilha/${track.slug}`} className={`${s.lessonRow} ${s.card} px-3 py-2.5`}>
                        <span className={`${s.mono} ${s.pill} px-2 py-0.5 text-[10px]`}>
                          0{idx + 2}
                        </span>
                        <TrackBrandIcon slug={track.slug} className="h-4 w-4 shrink-0" />
                        <span className="min-w-0 flex-1 truncate text-xs font-bold">
                          {track.title}
                        </span>
                        <ArrowRight className={`h-3.5 w-3.5 shrink-0 ${s.muted}`} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/lab" className={`${s.lessonRow} ${s.card} px-3 py-2.5`}>
                      <Briefcase
                        className="h-4 w-4 shrink-0"
                        style={{ color: "var(--iso-brand-left)" }}
                        aria-hidden="true"
                      />
                      <span className="min-w-0 flex-1 truncate text-xs font-bold">
                        Tickets reais no Lab Pro
                      </span>
                      <ArrowRight className={`h-3.5 w-3.5 shrink-0 ${s.muted}`} aria-hidden="true" />
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Dispensas / Atalhos Opcionais */}
              {result.exemptedTracks.length > 0 && (
                <div className={`${s.good} flex-wrap items-center justify-between gap-3`}>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      <strong>Atalho liberado (dispensa opcional):</strong> domínio prévio detectado em:
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {result.exemptedTracks.map((slug) => {
                      const t = TRACKS.find((item) => item.slug === slug);
                      return (
                        <Link key={slug} href={`/trilha/${slug}`} className={s.pill}>
                          {t?.title ?? slug}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* =====================================================================
          SEÇÕES INFERIORES DO RESULTADO: RAIO-X POR ÁREA & GABARITO COMENTADO
          ===================================================================== */}
      {phase === "result" && result && (
        <div className="space-y-6">
          {/* Raio-X por Área */}
          <section className={`${s.card} space-y-4 p-5 sm:p-6`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-1">
                <span className={s.pill}>Raio-X Técnico</span>
                <h2 className="text-lg font-extrabold tracking-tight">
                  Desempenho por área de conhecimento
                </h2>
              </div>
              <span className={`${s.muted} text-xs`}>
                Clique em qualquer bloco para abrir a trilha correspondente
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {result.areaScores.map((area) => {
                const brand = getTrackBrandTheme(area.relatedTrack);
                const lit = Math.round((area.pct / 100) * 12);
                const statusLabel =
                  area.pct === 100
                    ? "Dominado"
                    : area.pct > 0
                    ? "Em progresso"
                    : "Ponto de estudo";
                return (
                  <Link
                    key={area.area}
                    href={`/trilha/${area.relatedTrack}`}
                    className={`${s.trackCard} flex flex-col gap-3 p-4`}
                    style={{ ["--acc" as string]: brand.accent }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 min-w-0">
                        <TrackBrandIcon slug={area.relatedTrack} className="h-4 w-4 shrink-0" />
                        <span className="truncate text-sm font-bold">{area.shortLabel}</span>
                      </span>
                      <span
                        className={area.pct === 100 ? s.pillBrand : s.pill}
                        style={
                          area.pct === 100
                            ? {
                                color: "var(--iso-ok-left)",
                                borderColor: "color-mix(in oklab, var(--iso-ok-left) 40%, transparent)",
                              }
                            : undefined
                        }
                      >
                        {statusLabel}
                      </span>
                    </div>

                    <div className={s.meter} aria-hidden="true">
                      {Array.from({ length: 12 }).map((_, k) => (
                        <span key={k} data-on={k < lit ? "" : undefined} />
                      ))}
                    </div>

                    <div className={`${s.mono} ${s.muted} flex items-center justify-between text-[11px]`}>
                      <span>
                        {area.correct}/{area.total} acerto(s)
                        {area.skipped > 0 ? ` · ${area.skipped} pulada(s)` : ""}
                      </span>
                      <span className="font-bold tabular-nums" style={{ color: "var(--iso-text)" }}>
                        {area.pct}%
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Revisão Educativa das Perguntas */}
          {result.answers && (
            <section className={`${s.card} overflow-hidden`}>
              <button
                type="button"
                aria-expanded={showReview}
                onClick={() => setShowReview((v) => !v)}
                className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left sm:px-6 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <BookOpen
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--iso-brand-left)" }}
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-sm font-extrabold tracking-tight sm:text-base">
                      Revisar perguntas e gabarito comentado ({DIAGNOSTIC_QUESTIONS.length})
                    </h2>
                    <p className={`${s.muted} text-xs`}>
                      Confira a explicação técnica de cada questão, incluindo as que você marcou “Ainda não sei”.
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform ${s.muted} ${
                    showReview ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {showReview && (
                <div className={`border-t ${s.line} grid gap-3 p-4 sm:p-6`}>
                  {DIAGNOSTIC_QUESTIONS.map((q, idx) => {
                    const userAns = result.answers?.[q.id];
                    const isSkipped = userAns === undefined || userAns === DIAGNOSTIC_SKIPPED;
                    const isCorrect = userAns === q.correctIndex;
                    return (
                      <div key={q.id} className={`${s.item} space-y-2.5`}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className={`${s.mono} ${s.muted} text-xs font-bold`}>
                              #{String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className={s.pill}>{q.areaShortLabel}</span>
                          </div>
                          {isCorrect ? (
                            <span
                              className={`${s.mono} inline-flex items-center gap-1 text-xs font-bold`}
                              style={{ color: "var(--iso-ok-left)" }}
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                              Acertou
                            </span>
                          ) : isSkipped ? (
                            <span
                              className={`${s.mono} inline-flex items-center gap-1 text-xs font-bold`}
                              style={{ color: "var(--iso-warn-left)" }}
                            >
                              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              Ainda não sei
                            </span>
                          ) : (
                            <span className={`${s.mono} inline-flex items-center gap-1 text-xs font-bold text-[#d2453d]`}>
                              <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              Errou
                            </span>
                          )}
                        </div>

                        <p className="text-sm font-bold leading-snug">{q.question}</p>

                        {q.code && (
                          <pre className={`${s.code} ${s.mono}`}>
                            <code>{q.code}</code>
                          </pre>
                        )}

                        {!isCorrect && !isSkipped && userAns !== undefined && (
                          <div className={s.bad}>
                            <span>Sua resposta: {q.options[userAns]}</span>
                          </div>
                        )}

                        <div className={s.good}>
                          <span>Resposta correta: {q.options[q.correctIndex]}</span>
                        </div>

                        <p className={`${s.muted} text-xs leading-relaxed`}>{q.explanation}</p>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
}
