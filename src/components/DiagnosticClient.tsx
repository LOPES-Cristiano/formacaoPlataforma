"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  RotateCcw,
  Sparkles,
  Target,
} from "lucide-react";
import { Badge, Button, Card, Progress } from "lopes-ui";
import {
  DIAGNOSTIC_QUESTIONS,
  evaluateDiagnostic,
  loadSavedDiagnostic,
  saveDiagnosticResult,
  type DiagnosticResult,
} from "@/lib/diagnostic";
import { TRACKS } from "@/lib/track-meta";

export function DiagnosticClient() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<DiagnosticResult | null>(null);

  useEffect(() => {
    const saved = loadSavedDiagnostic();
    if (saved) setResult(saved);
  }, []);

  const currentQuestion = DIAGNOSTIC_QUESTIONS[step];
  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round(((step + 1) / DIAGNOSTIC_QUESTIONS.length) * 100);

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
      <div className="mx-auto max-w-4xl space-y-6">
        <Card className="p-6 border-brand-border/60 bg-surface">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <Badge variant="primary" className="gap-1">
              <Sparkles className="h-3.5 w-3.5" />
              Diagnóstico Concluído
            </Badge>
            <span className="text-xs text-muted-foreground">
              {result.totalCorrect} de {result.totalQuestions} acertos ({result.scorePct}%)
            </span>
          </div>

          <h1 className="text-2xl font-bold text-foreground mb-2">
            Perfil identificado: {result.levelLabel}
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed mb-5">
            {result.summary}
          </p>

          <div className="grid gap-3 sm:grid-cols-2 mb-6">
            {result.areaScores.map((area) => (
              <div
                key={area.area}
                className="rounded-xl border border-border bg-surface-muted/40 p-3.5 space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-foreground">{area.label}</span>
                  <span className="text-brand tabular-nums">
                    {area.correct}/{area.total} ({area.pct}%)
                  </span>
                </div>
                <Progress value={area.pct} />
              </div>
            ))}
          </div>

          {result.exemptedTracks.length > 0 && (
            <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/8 p-4 mb-6">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300 mb-1.5">
                <CheckCircle2 className="h-4 w-4" />
                <span>Conteúdos dispensados por domínio prévio (opcional)</span>
              </div>
              <p className="text-xs text-foreground/85 mb-2">
                Pelo seu desempenho, você já pode pular os conteúdos abaixo caso prefira ir direto ao próximo nível (o XP só é concedido ao concluir os exercícios práticos):
              </p>
              <div className="flex flex-wrap gap-1.5">
                {result.exemptedTracks.map((slug) => {
                  const t = TRACKS.find((item) => item.slug === slug);
                  return (
                    <Badge key={slug} variant="success">
                      {t?.title ?? slug}
                    </Badge>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border">
            <div className="flex flex-wrap items-center gap-2">
              {recTrack && (
                <Link href={`/trilha/${recTrack.slug}`}>
                  <Button variant="brand" rightIcon={<ArrowRight className="h-4 w-4" />}>
                    Começar por: {recTrack.title}
                  </Button>
                </Link>
              )}
              <Link href="/roadmap">
                <Button variant="outline" leftIcon={<Compass className="h-4 w-4" />}>
                  Ver Mapa de Estudos
                </Button>
              </Link>
            </div>
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              onClick={handleRestart}
            >
              Refazer diagnóstico
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const selectedIdx = answers[currentQuestion.id];
  const isLast = step === DIAGNOSTIC_QUESTIONS.length - 1;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Badge variant="primary" className="gap-1">
            <Target className="h-3.5 w-3.5" />
            Avaliação Diagnóstica
          </Badge>
          <span className="text-xs text-muted-foreground">
            Pergunta {step + 1} de {DIAGNOSTIC_QUESTIONS.length}
          </span>
        </div>
        <h1 className="text-2xl font-bold text-foreground">
          Descubra seu ponto de partida ideal na Formação Dev
        </h1>
        <p className="text-sm text-muted-foreground">
          Sem pressão e sem nota eliminatória: responda o que souber para recomendarmos a trilha certa e dispensarmos etapas que você já domina.
        </p>
        <Progress value={progressPct} />
      </div>

      <Card className="p-6 bg-surface space-y-4">
        <Badge variant="neutral">{currentQuestion.areaLabel}</Badge>
        <h2 className="text-base font-bold text-foreground leading-snug">
          {currentQuestion.question}
        </h2>

        {currentQuestion.code && (
          <pre className="rounded-xl border border-border bg-surface-muted p-4 font-mono text-xs text-foreground overflow-x-auto">
            {currentQuestion.code}
          </pre>
        )}

        <div className="space-y-2.5">
          {currentQuestion.options.map((opt, idx) => {
            const active = selectedIdx === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left rounded-xl border px-4 py-3 text-sm transition cursor-pointer ${
                  active
                    ? "border-brand bg-brand-soft/60 text-foreground font-semibold"
                    : "border-border bg-surface hover:bg-surface-hover text-foreground/90"
                }`}
              >
                <span className="font-mono text-xs text-brand mr-2">
                  {String.fromCharCode(65 + idx)}.
                </span>
                {opt}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <Button
            variant="outline"
            size="sm"
            disabled={step === 0}
            leftIcon={<ArrowLeft className="h-3.5 w-3.5" />}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            Anterior
          </Button>

          {!isLast ? (
            <Button
              variant="brand"
              size="sm"
              disabled={selectedIdx === undefined}
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              onClick={() => setStep((s) => Math.min(DIAGNOSTIC_QUESTIONS.length - 1, s + 1))}
            >
              Próxima
            </Button>
          ) : (
            <Button
              variant="brand"
              size="sm"
              disabled={answeredCount < DIAGNOSTIC_QUESTIONS.length}
              rightIcon={<CheckCircle2 className="h-3.5 w-3.5" />}
              onClick={handleFinish}
            >
              Ver minha recomendação
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
