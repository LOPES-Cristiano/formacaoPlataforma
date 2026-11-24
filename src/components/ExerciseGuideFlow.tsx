"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  LayoutList,
  Layers,
  Lightbulb,
  Play,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Button } from "lopes-ui";
import type { ExerciseData, TrackMeta } from "@/lib/tracks";
import { MarkdownDoc } from "@/components/MarkdownDoc";
import { InteractiveAnnotatedCode } from "@/components/InteractiveAnnotatedCode";
import { ExerciseHelpCard } from "@/components/ExerciseHelpCard";
import { QuizCard } from "@/components/QuizCard";

type GuideStepId = "conceito" | "sintaxe" | "desafio" | "fixacao";
type ViewMode = "guiado" | "completo";

const VIEW_MODE_KEY = "formacao_guide_view_mode_v1";

interface StepMeta {
  id: GuideStepId;
  label: string;
  beat: string;
  beatClass: string;
}

const GUIDE_STEPS: StepMeta[] = [
  {
    id: "conceito",
    label: "Conceito",
    beat: "CONTEXTO",
    beatClass: "border-sky-500/30 bg-sky-500/12 text-sky-700 dark:text-sky-300",
  },
  {
    id: "sintaxe",
    label: "Sintaxe",
    beat: "TÉCNICA",
    beatClass: "border-violet-500/30 bg-violet-500/12 text-violet-700 dark:text-violet-300",
  },
  {
    id: "desafio",
    label: "Desafio",
    beat: "DESAFIO",
    beatClass: "border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
  },
  {
    id: "fixacao",
    label: "Fixação",
    beat: "RESUMO",
    beatClass: "border-brand-border bg-brand-soft text-brand",
  },
];

export interface ExerciseGuideFlowProps {
  track: TrackMeta;
  detail: ExerciseData;
  totalExercises: number;
  exKey: string;
  checkedSteps: Record<number, boolean>;
  stepsDoneCount: number;
  toggleStep: (idx: number) => void;
  openConceptModal: (conceptId?: string | null) => void;
  nextExerciseHref: string | null;
  isInProgressOrDone: boolean;
  onGoToCode?: () => void;
}

