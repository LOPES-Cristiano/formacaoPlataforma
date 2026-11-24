"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Compass,
  Info,
  RotateCcw,
  Sparkles,
  Target,
} from "lucide-react";
import { Badge, Button, Progress } from "lopes-ui";
import {
  DIAGNOSTIC_QUESTIONS,
  evaluateDiagnostic,
  loadSavedDiagnostic,
  saveDiagnosticResult,
  type DiagnosticResult,
} from "@/lib/diagnostic";
import { TRACKS } from "@/lib/track-meta";
import { SpotlightCard } from "@/components/tech/SpotlightCard";

const OPTION_LETTERS = ["A", "B", "C", "D"];

export function DiagnosticClient() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<DiagnosticResult | null>(null);

  useEffect(() => {
    const saved = loadSavedDiagnostic();
    if (saved) setResult(saved);
  }, []);

  const currentQuestion = DIAGNOSTIC_QUESTIONS[step];
  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round(((step + 1) / DIAGNOSTIC_QUESTIONS.length) * 100);

  function goToStep(next: number) {
    if (next < 0 || next >= DIAGNOSTIC_QUESTIONS.length || next === step) return;
    setDirection(next > step ? 1 : -1);
    setStep(next);
  }

  function handleSelectOption(optionIdx: number) {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIdx }));
  }

  function handleFinish() {
    const evaluated = evaluateDiagnostic(answers);
    saveDiagnosticResult(evaluated);
    setResult(evaluated);
  }

  function handleRestart() {
    setResult(null);
    setAnswers({});
    setStep(0);
  }

  if (result) {
    const recTrack = TRACKS.find((t) => t.slug === result.recommendedTrack);
    return (
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Hero Resultado */}
        <SpotlightCard className="rounded-2xl border-border bg-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary" className="gap-1.5 px-3 py-1 text-xs">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Diagnóstico Concluído
              </Badge>
              <Badge variant="neutral" className="px-3 py-1 text-xs">
                {result.totalCorrect} de {result.totalQuestions} acertos
              </Badge>
            </div>
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              onClick={handleRestart}
            >
              Refazer avaliação
            </Button>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 items-center">
            <div className="lg:col-span-8 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-brand">
                Seu ponto de partida recomendado
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                {result.levelLabel}
              </h1>
              <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                {result.summary}
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-border bg-surface-muted/40 p-4 text-center">
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Aproveitamento
                </p>
                <p className="mt-1 text-2xl font-extrabold text-brand tabular-nums">
                  {result.scorePct}%
                </p>
              </div>
              <div className="rounded-xl border border-border bg-surface-muted/40 p-4 text-center">
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Dispensas
                </p>
                <p className="mt-1 text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  {result.exemptedTracks.length}
                </p>
              </div>
            </div>
          </div>

          {/* Desempenho por área */}
          <div className="space-y-3 pt-2 border-t border-border/80">
            <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Desempenho por área de conhecimento
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {result.areaScores.map((area) => (
                <div
                  key={area.area}
                  className="rounded-xl border border-border bg-surface-muted/35 p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-foreground truncate">
                      {area.label}
                    </span>
                    <span className="font-bold text-brand tabular-nums shrink-0">
                      {area.pct}%
                    </span>
                  </div>
                  <Progress
                    value={area.pct}
                    size="sm"
                    tone={area.pct >= 70 ? "success" : "primary"}
                  />
                  <p className="text-[11px] text-muted-foreground">
                    {area.correct} de {area.total} acerto(s)
                  </p>
                </div>
              ))}
            </div>
          </div>

          {result.exemptedTracks.length > 0 && (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/8 p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Conteúdos que você já pode pular (opcional)</span>
              </div>
              <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed">
                Seu desempenho indica domínio prévio nos módulos abaixo. Você pode avançar direto para a trilha recomendada (o XP continua sendo concedido apenas ao concluir os exercícios práticos):
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {result.exemptedTracks.map((slug) => {
                  const t = TRACKS.find((item) => item.slug === slug);
                  return (
                    <Badge key={slug} variant="success" className="px-2.5 py-1 text-xs">
                      {t?.title ?? slug}
                    </Badge>
                  );
                })}
              </div>
            </div>
          )}

          {/* Ações */}
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-border/80">
            {recTrack && (
              <Link href={`/trilha/${recTrack.slug}`}>
                <Button variant="brand" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Começar por: {recTrack.title}
                </Button>
              </Link>
            )}
            <Link href="/lab">
              <Button variant="outline" leftIcon={<Briefcase className="h-4 w-4" />}>
                Explorar Lab Pro
              </Button>
            </Link>
            <Link href="/roadmap">
              <Button variant="ghost" leftIcon={<Compass className="h-4 w-4" />}>
                Ver Mapa de Estudos
              </Button>
            </Link>
          </div>
        </SpotlightCard>
      </div>
    );
  }

  const selectedIdx = answers[currentQuestion.id];
  const isLast = step === DIAGNOSTIC_QUESTIONS.length - 1;
  const distinctAreas = Array.from(
    new Map(DIAGNOSTIC_QUESTIONS.map((q) => [q.area, q.areaLabel])).entries()
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Cabeçalho clean */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Badge variant="primary" className="gap-1.5 px-2.5 py-0.5 text-xs">
              <Target className="h-3.5 w-3.5" aria-hidden="true" />
              Avaliação Diagnóstica
            </Badge>
            <span className="text-xs text-muted-foreground">~2 minutos • 10 perguntas</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Descubra seu ponto de partida ideal
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl">
            Sem nota eliminatória: responda o que souber para receber uma recomendação personalizada e pular etapas que você já domina.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-32">
            <Progress value={progressPct} size="sm" />
          </div>
          <span className="text-xs font-bold tabular-nums text-foreground">
            {step + 1}/{DIAGNOSTIC_QUESTIONS.length}
          </span>
        </div>
      </div>

      {/* Layout em 2 colunas */}
      <div className="grid gap-5 lg:grid-cols-12 items-start">
        {/* Card principal da pergunta */}
        <div className="lg:col-span-8">
          <SpotlightCard className="rounded-2xl border-border bg-card p-6 sm:p-7 space-y-5">
            {/* Indicadores de passo */}
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-border/80">
              <Badge variant="neutral" className="px-2.5 py-1 text-xs">
                {currentQuestion.areaLabel}
              </Badge>
              <div className="flex items-center gap-1">
                {DIAGNOSTIC_QUESTIONS.map((q, idx) => {
                  const answered = answers[q.id] !== undefined;
                  const active = idx === step;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => goToStep(idx)}
                      aria-label={`Ir para pergunta ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        active
                          ? "w-6 bg-brand"
                          : answered
                          ? "w-2 bg-emerald-500"
                          : "w-2 bg-border hover:bg-muted-foreground/50"
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, x: direction * 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -18 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="space-y-4"
              >
                <h2 className="text-lg sm:text-xl font-bold text-foreground leading-snug">
                  {currentQuestion.question}
                </h2>

                {currentQuestion.code && (
                  <pre className="rounded-xl border border-border bg-surface-muted/60 p-4 font-mono text-xs sm:text-[13px] text-foreground overflow-x-auto leading-relaxed">
                    {currentQuestion.code}
                  </pre>
                )}

                <div className="space-y-2.5 pt-1">
                  {currentQuestion.options.map((opt, idx) => {
                    const active = selectedIdx === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectOption(idx)}
                        className={`w-full text-left flex items-center gap-3.5 rounded-xl border px-4 py-3.5 text-sm transition cursor-pointer ${
                          active
                            ? "border-brand bg-brand-soft/45 text-foreground font-semibold shadow-2xs"
                            : "border-border bg-surface hover:bg-surface-hover text-foreground/90"
                        }`}
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold transition ${
                            active
                              ? "border-brand bg-brand text-brand-foreground"
                              : "border-border bg-surface-muted text-muted-foreground"
                          }`}
                        >
                          {OPTION_LETTERS[idx]}
                        </span>
                        <span className="leading-relaxed">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between pt-4 border-t border-border/80">
              <Button
                variant="outline"
                size="sm"
                disabled={step === 0}
                leftIcon={<ArrowLeft className="h-4 w-4" />}
                onClick={() => goToStep(step - 1)}
              >
                Anterior
              </Button>

              {!isLast ? (
                <Button
                  variant="brand"
                  size="sm"
                  disabled={selectedIdx === undefined}
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={() => goToStep(step + 1)}
                >
                  Próxima pergunta
                </Button>
              ) : (
                <Button
                  variant="brand"
                  size="sm"
                  disabled={answeredCount < DIAGNOSTIC_QUESTIONS.length}
                  rightIcon={<Award className="h-4 w-4" />}
                  onClick={handleFinish}
                >
                  Ver minha recomendação
                </Button>
              )}
            </div>
          </SpotlightCard>
        </div>

        {/* Painel lateral informativo */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl border border-border bg-card p-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Áreas avaliadas
            </h3>
            <div className="space-y-2">
              {distinctAreas.map(([areaKey, label]) => {
                const isCurrent = currentQuestion.area === areaKey;
                const areaQuestions = DIAGNOSTIC_QUESTIONS.filter((q) => q.area === areaKey);
                const areaAnswered = areaQuestions.every((q) => answers[q.id] !== undefined);
                return (
                  <div
                    key={areaKey}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs transition ${
                      isCurrent
                        ? "border-brand bg-brand-soft/35 text-foreground font-semibold"
                        : areaAnswered
                        ? "border-emerald-500/30 bg-emerald-500/8 text-emerald-700 dark:text-emerald-300"
                        : "border-border bg-surface-muted/35 text-muted-foreground"
                    }`}
                  >
                    <span className="truncate">{label}</span>
                    {areaAnswered && (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface-muted/35 p-4 flex items-start gap-3 text-xs text-muted-foreground leading-relaxed">
            <Info className="h-4 w-4 shrink-0 text-brand mt-0.5" aria-hidden="true" />
            <p>
              Você pode refazer o diagnóstico quando quiser. O resultado fica salvo localmente no navegador para guiar sua jornada.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
