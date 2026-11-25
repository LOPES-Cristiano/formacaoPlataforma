"use client";

import { useCallback, useEffect, useId, useState } from "react";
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
import { Button, Progress } from "lopes-ui";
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
import { SpotlightCard } from "@/components/tech/SpotlightCard";
import { Pill } from "@/components/tech/Pill";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

const GOAL_ICONS: Record<DiagnosticGoal, typeof Rocket> = {
  zero: Rocket,
  frontend: Layout,
  backend: Server,
  fullstack: Layers,
};

type Phase = "intro" | "quiz" | "result";

export function DiagnosticClient() {
  const prefersReducedMotion = useReducedMotion();
  const baseId = useId();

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
  const currentQuestion = DIAGNOSTIC_QUESTIONS[step];
  const selectedVal = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isLast = step === totalQuestions - 1;
  const completedCount = Object.keys(answers).length;
  const progressPct = Math.round(((step + 1) / totalQuestions) * 100);

  const finishWithAnswers = useCallback(
    (finalAnswers: Record<string, number>) => {
      const evaluated = evaluateDiagnostic(finalAnswers, goal);
      saveDiagnosticResult(evaluated);
      setResult(evaluated);
      setSavedResult(evaluated);
      setShowReview(false);
      setPhase("result");
      setLiveStatus(
        `Diagnóstico concluído. Aproveitamento de ${evaluated.scorePct}%. Nível: ${evaluated.levelLabel}.`
      );
    },
    [goal]
  );

  const goToStep = useCallback(
    (next: number) => {
      if (next < 0 || next >= totalQuestions || next === step) return;
      setDirection(next > step ? 1 : -1);
      setStep(next);
      setLiveStatus(
        `Pergunta ${next + 1} de ${totalQuestions}: ${DIAGNOSTIC_QUESTIONS[next].areaShortLabel}`
      );
    },
    [step, totalQuestions]
  );

  const handleSelectOption = useCallback(
    (optionIdx: number) => {
      if (!currentQuestion) return;
      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIdx }));
    },
    [currentQuestion]
  );

  const handleSkipQuestion = useCallback(() => {
    if (!currentQuestion) return;
    const nextAnswers = { ...answers, [currentQuestion.id]: DIAGNOSTIC_SKIPPED };
    setAnswers(nextAnswers);
    if (isLast) {
      finishWithAnswers(nextAnswers);
    } else {
      setDirection(1);
      setStep((s) => s + 1);
      setLiveStatus(
        `Pergunta ${step + 1} marcada como ainda não sei. Avançando para pergunta ${step + 2} de ${totalQuestions}.`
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
  }

  // Keyboard shortcuts during quiz (1-4, A-D, S to skip, Enter to advance)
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

  /* =========================================================================
     FASE 1: BOAS-VINDAS & ESCOLHA DE OBJETIVO
     ========================================================================= */
  if (!ready) {
    return <div className="mx-auto min-h-[60vh] max-w-6xl" aria-busy="true" />;
  }

  if (phase === "intro") {
    const steps = [
      { icon: Target, title: "Escolha seu objetivo", text: "Frontend, backend, fullstack ou do zero." },
      { icon: HelpCircle, title: "Responda 10 perguntas", text: "Não sabe? Marque “Ainda não sei”, sem penalidade." },
      { icon: Rocket, title: "Receba seu plano", text: "Trilha ideal, o que pular e gabarito comentado." },
    ];

    return (
      <div className="relative mx-auto max-w-6xl">
        <p role="status" aria-live="polite" className="sr-only">
          {liveStatus}
        </p>

        {/* Brilho decorativo de fundo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-10 -z-10 h-[520px] opacity-80"
          style={{
            maskImage: "radial-gradient(ellipse 70% 70% at 50% 40%, #000 20%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 70% at 50% 40%, #000 20%, transparent 100%)",
            background:
              "radial-gradient(60% 60% at 20% 20%, color-mix(in oklab, var(--brand) 22%, transparent), transparent 70%), radial-gradient(45% 50% at 85% 10%, color-mix(in oklab, var(--brand) 12%, transparent), transparent 70%)",
          }}
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 items-center pt-4 pb-12 lg:pt-10 lg:pb-16 lg:min-h-[calc(100vh-17rem)]">
          {/* Coluna esquerda: proposta de valor */}
          <div className="lg:col-span-5 space-y-7">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-brand/30 bg-brand-soft/60 px-3.5 py-1.5 text-xs font-bold text-brand">
                <Target className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Avaliação Diagnóstica
              </span>

              <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-foreground leading-[1.05]">
                Descubra por onde{" "}
                <span className="text-brand">começar</span> sua formação.
              </h1>

              <p className="text-base text-muted-foreground leading-relaxed max-w-md">
                Um teste rápido e sem pressão para montar o caminho certo para você e pular o que
                você já domina.
              </p>
            </div>

            <ol className="space-y-4">
              {steps.map((s, i) => {
                const Icon = s.icon;
                return (
                  <li key={s.title} className="flex items-start gap-3.5">
                    <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/30 bg-brand-soft/50 text-brand">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                      <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand font-mono text-[9px] font-bold text-brand-foreground">
                        {i + 1}
                      </span>
                    </span>
                    <div className="pt-0.5">
                      <p className="text-sm font-bold text-foreground">{s.title}</p>
                      <p className="text-sm text-muted-foreground leading-snug">{s.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-brand" aria-hidden="true" /> ~2 minutos
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" /> Sem nota eliminatória
              </span>
            </div>
          </div>

          {/* Coluna direita: escolha de objetivo */}
          <div className="lg:col-span-7">
            <SpotlightCard className="rounded-3xl border-border bg-card p-5 sm:p-8 space-y-6 shadow-lg">
              <fieldset className="space-y-4 border-0 p-0 m-0">
                <legend className="mb-4">
                  <span className="block text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
                    Qual é o seu objetivo hoje?
                  </span>
                  <span className="mt-1 block text-sm font-normal text-muted-foreground">
                    Isso personaliza a trilha recomendada no final.
                  </span>
                </legend>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  {DIAGNOSTIC_GOALS.map((item) => {
                    const Icon = GOAL_ICONS[item.id];
                    const active = goal === item.id;
                    const inputId = `${baseId}-goal-${item.id}`;
                    return (
                      <label
                        key={item.id}
                        htmlFor={inputId}
                        className={`group relative flex flex-col gap-4 rounded-2xl border-2 p-5 cursor-pointer transition-all has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand ${
                          active
                            ? "border-brand bg-brand-soft/50 shadow-md -translate-y-0.5"
                            : "border-border bg-surface hover:border-brand/45 hover:-translate-y-0.5 hover:shadow-sm"
                        }`}
                      >
                        <input
                          id={inputId}
                          type="radio"
                          name={`${baseId}-goal`}
                          value={item.id}
                          checked={active}
                          onChange={() => setGoal(item.id)}
                          className="sr-only"
                        />

                        <div className="flex items-start justify-between">
                          <span
                            className={`flex h-12 w-12 items-center justify-center rounded-2xl transition ${
                              active
                                ? "bg-brand text-brand-foreground shadow-md"
                                : "bg-surface-muted text-muted-foreground group-hover:text-brand"
                            }`}
                          >
                            <Icon className="h-6 w-6" aria-hidden="true" />
                          </span>
                          <span
                            aria-hidden="true"
                            className={`flex h-6 w-6 items-center justify-center rounded-full border-2 transition ${
                              active
                                ? "border-brand bg-brand text-brand-foreground"
                                : "border-border bg-transparent"
                            }`}
                          >
                            {active && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          <p className="text-base font-extrabold text-foreground leading-tight">
                            {item.title}
                          </p>
                          <p className="text-[13px] text-muted-foreground leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        <span
                          className={`self-start rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            active
                              ? "bg-brand/15 text-brand"
                              : "bg-surface-muted text-muted-foreground"
                          }`}
                        >
                          {item.badge}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-5 border-t border-border/80">
                <div className="text-xs text-muted-foreground text-center sm:text-left">
                  {savedResult ? (
                    <button
                      type="button"
                      onClick={() => {
                        setResult(savedResult);
                        setPhase("result");
                      }}
                      className="font-semibold text-brand hover:underline cursor-pointer"
                    >
                      Ver meu último resultado ({savedResult.scorePct}%)
                    </button>
                  ) : (
                    <span>Resultado salvo apenas no seu navegador.</span>
                  )}
                </div>

                <Button
                  variant="brand"
                  size="lg"
                  rightIcon={<ArrowRight className="h-5 w-5" />}
                  onClick={handleStartQuiz}
                  className="w-full sm:w-auto sm:min-w-[240px] text-base font-bold"
                >
                  Começar diagnóstico
                </Button>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    );
  }

  /* =========================================================================
     FASE 3: RESULTADO ACIONÁVEL + REVISÃO EDUCATIVA
     ========================================================================= */
  if (phase === "result" && result) {
    const recTrack = TRACKS.find((t) => t.slug === result.recommendedTrack);
    const nextTrackItems = (result.nextTracks ?? [])
      .map((slug) => TRACKS.find((t) => t.slug === slug))
      .filter((t): t is NonNullable<typeof t> => Boolean(t) && t?.slug !== recTrack?.slug);

    const ringRadius = 42;
    const ringCircumference = 2 * Math.PI * ringRadius;
    const ringOffset = ringCircumference * (1 - result.scorePct / 100);

    return (
      <div className="mx-auto max-w-5xl space-y-6">
        <p role="status" aria-live="polite" className="sr-only">
          {liveStatus}
        </p>

        {/* Hero Resultado */}
        <SpotlightCard className="rounded-2xl border-border bg-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Pill variant="primary" className="inline-flex items-center gap-1.5 px-3 py-1 text-xs">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Diagnóstico Concluído
              </Pill>
              {result.goal && (
                <Pill variant="neutral" className="px-3 py-1 text-xs">
                  Objetivo: {DIAGNOSTIC_GOALS.find((g) => g.id === result.goal)?.title}
                </Pill>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              onClick={handleRestartToIntro}
            >
              Refazer diagnóstico
            </Button>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 items-center">
            {/* Gauge SVG + Resumo */}
            <div className="lg:col-span-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="relative h-24 w-24 shrink-0 flex items-center justify-center">
                <svg
                  role="img"
                  viewBox="0 0 100 100"
                  className="h-24 w-24 -rotate-90"
                >
                  <title>{`Aproveitamento de ${result.scorePct}% no diagnóstico`}</title>
                  <circle
                    cx="50"
                    cy="50"
                    r={ringRadius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-border"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r={ringRadius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    className="text-brand transition-[stroke-dashoffset] duration-700 ease-out"
                  />
                </svg>
                <span className="absolute text-xl font-extrabold text-foreground tabular-nums">
                  {result.scorePct}%
                </span>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-brand">
                  Seu perfil atual
                </p>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                  {result.levelLabel}
                </h1>
                <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                  {result.summary}
                </p>
              </div>
            </div>

            {/* 3 métricas rápidas */}
            <div className="lg:col-span-4 grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-border bg-surface-muted/40 p-3 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Acertos
                </p>
                <p className="mt-1 text-xl font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  {result.totalCorrect}/{result.totalQuestions}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-surface-muted/40 p-3 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Puladas
                </p>
                <p className="mt-1 text-xl font-extrabold text-amber-600 dark:text-amber-400 tabular-nums">
                  {result.totalSkipped}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-surface-muted/40 p-3 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Dispensas
                </p>
                <p className="mt-1 text-xl font-extrabold text-brand tabular-nums">
                  {result.exemptedTracks.length}
                </p>
              </div>
            </div>
          </div>

          {/* Plano de Estudos Recomendado */}
          <div className="grid gap-4 lg:grid-cols-12 pt-4 border-t border-border/80">
            {recTrack && (
              <div className="lg:col-span-7 rounded-2xl border-2 border-brand/40 bg-brand-soft/25 p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand">
                      Passo 1 — Comece por aqui
                    </span>
                    <Pill variant="primary" className="text-[10px]">
                      {recTrack.badge}
                    </Pill>
                  </div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-foreground">
                    {recTrack.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {recTrack.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Link href={`/trilha/${recTrack.slug}`}>
                    <Button variant="brand" rightIcon={<ArrowRight className="h-4 w-4" />}>
                      Iniciar trilha agora
                    </Button>
                  </Link>
                  <Link href="/roadmap">
                    <Button variant="ghost" size="sm" leftIcon={<Compass className="h-4 w-4" />}>
                      Ver mapa completo
                    </Button>
                  </Link>
                </div>
              </div>
            )}

            <div className="lg:col-span-5 rounded-2xl border border-border bg-surface-muted/35 p-5 space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Na sequência da sua jornada
              </p>
              <ul className="space-y-2">
                {nextTrackItems.slice(0, 3).map((track, idx) => (
                  <li key={track.slug}>
                    <Link
                      href={`/trilha/${track.slug}`}
                      className="flex items-center justify-between gap-2 rounded-xl border border-border bg-card px-3.5 py-2.5 text-xs hover:border-brand/50 transition"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface-muted font-mono text-[10px] font-bold text-muted-foreground">
                          {idx + 2}
                        </span>
                        <span className="font-semibold text-foreground truncate">
                          {track.title}
                        </span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/lab"
                className="flex items-center justify-between gap-2 rounded-xl border border-brand/25 bg-brand-soft/20 px-3.5 py-2.5 text-xs font-semibold text-brand hover:bg-brand-soft/35 transition"
              >
                <span className="flex items-center gap-2">
                  <Briefcase className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Praticar tickets reais no Lab Pro
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Dispensas opcionais */}
          {result.exemptedTracks.length > 0 && (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/8 px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-foreground">
                <CheckCircle2
                  className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                  aria-hidden="true"
                />
                <span>
                  <strong>Você já pode pular (opcional):</strong> domínio prévio detectado em
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {result.exemptedTracks.map((slug) => {
                  const t = TRACKS.find((item) => item.slug === slug);
                  return (
                    <Link key={slug} href={`/trilha/${slug}`}>
                      <Pill variant="success" className="px-2.5 py-1 text-xs hover:opacity-85">
                        {t?.title ?? slug}
                      </Pill>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </SpotlightCard>

        {/* Desempenho por Área */}
        <section className="rounded-2xl border border-border bg-card p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Raio-X por área de conhecimento
            </h2>
            <span className="text-xs text-muted-foreground">
              Clique em uma área para ir direto à trilha correspondente
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {result.areaScores.map((area) => {
              const statusLabel =
                area.pct === 100
                  ? "Dominado"
                  : area.pct > 0
                  ? "Em progresso"
                  : "Ponto de estudo";
              const statusVariant =
                area.pct === 100 ? "success" : area.pct > 0 ? "warning" : "neutral";
              return (
                <Link
                  key={area.area}
                  href={`/trilha/${area.relatedTrack}`}
                  className="group rounded-xl border border-border bg-surface-muted/30 p-4 space-y-2.5 hover:border-brand/50 hover:bg-surface-hover transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-foreground truncate group-hover:text-brand transition-colors">
                      {area.shortLabel}
                    </span>
                    <Pill variant={statusVariant} className="text-[10px] shrink-0">
                      {statusLabel}
                    </Pill>
                  </div>
                  <Progress
                    value={area.pct}
                    size="sm"
                    tone={area.pct >= 70 ? "success" : "primary"}
                  />
                  <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>
                      {area.correct} de {area.total} acerto(s)
                      {area.skipped > 0 ? ` • ${area.skipped} pulada(s)` : ""}
                    </span>
                    <span className="font-bold text-foreground tabular-nums">{area.pct}%</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Revisão Educativa das Perguntas */}
        {result.answers && (
          <section className="rounded-2xl border border-border bg-card overflow-hidden">
            <button
              type="button"
              aria-expanded={showReview}
              onClick={() => setShowReview((v) => !v)}
              className="w-full flex items-center justify-between gap-3 px-6 py-4 text-left hover:bg-surface-hover transition cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <BookOpen className="h-4 w-4 text-brand shrink-0" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-bold text-foreground">
                    Revisar perguntas e explicações ({DIAGNOSTIC_QUESTIONS.length})
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Veja o gabarito comentado de cada questão, incluindo as que você pulou.
                  </p>
                </div>
              </div>
              <ChevronDown
                className={`h-4 w-4 text-muted-foreground transition-transform ${
                  showReview ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {showReview && (
              <div className="border-t border-border divide-y divide-border/70">
                {DIAGNOSTIC_QUESTIONS.map((q, idx) => {
                  const userAns = result.answers?.[q.id];
                  const isSkipped = userAns === undefined || userAns === DIAGNOSTIC_SKIPPED;
                  const isCorrect = userAns === q.correctIndex;
                  return (
                    <div key={q.id} className="p-5 sm:px-6 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-muted-foreground">
                            #{idx + 1}
                          </span>
                          <Pill variant="neutral" className="text-[10px]">
                            {q.areaShortLabel}
                          </Pill>
                        </div>
                        {isCorrect ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Acertou
                          </span>
                        ) : isSkipped ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            Ainda não sei
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            Errou
                          </span>
                        )}
                      </div>

                      <p className="text-sm font-semibold text-foreground">{q.question}</p>

                      {!isCorrect && !isSkipped && userAns !== undefined && (
                        <p className="text-xs text-rose-600 dark:text-rose-400">
                          Sua resposta: {q.options[userAns]}
                        </p>
                      )}

                      <p className="text-xs text-emerald-700 dark:text-emerald-300 font-medium">
                        Resposta correta: {q.options[q.correctIndex]}
                      </p>

                      <p className="text-xs text-muted-foreground leading-relaxed bg-surface-muted/40 rounded-lg px-3 py-2">
                        {q.explanation}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </div>
    );
  }

  /* =========================================================================
     FASE 2: QUIZ GUIADO (FOCADO, SEM PRESSÃO, COM "AINDA NÃO SEI")
     ========================================================================= */
  const questionLegendId = `${baseId}-q-${currentQuestion.id}`;
  const isSkippedSelected = selectedVal === DIAGNOSTIC_SKIPPED;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <p role="status" aria-live="polite" className="sr-only">
        {liveStatus}
      </p>

      {/* Top Bar minimalista */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleRestartToIntro}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Voltar
          </button>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="font-semibold text-foreground tabular-nums">
              Pergunta {step + 1} de {totalQuestions}
            </span>
            <span>•</span>
            <span className="tabular-nums">{progressPct}%</span>
          </div>
        </div>

        {/* Barra de progresso segmentada e clicável */}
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
                className="group py-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand rounded"
              >
                <span
                  className={`block h-1.5 w-full rounded-full transition-all ${
                    isCurrent
                      ? "bg-brand scale-y-125"
                      : isAnswered
                      ? "bg-emerald-500"
                      : isSkipped
                      ? "bg-amber-500/75"
                      : "bg-border group-hover:bg-muted-foreground/50"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Card principal da pergunta */}
      <SpotlightCard className="rounded-2xl border-border bg-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Pill variant="primary" className="px-2.5 py-0.5 text-xs">
              {currentQuestion.areaLabel}
            </Pill>
            <Pill variant="neutral" className="px-2.5 py-0.5 text-[11px]">
              {currentQuestion.difficulty}
            </Pill>
          </div>
          {isSkippedSelected && (
            <Pill variant="warning" className="text-[11px]">
              Marcada como “Ainda não sei”
            </Pill>
          )}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentQuestion.id}
            initial={prefersReducedMotion ? false : { opacity: 0, x: direction * 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, x: direction * -16 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="space-y-5"
          >
            <fieldset className="space-y-4 border-0 p-0 m-0">
              <legend
                id={questionLegendId}
                className="text-lg sm:text-xl font-bold text-foreground leading-snug"
              >
                {currentQuestion.question}
              </legend>

              {currentQuestion.code && (
                <pre className="rounded-xl border border-border bg-surface-muted/65 p-4 font-mono text-xs sm:text-[13px] text-foreground overflow-x-auto leading-relaxed">
                  <code>{currentQuestion.code}</code>
                </pre>
              )}

              <div className="space-y-2.5 pt-1">
                {currentQuestion.options.map((opt, idx) => {
                  const active = selectedVal === idx;
                  const optId = `${baseId}-${currentQuestion.id}-opt-${idx}`;
                  return (
                    <label
                      key={optId}
                      htmlFor={optId}
                      className={`group flex items-center gap-3.5 rounded-xl border px-4 py-3.5 text-sm transition cursor-pointer has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand ${
                        active
                          ? "border-brand bg-brand-soft/45 text-foreground font-semibold shadow-2xs"
                          : "border-border bg-surface hover:border-brand/40 hover:bg-surface-hover text-foreground/90"
                      }`}
                    >
                      <input
                        id={optId}
                        type="radio"
                        name={currentQuestion.id}
                        value={idx}
                        checked={active}
                        onChange={() => handleSelectOption(idx)}
                        className="sr-only"
                      />
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold transition ${
                          active
                            ? "border-brand bg-brand text-brand-foreground"
                            : "border-border bg-surface-muted text-muted-foreground group-hover:text-foreground"
                        }`}
                      >
                        {OPTION_LETTERS[idx]}
                      </span>
                      <span className="flex-1 leading-relaxed">{opt}</span>
                      {active && (
                        <Check
                          className="h-4 w-4 text-brand shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </motion.div>
        </AnimatePresence>

        {/* Barra de ações intuitiva */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border/80">
          <Button
            variant="outline"
            size="sm"
            disabled={step === 0}
            leftIcon={<ArrowLeft className="h-4 w-4" />}
            onClick={() => goToStep(step - 1)}
          >
            Anterior
          </Button>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<HelpCircle className="h-4 w-4" />}
              onClick={handleSkipQuestion}
            >
              Ainda não sei
            </Button>

            {!isLast ? (
              <Button
                variant="brand"
                size="sm"
                disabled={selectedVal === undefined}
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={handleNextOrFinish}
              >
                Próxima
              </Button>
            ) : (
              <Button
                variant="brand"
                size="sm"
                disabled={selectedVal === undefined && completedCount === 0}
                rightIcon={<Award className="h-4 w-4" />}
                onClick={handleNextOrFinish}
              >
                Ver meu resultado
              </Button>
            )}
          </div>
        </div>
      </SpotlightCard>

      {/* Dica discreta de atalhos no desktop */}
      <p className="hidden sm:flex items-center justify-center gap-2 text-[11px] text-muted-foreground">
        <span>Atalhos:</span>
        <kbd className="rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[10px]">
          A–D
        </kbd>
        <span>ou</span>
        <kbd className="rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[10px]">
          1–4
        </kbd>
        <span>escolher</span>
        <span>•</span>
        <kbd className="rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[10px]">
          S
        </kbd>
        <span>ainda não sei</span>
        <span>•</span>
        <kbd className="rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[10px]">
          Enter
        </kbd>
        <span>avançar</span>
      </p>
    </div>
  );
}
