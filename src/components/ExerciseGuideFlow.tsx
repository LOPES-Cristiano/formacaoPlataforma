"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  HelpCircle,
  LayoutList,
  Layers,
  Lightbulb,
  Play,
  Sparkles,
  Terminal,
} from "lucide-react";
import type { ExerciseData, TrackMeta } from "@/lib/tracks";
import { MarkdownDoc } from "@/components/MarkdownDoc";
import { InteractiveAnnotatedCode } from "@/components/InteractiveAnnotatedCode";
import { ExerciseHelpCard } from "@/components/ExerciseHelpCard";
import { QuizCard } from "@/components/QuizCard";
import s from "@/components/iso/IsoHome.module.css";

type GuideStepId = "conceito" | "sintaxe" | "desafio" | "fixacao";
type ViewMode = "guiado" | "completo";

const VIEW_MODE_KEY = "formacao_guide_view_mode_v1";

interface StepMeta {
  id: GuideStepId;
  label: string;
  beat: string;
}

const GUIDE_STEPS: StepMeta[] = [
  {
    id: "conceito",
    label: "Conceito",
    beat: "CONTEXTO",
  },
  {
    id: "sintaxe",
    label: "Sintaxe",
    beat: "TÉCNICA",
  },
  {
    id: "desafio",
    label: "Desafio",
    beat: "DESAFIO",
  },
  {
    id: "fixacao",
    label: "Fixação",
    beat: "RESUMO",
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
    const idx = GUIDE_STEPS.findIndex((st) => st.id === stepId);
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

  // Navegação por teclado (←/→ fora de inputs e do editor Monaco)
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
      const idx = GUIDE_STEPS.findIndex((st) => st.id === activeStep);
      if (e.key === "ArrowRight" && idx < GUIDE_STEPS.length - 1) {
        e.preventDefault();
        selectStep(GUIDE_STEPS[idx + 1]!.id);
      } else if (e.key === "ArrowLeft" && idx > 0) {
        e.preventDefault();
        selectStep(GUIDE_STEPS[idx - 1]!.id);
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

  const activeIdx = GUIDE_STEPS.findIndex((st) => st.id === activeStep);
  const prevStep = activeIdx > 0 ? GUIDE_STEPS[activeIdx - 1]! : null;
  const nextStep = activeIdx < GUIDE_STEPS.length - 1 ? GUIDE_STEPS[activeIdx + 1]! : null;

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
      <div className="flex items-start justify-between gap-2.5">
        <div className="min-w-0 space-y-0.5">
          <h3 className="text-sm font-extrabold tracking-tight">
            {detail.guide?.conceptTitle ?? "Entenda o conceito"}
          </h3>
          <p className={`${s.muted} text-xs`}>
            Leitura rápida antes de escrever o código.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openConceptModal(detail.concepts[0]?.id ?? "mini-aula")}
          className={`${s.btn} !px-2.5 !py-1 !text-[11px] shrink-0 cursor-pointer`}
        >
          <HelpCircle className="h-3.5 w-3.5" style={{ color: "var(--iso-brand-left)" }} aria-hidden="true" />
          <span>Glossário</span>
        </button>
      </div>

      {(detail.guide?.howItWorks || detail.sections.concept) && (
        <div className="text-xs sm:text-[13px] leading-relaxed">
          <MarkdownDoc content={detail.guide?.howItWorks ?? detail.sections.concept} />
        </div>
      )}

      {detail.practicalContext && (
        <div className="space-y-2.5">
          <div className={`${s.note} px-3.5 py-2.5 space-y-1`}>
            <p
              className={`${s.mono} inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em]`}
              style={{ color: "var(--iso-brand-left)" }}
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>Ideia-Chave</span>
            </p>
            <div className="text-xs leading-relaxed">
              <MarkdownDoc content={detail.practicalContext.purpose} />
            </div>
          </div>

          <div
            className="rounded-[0_10px_10px_0] border-l-[3px] px-3.5 py-2.5 space-y-1"
            style={{
              borderColor: "var(--iso-ok-left)",
              background: "color-mix(in oklab, var(--iso-ok-left) 8%, var(--iso-paper))",
            }}
          >
            <p
              className={`${s.mono} inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em]`}
              style={{ color: "var(--iso-ok-left)" }}
            >
              <Lightbulb className="h-3 w-3" aria-hidden="true" />
              <span>Bom saber · Onde aparece no mercado</span>
            </p>
            <div className="text-xs leading-relaxed">
              <MarkdownDoc content={detail.practicalContext.realWorld} />
            </div>
          </div>
        </div>
      )}

      {detail.concepts.length > 0 && (
        <div className="space-y-1.5">
          <p className={`${s.mono} ${s.muted} text-[10px] font-bold uppercase tracking-[0.1em]`}>
            Termos-chave
          </p>
          <div className="flex flex-wrap gap-1.5">
            {detail.concepts.map((concept) => (
              <button
                key={concept.id}
                type="button"
                onClick={() => openConceptModal(concept.id)}
                title={concept.shortMeaning}
                className={`${s.opt} inline-flex items-center gap-1.5 !py-1 !px-2.5 !text-[11px] cursor-pointer`}
              >
                <Sparkles
                  className="h-3 w-3 shrink-0"
                  style={{ color: "var(--iso-brand-left)" }}
                  aria-hidden="true"
                />
                <span>{concept.term}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {detail.guide?.commonMistake && (
        <div
          className="rounded-[0_10px_10px_0] border-l-[3px] px-3.5 py-2.5 flex items-start gap-2"
          style={{
            borderColor: "var(--iso-warn-left)",
            background: "color-mix(in oklab, var(--iso-warn-left) 9%, var(--iso-paper))",
          }}
        >
          <AlertTriangle
            className="mt-0.5 h-3.5 w-3.5 shrink-0"
            style={{ color: "var(--iso-warn-left)" }}
            aria-hidden="true"
          />
          <div className="min-w-0 text-xs leading-relaxed">
            <span
              className={`${s.mono} block text-[10px] font-bold uppercase tracking-[0.1em] mb-0.5`}
              style={{ color: "var(--iso-warn-left)" }}
            >
              Pegadinha comum
            </span>
            <MarkdownDoc content={detail.guide.commonMistake} />
          </div>
        </div>
      )}
    </div>
  );

  const sintaxeBlock = (
    <div className="space-y-3.5">
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-0.5">
          <h3 className="text-sm font-extrabold tracking-tight">Exemplo de sintaxe</h3>
          <p className={`${s.muted} text-xs`}>
            Clique nas linhas destacadas para entender o que cada parte faz.
          </p>
        </div>
        <span className={s.pill}>Sintaxe</span>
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
        <pre className={`${s.mono} ${s.code}`}>
          Confira o código inicial no editor ao lado para começar.
        </pre>
      )}
    </div>
  );

  const desafioBlock = (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-extrabold tracking-tight">Seu desafio</h3>
          {detail.steps.length > 0 && (
            <span className={`${s.pill} tabular-nums`}>
              {stepsDoneCount}/{detail.steps.length} etapas
            </span>
          )}
        </div>
        {detail.sections.objective && (
          <div className={`${s.note} px-3.5 py-2.5 text-xs leading-relaxed`}>
            <MarkdownDoc content={detail.sections.objective} />
          </div>
        )}
      </div>

      {/* Checklist interativo estruturado */}
      {detail.steps.length > 0 ? (
        <ul className="space-y-2" aria-label="Etapas do desafio">
          {detail.steps.map((step, idx) => {
            const checked = Boolean(checkedSteps[idx]);
            return (
              <li key={idx}>
                <button
                  type="button"
                  onClick={() => toggleStep(idx)}
                  aria-pressed={checked}
                  className={`${s.item} group flex w-full items-start gap-2.5 !py-2.5 !px-3 text-left transition cursor-pointer ${
                    checked ? "opacity-75" : ""
                  }`}
                >
                  <span
                    className={`${s.navDot} mt-0.5 ${checked ? s.navDotDone : ""}`}
                    aria-hidden="true"
                  >
                    {checked ? <Check className="h-2.5 w-2.5 stroke-[3]" /> : null}
                  </span>
                  <span className="min-w-0 flex-1 text-xs sm:text-[13px] leading-snug">
                    <span
                      className={`${s.mono} mr-1.5 text-[11px] font-bold`}
                      style={{ color: checked ? "var(--iso-ok-left)" : "var(--iso-brand-left)" }}
                    >
                      {String(idx + 1).padStart(2, "0")}.
                    </span>
                    <span className={checked ? `${s.muted} line-through` : ""}>{step}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : detail.sections.instructions ? (
        <div className="text-xs leading-relaxed">
          <MarkdownDoc content={detail.sections.instructions} />
        </div>
      ) : (
        <MarkdownDoc content={detail.readme} />
      )}

      {/* Resultado esperado compacto */}
      {detail.sections.expected && (
        <details className={`${s.item} group !p-0 overflow-hidden`}>
          <summary className="flex items-center justify-between gap-2 px-3 py-2.5 text-xs font-semibold cursor-pointer select-none">
            <span className="inline-flex items-center gap-1.5">
              <Terminal
                className="h-3.5 w-3.5"
                style={{ color: "var(--iso-brand-left)" }}
                aria-hidden="true"
              />
              <span>Resultado esperado</span>
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 ${s.muted} transition-transform group-open:rotate-180`}
              aria-hidden="true"
            />
          </summary>
          <div className={`border-t ${s.line} px-3 py-2.5`}>
            <MarkdownDoc content={detail.sections.expected} />
          </div>
        </details>
      )}

      {/* Dicas sob demanda */}
      {hasHints && (
        <div className="space-y-2.5 pt-0.5">
          <button
            type="button"
            onClick={() => setShowHints((prev) => !prev)}
            className={`${s.btn} w-full !justify-between !py-2 !px-3.5 !text-xs cursor-pointer`}
          >
            <span className="inline-flex items-center gap-2">
              <Lightbulb
                className="h-3.5 w-3.5"
                style={{ color: "var(--iso-brand-left)" }}
                aria-hidden="true"
              />
              <span>{showHints ? "Ocultar dicas" : "Precisa de uma dica?"}</span>
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 ${s.muted} transition-transform ${showHints ? "rotate-180" : ""}`}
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
          <button
            type="button"
            onClick={onGoToCode}
            className={`${s.btnBrand} w-full !py-2 !text-xs cursor-pointer`}
          >
            <span>Escrever código no editor</span>
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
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
        <div className={`${s.item} flex flex-wrap items-center justify-between gap-2.5`}>
          <div>
            <p className="text-xs font-bold">Pronto para o próximo?</p>
            <p className={`${s.muted} text-[11px]`}>
              Avance para manter sua sequência de estudos.
            </p>
          </div>
          <Link
            href={nextExerciseHref}
            className={`${s.btnBrand} !px-3.5 !py-1.5 !text-xs`}
          >
            <span>Próximo</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );

  const currentStepMeta = GUIDE_STEPS[activeIdx] ?? GUIDE_STEPS[0]!;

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
    <div className={`${s.card} p-4 sm:p-5 space-y-4`}>
      {/* Cabeçalho isométrico estruturado: contador mono + pill + alternador + régua de etapas */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className={`${s.mono} ${s.muted} text-[11px] font-bold tracking-[0.12em] tabular-nums`}>
              EXERCÍCIO {String(detail.number).padStart(2, "0")} / {String(totalExercises).padStart(2, "0")}
            </span>
            {viewMode === "guiado" && (
              <span className={s.pillBrand}>{currentStepMeta.beat}</span>
            )}
          </div>

          <div
            role="group"
            aria-label="Modo de visualização do guia"
            className={`inline-flex items-center rounded-lg border ${s.line} p-0.5`}
            style={{ background: "var(--iso-stage)" }}
          >
            <button
              type="button"
              onClick={() => handleChangeViewMode("guiado")}
              title="Modo em etapas"
              aria-pressed={viewMode === "guiado"}
              className={`${s.mono} inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-bold uppercase tracking-[0.06em] transition cursor-pointer ${
                viewMode === "guiado" ? "shadow-2xs" : s.muted
              }`}
              style={
                viewMode === "guiado"
                  ? { background: "var(--iso-paper)", color: "var(--iso-text)" }
                  : undefined
              }
            >
              <Layers className="h-3 w-3" aria-hidden="true" />
              <span>Etapas</span>
            </button>
            <button
              type="button"
              onClick={() => handleChangeViewMode("completo")}
              title="Ver tudo em uma página"
              aria-pressed={viewMode === "completo"}
              className={`${s.mono} inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-bold uppercase tracking-[0.06em] transition cursor-pointer ${
                viewMode === "completo" ? "shadow-2xs" : s.muted
              }`}
              style={
                viewMode === "completo"
                  ? { background: "var(--iso-paper)", color: "var(--iso-text)" }
                  : undefined
              }
            >
              <LayoutList className="h-3 w-3" aria-hidden="true" />
              <span>Tudo</span>
            </button>
          </div>
        </div>

        <h2 className="text-base sm:text-lg font-extrabold tracking-tight leading-snug">
          {detail.title}
        </h2>

        {viewMode === "guiado" && (
          <ol
            className={`grid grid-cols-4 gap-2 border-t border-b ${s.line} py-2.5`}
            aria-label="Etapas do guia"
          >
            {GUIDE_STEPS.map((step, idx) => {
              const isActive = activeStep === step.id;
              const isVisited = idx < maxReachedIdx || (idx <= maxReachedIdx && !isActive);
              return (
                <li key={step.id}>
                  <button
                    type="button"
                    onClick={() => selectStep(step.id)}
                    aria-current={isActive ? "step" : undefined}
                    className="w-full text-left cursor-pointer"
                  >
                    <div className={s.step}>
                      <div
                        className={s.stepFill}
                        style={{
                          transform: idx <= activeIdx ? "scaleX(1)" : "scaleX(0)",
                          background:
                            isVisited && !isActive
                              ? "var(--iso-ok-left)"
                              : "var(--iso-brand-left)",
                          transition: "transform 0.32s cubic-bezier(0.23, 1, 0.32, 1)",
                        }}
                      />
                    </div>
                    <span
                      className={`${s.mono} mt-1.5 block truncate text-[10px] font-bold uppercase tracking-[0.08em] ${
                        isActive ? "" : s.muted
                      }`}
                    >
                      {isVisited && !isActive ? "✓" : String(idx + 1).padStart(2, "0")}{" "}
                      {step.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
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
              className="pt-0.5"
            >
              {activeStep === "conceito" && conceitoBlock}
              {activeStep === "sintaxe" && sintaxeBlock}
              {activeStep === "desafio" && desafioBlock}
              {activeStep === "fixacao" && fixacaoBlock}
            </motion.div>
          </AnimatePresence>

          {/* Rodapé de navegação entre etapas + dica de teclado */}
          <div className={`space-y-3 border-t ${s.line} pt-3`}>
            <div className="flex items-center justify-between gap-2">
              {prevStep ? (
                <button
                  type="button"
                  onClick={() => selectStep(prevStep.id)}
                  className={`${s.btn} !px-2.5 !py-1 !text-xs cursor-pointer`}
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{prevStep.label}</span>
                </button>
              ) : (
                <span />
              )}

              <span className={`${s.muted} hidden sm:inline-flex items-center gap-1 text-[11px]`}>
                <kbd className={s.kbd}>←</kbd>
                <kbd className={s.kbd}>→</kbd>
                <span>etapa</span>
              </span>

              {nextStep ? (
                <button
                  type="button"
                  onClick={() => selectStep(nextStep.id)}
                  className={`${s.btnBrand} !px-3 !py-1 !text-xs cursor-pointer`}
                >
                  <span>Próximo: {nextStep.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <span />
              )}
            </div>

            {/* Checklist dinâmico VOCÊ VAI APRENDER */}
            <div className={`${s.item} space-y-2`}>
              <div className="flex items-center justify-between gap-2">
                <p className={`${s.mono} ${s.muted} inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em]`}>
                  <BookOpen
                    className="h-3 w-3"
                    style={{ color: "var(--iso-brand-left)" }}
                    aria-hidden="true"
                  />
                  <span>Você vai aprender</span>
                </p>
                <span className={`${s.mono} ${s.muted} text-[10px] font-bold tabular-nums`}>
                  {objectivesDone}/{learningObjectives.length}
                </span>
              </div>
              <ul className="space-y-1.5">
                {learningObjectives.map((obj, i) => (
                  <li
                    key={i}
                    className={`flex items-start gap-2 text-[11.5px] leading-snug transition-colors ${
                      obj.done ? "" : s.muted
                    }`}
                  >
                    <span
                      className={`${s.navDot} mt-0.5 !h-3.5 !w-3.5 ${obj.done ? s.navDotDone : ""}`}
                      aria-hidden="true"
                    >
                      {obj.done ? <Check className="h-2 w-2 stroke-[3]" /> : null}
                    </span>
                    <span>{obj.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </>
      ) : (
        <div className={`space-y-6 divide-y ${s.line} pt-1`}>
          <div>{conceitoBlock}</div>
          <div className="pt-5">{sintaxeBlock}</div>
          <div className="pt-5">{desafioBlock}</div>
          <div className="pt-5">{fixacaoBlock}</div>
        </div>
      )}
    </div>
  );
}