export function ExerciseGuideFlow({
  track,
  detail,
  totalExercises,
  exKey,
  checkedSteps,
  stepsDoneCount,
  toggleStep,
  openConceptModal,
  nextExerciseHref,
  isInProgressOrDone,
  onGoToCode,
}: ExerciseGuideFlowProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("guiado");
  const [activeStep, setActiveStep] = useState<GuideStepId>(
    isInProgressOrDone ? "desafio" : "conceito"
  );
  const [maxReachedIdx, setMaxReachedIdx] = useState<number>(
    isInProgressOrDone ? 2 : 0
  );
  const [showHints, setShowHints] = useState(false);

  function selectStep(stepId: GuideStepId) {
    setActiveStep(stepId);
    const idx = GUIDE_STEPS.findIndex((s) => s.id === stepId);
    if (idx >= 0) {
      setMaxReachedIdx((prev) => Math.max(prev, idx));
    }
  }

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(VIEW_MODE_KEY);
      if (saved === "guiado" || saved === "completo") {
        setViewMode(saved);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    setActiveStep(isInProgressOrDone ? "desafio" : "conceito");
    setMaxReachedIdx(isInProgressOrDone ? 2 : 0);
    setShowHints(false);
  }, [exKey, isInProgressOrDone]);

  // Navegação por teclado (Alt+[ / Alt+] ou ←/→ fora de inputs e do editor Monaco)
  useEffect(() => {
    if (viewMode !== "guiado") return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable ||
          target.closest(".monaco-editor"))
      ) {
        return;
      }
      const idx = GUIDE_STEPS.findIndex((s) => s.id === activeStep);
      if (e.key === "ArrowRight" && idx < GUIDE_STEPS.length - 1) {
        e.preventDefault();
        selectStep(GUIDE_STEPS[idx + 1].id);
      } else if (e.key === "ArrowLeft" && idx > 0) {
        e.preventDefault();
        selectStep(GUIDE_STEPS[idx - 1].id);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeStep, viewMode]);

  function handleChangeViewMode(mode: ViewMode) {
    setViewMode(mode);
    try {
      window.localStorage.setItem(VIEW_MODE_KEY, mode);
    } catch {
      // ignore
    }
  }

  const activeIdx = GUIDE_STEPS.findIndex((s) => s.id === activeStep);
  const progressPct = Math.round(((activeIdx + 1) / GUIDE_STEPS.length) * 100);
  const prevStep = activeIdx > 0 ? GUIDE_STEPS[activeIdx - 1] : null;
  const nextStep = activeIdx < GUIDE_STEPS.length - 1 ? GUIDE_STEPS[activeIdx + 1] : null;

  const syntaxCode =
    detail.guide?.syntaxExample?.trim() ||
    detail.starterCode?.trim() ||
    "";

  const hasHints = Boolean(
    (detail.guide && detail.guide.hints.length > 0) ||
      detail.sections.hint ||
      detail.guide?.commonMistake
  );

  const conceitoBlock = (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-foreground">
            {detail.guide?.conceptTitle ?? "Entenda o conceito"}
          </h3>
          <p className="text-xs text-muted-foreground">
            Leitura rápida antes de escrever o código.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openConceptModal(detail.concepts[0]?.id ?? "mini-aula")}
          className="inline-flex shrink-0 items-center gap-1 rounded-md bg-brand-soft/70 px-2 py-1 text-[11px] font-semibold text-brand hover:bg-brand-soft transition cursor-pointer"
        >
          <HelpCircle className="h-3 w-3" aria-hidden="true" />
          <span>Glossário</span>
        </button>
      </div>

      {(detail.guide?.howItWorks || detail.sections.concept) && (
        <div className="text-xs sm:text-[13px] leading-relaxed text-foreground/90">
          <MarkdownDoc content={detail.guide?.howItWorks ?? detail.sections.concept} />
        </div>
      )}

      {detail.practicalContext && (
        <div className="space-y-2.5">
          <div className="rounded-xl border border-violet-500/30 bg-violet-500/10 px-3.5 py-2.5 space-y-1">
            <p className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Ideia-Chave
            </p>
            <div className="text-xs leading-relaxed text-foreground/95">
              <MarkdownDoc content={detail.practicalContext.purpose} />
            </div>
          </div>

          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 space-y-1">
            <p className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              <Lightbulb className="h-3 w-3" aria-hidden="true" />
              Bom Saber · Onde aparece no mercado
            </p>
            <div className="text-xs leading-relaxed text-foreground/90">
              <MarkdownDoc content={detail.practicalContext.realWorld} />
            </div>
          </div>
        </div>
      )}

      {detail.concepts.length > 0 && (
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold text-muted-foreground">
            Termos-chave
          </p>
          <div className="flex flex-wrap gap-1.5">
            {detail.concepts.map((concept) => (
              <button
                key={concept.id}
                type="button"
                onClick={() => openConceptModal(concept.id)}
                title={concept.shortMeaning}
                className="inline-flex items-center gap-1 rounded-md border border-border bg-surface-muted/50 px-2.5 py-1 text-[11px] font-medium text-foreground hover:border-brand-border hover:bg-brand-soft/50 hover:text-brand transition cursor-pointer"
              >
                <Sparkles className="h-3 w-3 text-brand/80" aria-hidden="true" />
                <span>{concept.term}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {detail.guide?.commonMistake && (
        <div className="rounded-lg border border-amber-500/25 bg-amber-500/8 px-3 py-2 flex items-start gap-2">
          <AlertTriangle
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
            aria-hidden="true"
          />
          <div className="text-xs leading-relaxed text-foreground/90">
            <span className="font-semibold text-amber-700 dark:text-amber-400">
              Atenção:{" "}
            </span>
            <MarkdownDoc content={detail.guide.commonMistake} />
          </div>
        </div>
      )}
    </div>
  );

  const sintaxeBlock = (
    <div className="space-y-3.5">
      <div>
        <h3 className="text-sm font-bold text-foreground">Exemplo de sintaxe</h3>
        <p className="text-xs text-muted-foreground">
          Clique nas linhas destacadas para entender o que cada parte faz.
        </p>
      </div>

      {syntaxCode ? (
        <InteractiveAnnotatedCode
          code={syntaxCode}
          language={detail.language ?? track.language}
          title={
            detail.guide?.syntaxExample
              ? "Exemplo prático (outro cenário)"
              : "Código inicial"
          }
        />
      ) : (
        <p className="text-xs text-muted-foreground">
          Confira o código inicial no editor para começar.
        </p>
      )}
    </div>
  );

  const desafioBlock = (
    <div className="space-y-4">
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-foreground">Seu desafio</h3>
          {detail.steps.length > 0 && (
            <span className="text-[11px] font-semibold tabular-nums text-muted-foreground">
              {stepsDoneCount}/{detail.steps.length}
            </span>
          )}
        </div>
        {detail.sections.objective && (
          <div className="text-xs leading-relaxed text-muted-foreground">
            <MarkdownDoc content={detail.sections.objective} />
          </div>
        )}
      </div>

      {/* Checklist minimalista fiel ao mockup */}
      {detail.steps.length > 0 ? (
        <ul className="space-y-2.5" aria-label="Etapas do desafio">
          {detail.steps.map((step, idx) => {
            const checked = Boolean(checkedSteps[idx]);
            return (
              <li key={idx}>
                <button
                  type="button"
                  onClick={() => toggleStep(idx)}
                  className="group flex w-full items-start gap-2.5 text-left cursor-pointer"
                >
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
                      checked
                        ? "border-brand bg-brand text-brand-foreground"
                        : "border-border bg-surface group-hover:border-brand/60"
                    }`}
                  >
                    {checked && <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />}
                  </span>
                  <span
                    className={`text-xs sm:text-[13px] leading-snug transition-colors ${
                      checked
                        ? "text-muted-foreground line-through"
                        : "text-foreground group-hover:text-brand"
                    }`}
                  >
                    {step}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : detail.sections.instructions ? (
        <div className="text-xs leading-relaxed text-foreground/90">
          <MarkdownDoc content={detail.sections.instructions} />
        </div>
      ) : (
        <MarkdownDoc content={detail.readme} />
      )}

      {/* Resultado esperado compacto */}
      {detail.sections.expected && (
        <details className="group rounded-lg border border-border bg-surface-muted/35 overflow-hidden">
          <summary className="flex items-center justify-between gap-2 px-3 py-2 text-xs font-semibold text-foreground cursor-pointer select-none hover:bg-surface-hover/50 transition">
            <span className="inline-flex items-center gap-1.5">
              <Terminal className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              Resultado esperado
            </span>
            <ChevronDown
              className="h-3.5 w-3.5 text-muted-foreground transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="border-t border-border/70 px-3 py-2.5">
            <MarkdownDoc content={detail.sections.expected} />
          </div>
        </details>
      )}

      {/* Botão compacto "Precisa de uma dica?" fiel ao mockup */}
      {hasHints && (
        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={() => setShowHints((prev) => !prev)}
            className="flex w-full items-center justify-between gap-2 rounded-lg bg-brand-soft/80 px-3.5 py-2.5 text-xs font-semibold text-brand hover:bg-brand-soft transition cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true">◇</span>
              <span>{showHints ? "Ocultar dicas" : "Precisa de uma dica?"}</span>
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${showHints ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence initial={false}>
            {showHints && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.18 }}
                className="overflow-hidden"
              >
                <ExerciseHelpCard
                  guide={detail.guide}
                  readmeHint={detail.sections.hint}
                  exerciseKey={exKey}
                  onOpenConceptsModal={() =>
                    openConceptModal(detail.concepts[0]?.id ?? "mini-aula")
                  }
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* CTA Mobile 1-toque para abrir o Editor de Código */}
      {onGoToCode && (
        <div className="pt-1 lg:hidden">
          <Button
            variant="brand"
            size="sm"
            className="w-full"
            rightIcon={<Play className="h-3.5 w-3.5" />}
            onClick={onGoToCode}
          >
            Escrever código no editor
          </Button>
        </div>
      )}
    </div>
  );

  const fixacaoBlock = (
    <div className="space-y-4">
      <QuizCard
        question={detail.quiz.question}
        options={detail.quiz.options}
        correctIndex={detail.quiz.correctIndex}
        trilhaSlug={track.slug}
        exercicioSlug={detail.slug}
        exercicioTitulo={detail.title}
      />

      {nextExerciseHref && (
        <div className="rounded-lg border border-brand-border/70 bg-brand-soft/30 p-3.5 flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <p className="text-xs font-bold text-foreground">
              Pronto para o próximo?
            </p>
            <p className="text-[11px] text-muted-foreground">
              Avance para manter sua sequência de estudos.
            </p>
          </div>
          <Link href={nextExerciseHref}>
            <Button
              variant="brand"
              size="sm"
              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
            >
              Próximo
            </Button>
          </Link>
        </div>
      )}
    </div>
  );

  const currentStepMeta = GUIDE_STEPS[activeIdx] ?? GUIDE_STEPS[0];

  const learningObjectives = [
    {
      label: detail.guide?.conceptTitle
        ? `Compreender ${detail.guide.conceptTitle}`
        : `Entender o conceito de ${detail.topic.title}`,
      done: maxReachedIdx >= 0,
    },
    {
      label: "Analisar a sintaxe e o padrão de código na prática",
      done: maxReachedIdx >= 1,
    },
    {
      label:
        detail.steps.length > 0
          ? `Concluir as ${detail.steps.length} etapas práticas do desafio`
          : "Implementar e validar a solução no editor",
      done:
        detail.steps.length > 0
          ? stepsDoneCount >= detail.steps.length
          : maxReachedIdx >= 2,
    },
    {
      label: "Fixar o conhecimento com o quiz de revisão",
      done: maxReachedIdx >= 3,
    },
  ];
  const objectivesDone = learningObjectives.filter((o) => o.done).length;

  return (
    <div className="rounded-xl border border-border bg-card p-4 sm:p-5 space-y-4">
      {/* Cabeçalho estilo Designed to Scale: contador + beat badge + título + stepper numerado */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground tabular-nums">
              {String(detail.number).padStart(2, "0")} / {String(totalExercises).padStart(2, "0")}
            </span>
            {viewMode === "guiado" && (
              <span
                className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${currentStepMeta.beatClass}`}
              >
                {currentStepMeta.beat}
              </span>
            )}
          </div>

          <div
            role="group"
            aria-label="Modo de visualização do guia"
            className="inline-flex items-center rounded-md border border-border bg-surface-muted/70 p-0.5"
          >
            <button
              type="button"
              onClick={() => handleChangeViewMode("guiado")}
              title="Modo em etapas"
              className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-semibold transition cursor-pointer ${
                viewMode === "guiado"
                  ? "bg-card text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Layers className="h-3 w-3" aria-hidden="true" />
              <span>Etapas</span>
            </button>
            <button
              type="button"
              onClick={() => handleChangeViewMode("completo")}
              title="Ver tudo em uma página"
              className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-semibold transition cursor-pointer ${
                viewMode === "completo"
                  ? "bg-card text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <LayoutList className="h-3 w-3" aria-hidden="true" />
              <span>Tudo</span>
            </button>
          </div>
        </div>

        <h2 className="text-base sm:text-lg font-bold tracking-tight text-foreground leading-snug">
          {detail.title}
        </h2>

        {viewMode === "guiado" && (
          <div className="space-y-2.5">
            <div className="grid grid-cols-4 gap-1.5">
              {GUIDE_STEPS.map((step, idx) => {
                const isActive = activeStep === step.id;
                const isVisited = idx < maxReachedIdx || (idx <= maxReachedIdx && !isActive);
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => selectStep(step.id)}
                    aria-current={isActive ? "step" : undefined}
                    className={`inline-flex items-center justify-center gap-1 rounded-md py-1.5 px-1.5 text-center text-[11px] font-semibold transition cursor-pointer truncate ${
                      isActive
                        ? "bg-brand text-brand-foreground shadow-2xs"
                        : isVisited
                        ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20"
                        : "bg-surface-muted/80 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span className="text-[10px] font-bold opacity-85">
                      {isVisited && !isActive ? "✓" : `${idx + 1}.`}
                    </span>
                    <span className="truncate">{step.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Barra de progresso ultrafina (3px) */}
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-border/80">
              <motion.div
                className="h-full rounded-full bg-brand"
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Corpo da etapa ativa */}
      {viewMode === "guiado" ? (
        <>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${exKey}:${activeStep}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="pt-1"
            >
              {activeStep === "conceito" && conceitoBlock}
              {activeStep === "sintaxe" && sintaxeBlock}
              {activeStep === "desafio" && desafioBlock}
              {activeStep === "fixacao" && fixacaoBlock}
            </motion.div>
          </AnimatePresence>

          {/* Rodapé de navegação entre etapas + dica de teclado */}
          <div className="space-y-3 border-t border-border/70 pt-3">
            <div className="flex items-center justify-between gap-2">
              {prevStep ? (
                <button
                  type="button"
                  onClick={() => selectStep(prevStep.id)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{prevStep.label}</span>
                </button>
              ) : (
                <span />
              )}

              <span className="hidden sm:inline text-[10px] text-muted-foreground">
                <kbd className="font-mono">← →</kbd> etapa
              </span>

              {nextStep ? (
                <button
                  type="button"
                  onClick={() => selectStep(nextStep.id)}
                  className="inline-flex items-center gap-1 rounded-md bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand hover:bg-brand-soft/80 transition cursor-pointer"
                >
                  <span>Próximo: {nextStep.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <span />
              )}
            </div>

            {/* Checklist dinâmico VOCÊ VAI APRENDER */}
            <div className="rounded-xl border border-border/80 bg-surface-muted/35 p-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground">
                  <BookOpen className="h-3 w-3 text-brand" aria-hidden="true" />
                  Você vai aprender
                </p>
                <span className="text-[10px] font-bold tabular-nums text-muted-foreground">
                  {objectivesDone}/{learningObjectives.length}
                </span>
              </div>
              <ul className="space-y-1.5">
                {learningObjectives.map((obj, i) => (
                  <li
                    key={i}
                    className={`flex items-start gap-2 text-[11px] leading-snug transition-colors ${
                      obj.done ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    <CheckCircle2
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                        obj.done
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-border"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{obj.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </>
      ) : (
        <div className="space-y-6 divide-y divide-border/70 pt-1">
          <div>{conceitoBlock}</div>
          <div className="pt-5">{sintaxeBlock}</div>
          <div className="pt-5">{desafioBlock}</div>
          <div className="pt-5">{fixacaoBlock}</div>
        </div>
      )}
    </div>
  );
}
