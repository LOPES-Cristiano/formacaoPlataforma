"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Cpu,
  Globe,
  HardDrive,
  Lightbulb,
  Play,
  PowerOff,
  RotateCcw,
  Send,
  Sparkles,
  Workflow,
  XCircle,
} from "lucide-react";
import { Badge, Button, Card, Progress } from "lopes-ui";
import type { IntroLessonConfig } from "@/lib/intro-lessons";
import { usePlatform } from "@/context/PlatformContext";

interface IntroInteractiveStageProps {
  lesson: IntroLessonConfig;
  nextExerciseHref?: string | null;
  nextExerciseTitle?: string | null;
}

const ACCENT_CLASSES: Record<"sky" | "emerald" | "violet" | "amber", string> = {
  sky: "border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  emerald: "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  violet: "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300",
  amber: "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300",
};

export function IntroInteractiveStage({
  lesson,
  nextExerciseHref,
  nextExerciseTitle,
}: IntroInteractiveStageProps) {
  const { getExerciseProgress, saveExerciseProgress } = usePlatform();
  const existing = getExerciseProgress("introducao", lesson.slug);
  const alreadyCompleted = existing?.situacao === "concluido";

  const [completedNow, setCompletedNow] = useState(false);

  // Estado: Classify
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [classifyChecked, setClassifyChecked] = useState(false);

  // Estado: Memory Sim
  const [memStepIdx, setMemStepIdx] = useState(0);
  const [powerLost, setPowerLost] = useState(false);
  const [powerAnswer, setPowerAnswer] = useState<number | null>(null);

  // Estado: HTTP Sim
  const [activeEndpointId, setActiveEndpointId] = useState<string>("");
  const [firedEndpoints, setFiredEndpoints] = useState<Record<string, boolean>>({});
  const [httpAnswers, setHttpAnswers] = useState<Record<string, number>>({});

  // Estado: Algorithm Builder
  const [orderedIds, setOrderedIds] = useState<string[]>([]);
  const [orderVerified, setOrderVerified] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [deskAnswers, setDeskAnswers] = useState<Record<string, boolean | null>>({});

  // Reset estado ao trocar de exercício
  useEffect(() => {
    setCompletedNow(false);
    setSelections({});
    setClassifyChecked(false);
    setMemStepIdx(0);
    setPowerLost(false);
    setPowerAnswer(null);
    setActiveEndpointId(lesson.httpSim?.endpoints[0]?.id ?? "");
    setFiredEndpoints({});
    setHttpAnswers({});
    setOrderedIds(lesson.algorithmBuilder?.blocks.map((b) => b.id) ?? []);
    setOrderVerified(false);
    setOrderError(null);
    setDeskAnswers({});
  }, [lesson]);

  async function markLessonCompleted() {
    if (completedNow || alreadyCompleted) return;
    setCompletedNow(true);
    await saveExerciseProgress({
      trilhaSlug: "introducao",
      exercicioSlug: lesson.slug,
      exercicioTitulo: lesson.title,
      quizAprovado: true,
      concluir: true,
    });
  }

  const isDone = alreadyCompleted || completedNow;

  // --- Handlers: Classify ---
  function handleCheckClassify() {
    if (!lesson.classify) return;
    setClassifyChecked(true);
    const allCorrect = lesson.classify.items.every(
      (item) => selections[item.id] === item.correctCategoryId
    );
    if (allCorrect) {
      void markLessonCompleted();
    }
  }

  // --- Handlers: Memory Sim ---
  function handleSelectPowerAnswer(idx: number) {
    if (!lesson.memorySim) return;
    setPowerAnswer(idx);
    if (idx === lesson.memorySim.powerLossCorrectIndex) {
      void markLessonCompleted();
    }
  }

  // --- Handlers: HTTP Sim ---
  function handleFireEndpoint(id: string) {
    setActiveEndpointId(id);
    setFiredEndpoints((prev) => ({ ...prev, [id]: true }));
  }

  function handleAnswerHttp(endpointId: string, optionIdx: number) {
    if (!lesson.httpSim) return;
    const next = { ...httpAnswers, [endpointId]: optionIdx };
    setHttpAnswers(next);
    const allAnsweredCorrectly = lesson.httpSim.endpoints.every(
      (ep) => firedEndpoints[ep.id] && next[ep.id] === ep.correctOptionIndex
    );
    if (allAnsweredCorrectly) {
      void markLessonCompleted();
    }
  }

  // --- Handlers: Algorithm Builder ---
  function moveBlock(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= orderedIds.length) return;
    const copy = [...orderedIds];
    const tmp = copy[index];
    copy[index] = copy[target];
    copy[target] = tmp;
    setOrderedIds(copy);
    setOrderError(null);
  }

  function handleVerifyOrder() {
    if (!lesson.algorithmBuilder) return;
    const ok = lesson.algorithmBuilder.correctOrder.every(
      (id, idx) => orderedIds[idx] === id
    );
    if (!ok) {
      setOrderError(
        "A ordem ainda não está correta. Dica: pense no fluxo natural (Início → Entrada → Processamento/Decisão → Saída → Fim)."
      );
      return;
    }
    setOrderError(null);
    setOrderVerified(true);
    // Se não houver testes de mesa interativos de desconto (ex06), conclui aqui
    if (lesson.slug !== "ex12") {
      void markLessonCompleted();
    }
  }

  function handleAnswerDeskTest(testId: string, appliesDiscount: boolean) {
    if (!lesson.algorithmBuilder) return;
    const next = { ...deskAnswers, [testId]: appliesDiscount };
    setDeskAnswers(next);
    const allCorrect = lesson.algorithmBuilder.deskTests.every(
      (t) => next[t.id] === t.expectedDiscountApplied
    );
    if (orderVerified && allCorrect) {
      void markLessonCompleted();
    }
  }

  return (
    <div className="space-y-5">
      {/* Cabeçalho pedagógico com analogia e modelo mental */}
      <Card className="p-5 border-brand-border/60 bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Badge variant="primary">{lesson.moduleTitle}</Badge>
            <Badge variant="neutral">Sem código • Interativo</Badge>
          </div>
          {isDone && (
            <Badge variant="success" className="gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Atividade concluída (+25 XP)
            </Badge>
          )}
        </div>

        <h2 className="text-xl font-bold text-foreground mb-3">{lesson.title}</h2>

        <div className="rounded-xl border border-amber-500/30 bg-amber-500/8 p-4 mb-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-amber-700 dark:text-amber-300 mb-1">
            <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{lesson.analogyTitle}</span>
          </div>
          <p className="text-sm text-foreground/90 leading-relaxed">{lesson.analogyText}</p>
        </div>

        <div className="grid gap-2 sm:grid-cols-3">
          {lesson.keyTakeaways.map((item, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-border bg-surface-muted/60 p-3 text-xs text-foreground/90 leading-relaxed"
            >
              <span className="font-bold text-brand mr-1.5">0{idx + 1}.</span>
              {item}
            </div>
          ))}
        </div>
      </Card>

      {/* Palco da Atividade Interativa */}
      <Card className="p-5 bg-surface">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="h-4 w-4 text-brand" aria-hidden="true" />
          <h3 className="text-base font-bold text-foreground">{lesson.activityTitle}</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-5">{lesson.activityPrompt}</p>

        {/* 1. ATIVIDADE: CLASSIFICAÇÃO */}
        {lesson.activityKind === "classify" && lesson.classify && (
          <div className="space-y-4">
            <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
              {lesson.classify.categories.map((cat) => (
                <div
                  key={cat.id}
                  className={`rounded-xl border p-3 ${ACCENT_CLASSES[cat.accent]}`}
                >
                  <div className="text-sm font-bold">{cat.label}</div>
                  <div className="text-xs opacity-85 mt-0.5">{cat.subtitle}</div>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              {lesson.classify.items.map((item, idx) => {
                const selected = selections[item.id];
                const isCorrect = selected === item.correctCategoryId;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-border bg-surface-muted/40 p-4 space-y-3"
                  >
                    <p className="text-sm font-medium text-foreground">
                      <span className="text-brand font-bold mr-1.5">{idx + 1}.</span>
                      {item.text}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {lesson.classify!.categories.map((cat) => {
                        const active = selected === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => {
                              setSelections((prev) => ({ ...prev, [item.id]: cat.id }));
                              setClassifyChecked(false);
                            }}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                              active
                                ? "border-brand bg-brand text-brand-foreground shadow-xs"
                                : "border-border bg-surface text-foreground hover:bg-surface-hover"
                            }`}
                          >
                            {cat.label}
                          </button>
                        );
                      })}
                    </div>
                    {classifyChecked && (
                      <div
                        className={`flex items-start gap-2 rounded-lg p-2.5 text-xs ${
                          isCorrect
                            ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                            : "bg-rose-500/12 text-rose-700 dark:text-rose-300"
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                        ) : (
                          <XCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                        )}
                        <span>
                          {isCorrect
                            ? `Correto! ${item.explanation}`
                            : "Quase lá! Releia a analogia acima e tente outra categoria."}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <Button
                variant="brand"
                onClick={handleCheckClassify}
                disabled={
                  Object.keys(selections).length < lesson.classify.items.length
                }
              >
                Verificar respostas
              </Button>
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                onClick={() => {
                  setSelections({});
                  setClassifyChecked(false);
                }}
              >
                Limpar
              </Button>
            </div>
          </div>
        )}

        {/* 2. ATIVIDADE: SIMULADOR DE MEMÓRIA RAM VS DISCO */}
        {lesson.activityKind === "memory-sim" && lesson.memorySim && (() => {
          const steps = lesson.memorySim.steps;
          const currentStep = steps[memStepIdx] ?? steps[0];
          const isLastStep = memStepIdx >= steps.length - 1;
          return (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-semibold text-muted-foreground">
                  Passo {memStepIdx + 1} de {steps.length}
                </div>
                <Progress
                  value={Math.round(((memStepIdx + 1) / steps.length) * 100)}
                  className="w-40"
                />
              </div>

              <div className="rounded-xl border border-brand-border/60 bg-brand-soft/30 p-4">
                <div className="text-sm font-bold text-foreground">
                  {powerLost ? "⚡ Queda de energia simulada!" : currentStep.instruction}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {powerLost
                    ? "O computador desligou repentinamente e ligou de novo. Compare o que sobrou na RAM e no SSD!"
                    : currentStep.description}
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {/* RAM */}
                <div className="rounded-xl border border-amber-500/40 bg-amber-500/6 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-amber-700 dark:text-amber-300">
                      <Cpu className="h-4 w-4" aria-hidden="true" />
                      <span>Memória RAM (Temporária)</span>
                    </div>
                    <Badge variant="warning">Volátil</Badge>
                  </div>
                  {powerLost ? (
                    <div className="rounded-lg border border-dashed border-amber-500/40 p-4 text-center text-xs text-muted-foreground">
                      Memória RAM zerada após a falta de energia.
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {currentStep.ram.map((slot) => (
                        <motion.div
                          key={slot.name}
                          initial={{ opacity: 0.6, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs font-mono ${
                            slot.changed
                              ? "border-amber-500 bg-amber-500/15 font-semibold"
                              : "border-border bg-surface"
                          }`}
                        >
                          <span>{slot.name}</span>
                          <span className="text-foreground/80">{slot.value}</span>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>

                {/* DISCO / SSD */}
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/6 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-300">
                      <HardDrive className="h-4 w-4" aria-hidden="true" />
                      <span>Armazenamento / SSD (Persistente)</span>
                    </div>
                    <Badge variant="success">Persistente</Badge>
                  </div>
                  <div className="space-y-2">
                    {currentStep.disk.map((file) => (
                      <motion.div
                        key={file.name}
                        initial={{ opacity: 0.6, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs font-mono ${
                          !powerLost && file.changed
                            ? "border-emerald-500 bg-emerald-500/15 font-semibold"
                            : "border-border bg-surface"
                        }`}
                      >
                        <span>{file.name}</span>
                        <span className="text-foreground/80">{file.value}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {!powerLost && (
                <p className="text-xs text-muted-foreground italic">{currentStep.highlightNote}</p>
              )}

              <div className="flex flex-wrap items-center gap-2">
                {!powerLost && !isLastStep && (
                  <Button
                    variant="brand"
                    leftIcon={<Play className="h-3.5 w-3.5" />}
                    onClick={() => setMemStepIdx((i) => Math.min(steps.length - 1, i + 1))}
                  >
                    Executar próxima instrução
                  </Button>
                )}
                {!powerLost && isLastStep && (
                  <Button
                    variant="destructive"
                    leftIcon={<PowerOff className="h-3.5 w-3.5" />}
                    onClick={() => setPowerLost(true)}
                  >
                    Simular queda de energia
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                  onClick={() => {
                    setMemStepIdx(0);
                    setPowerLost(false);
                    setPowerAnswer(null);
                  }}
                >
                  Reiniciar simulação
                </Button>
              </div>

              {powerLost && (
                <div className="rounded-xl border border-border bg-surface-muted/50 p-4 space-y-3 mt-4">
                  <p className="text-sm font-semibold text-foreground">
                    {lesson.memorySim.powerLossQuestion}
                  </p>
                  <div className="space-y-2">
                    {lesson.memorySim.powerLossOptions.map((opt, idx) => {
                      const picked = powerAnswer === idx;
                      const correct = idx === lesson.memorySim!.powerLossCorrectIndex;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSelectPowerAnswer(idx)}
                          className={`w-full text-left rounded-lg border px-3.5 py-2.5 text-xs font-medium transition cursor-pointer ${
                            picked
                              ? correct
                                ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                : "border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300"
                              : "border-border bg-surface hover:bg-surface-hover text-foreground"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {powerAnswer !== null && (
                    <p className="text-xs text-muted-foreground">
                      {powerAnswer === lesson.memorySim.powerLossCorrectIndex
                        ? lesson.memorySim.powerLossExplanation
                        : "Observe os dois painéis acima: a RAM foi zerada, mas o SSD manteve os arquivos salvos!"}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })()}

        {/* 3. ATIVIDADE: SIMULADOR HTTP (200, 404, 403, 500) */}
        {lesson.activityKind === "http-sim" && lesson.httpSim && (() => {
          const endpoints = lesson.httpSim.endpoints;
          const activeEp =
            endpoints.find((e) => e.id === activeEndpointId) ?? endpoints[0];
          const fired = Boolean(firedEndpoints[activeEp.id]);
          const solvedCount = endpoints.filter(
            (e) => firedEndpoints[e.id] && httpAnswers[e.id] === e.correctOptionIndex
          ).length;

          return (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  Rotas testadas e explicadas:{" "}
                  <strong className="text-foreground">
                    {solvedCount}/{endpoints.length}
                  </strong>
                </span>
                <Progress
                  value={Math.round((solvedCount / endpoints.length) * 100)}
                  className="w-36"
                />
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {endpoints.map((ep) => {
                  const epSolved =
                    firedEndpoints[ep.id] && httpAnswers[ep.id] === ep.correctOptionIndex;
                  const isActive = ep.id === activeEp.id;
                  return (
                    <button
                      key={ep.id}
                      type="button"
                      onClick={() => handleFireEndpoint(ep.id)}
                      className={`flex items-center justify-between gap-2 rounded-xl border p-3 text-left transition cursor-pointer ${
                        isActive
                          ? "border-brand bg-brand-soft/40"
                          : "border-border bg-surface hover:bg-surface-hover"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <Badge variant="info">GET</Badge>
                          <code className="text-xs font-mono truncate text-foreground">
                            {ep.path}
                          </code>
                        </div>
                        <div className="text-[11px] text-muted-foreground mt-1">
                          {ep.label}
                        </div>
                      </div>
                      {epSolved ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                      ) : (
                        <Send className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl border border-border bg-surface-muted/40 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-foreground">
                    <Globe className="h-4 w-4 text-brand shrink-0" />
                    <span>
                      GET {lesson.httpSim.baseUrl}
                      {activeEp.path}
                    </span>
                  </div>
                  {!fired ? (
                    <Button
                      size="sm"
                      variant="brand"
                      leftIcon={<Send className="h-3.5 w-3.5" />}
                      onClick={() => handleFireEndpoint(activeEp.id)}
                    >
                      Enviar requisição
                    </Button>
                  ) : (
                    <Badge
                      variant={
                        activeEp.status < 300
                          ? "success"
                          : activeEp.status < 500
                          ? "warning"
                          : "danger"
                      }
                    >
                      HTTP {activeEp.status} {activeEp.statusText}
                    </Badge>
                  )}
                </div>

                {fired && (
                  <>
                    <div className="rounded-lg border border-border bg-background p-3 font-mono text-xs overflow-x-auto">
                      <div className="text-[11px] text-muted-foreground mb-2">
                        {Object.entries(activeEp.headers).map(([k, v]) => (
                          <div key={k}>
                            <span className="text-brand">{k}:</span> {v}
                          </div>
                        ))}
                      </div>
                      <pre className="text-foreground leading-relaxed">{activeEp.bodyJson}</pre>
                    </div>

                    <div className="space-y-2 pt-2">
                      <p className="text-xs font-semibold text-foreground">{activeEp.question}</p>
                      {activeEp.options.map((opt, idx) => {
                        const selected = httpAnswers[activeEp.id] === idx;
                        const correct = idx === activeEp.correctOptionIndex;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleAnswerHttp(activeEp.id, idx)}
                            className={`w-full text-left rounded-lg border px-3 py-2 text-xs transition cursor-pointer ${
                              selected
                                ? correct
                                  ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-semibold"
                                  : "border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300"
                                : "border-border bg-surface hover:bg-surface-hover text-foreground"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                      {httpAnswers[activeEp.id] === activeEp.correctOptionIndex && (
                        <p className="text-xs text-emerald-700 dark:text-emerald-300">
                          {activeEp.explanation}
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })()}

        {/* 4. ATIVIDADE: CONSTRUTOR DE ALGORITMO + TESTE DE MESA */}
        {lesson.activityKind === "algorithm-builder" && lesson.algorithmBuilder && (
          <div className="space-y-5">
            <div className="space-y-2">
              {orderedIds.map((id, idx) => {
                const block = lesson.algorithmBuilder!.blocks.find((b) => b.id === id);
                if (!block) return null;
                return (
                  <div
                    key={id}
                    className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 transition ${
                      orderVerified
                        ? "border-emerald-500/50 bg-emerald-500/8"
                        : "border-border bg-surface-muted/40"
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-bold text-brand">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-foreground">{block.label}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{block.detail}</div>
                      </div>
                    </div>
                    {!orderVerified && (
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          aria-label="Mover para cima"
                          disabled={idx === 0}
                          onClick={() => moveBlock(idx, -1)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:bg-surface-hover disabled:opacity-35 cursor-pointer"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label="Mover para baixo"
                          disabled={idx === orderedIds.length - 1}
                          onClick={() => moveBlock(idx, 1)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:bg-surface-hover disabled:opacity-35 cursor-pointer"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {orderError && (
              <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300">
                {orderError}
              </div>
            )}

            {!orderVerified ? (
              <Button
                variant="brand"
                leftIcon={<Workflow className="h-4 w-4" />}
                onClick={handleVerifyOrder}
              >
                Validar ordem do algoritmo
              </Button>
            ) : (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Fluxo ordenado corretamente!</span>
              </div>
            )}

            {/* Teste de Mesa (para ex12 - Desconto de 10%) */}
            {orderVerified && lesson.slug === "ex12" && (
              <div className="space-y-3 pt-2 border-t border-border">
                <h4 className="text-sm font-bold text-foreground">
                  Teste de mesa — valide os 3 casos de borda (abaixo, limite e acima)
                </h4>
                <div className="grid gap-3 md:grid-cols-3">
                  {lesson.algorithmBuilder.deskTests.map((t) => {
                    const ans = deskAnswers[t.id];
                    const isRight = ans === t.expectedDiscountApplied;
                    return (
                      <div
                        key={t.id}
                        className="rounded-xl border border-border bg-surface-muted/40 p-3.5 space-y-2.5"
                      >
                        <div className="text-xs font-bold text-foreground">{t.label}</div>
                        <div className="text-xs text-muted-foreground">
                          Recebe 10% de desconto?
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleAnswerDeskTest(t.id, true)}
                            className={`flex-1 rounded-lg border py-1.5 text-xs font-semibold cursor-pointer ${
                              ans === true
                                ? "border-brand bg-brand text-brand-foreground"
                                : "border-border bg-surface hover:bg-surface-hover"
                            }`}
                          >
                            Sim (R$ {t.inputValue * 0.9})
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAnswerDeskTest(t.id, false)}
                            className={`flex-1 rounded-lg border py-1.5 text-xs font-semibold cursor-pointer ${
                              ans === false
                                ? "border-brand bg-brand text-brand-foreground"
                                : "border-border bg-surface hover:bg-surface-hover"
                            }`}
                          >
                            Não (R$ {t.inputValue})
                          </button>
                        </div>
                        {ans !== undefined && ans !== null && (
                          <p
                            className={`text-[11px] leading-relaxed ${
                              isRight
                                ? "text-emerald-700 dark:text-emerald-300"
                                : "text-rose-700 dark:text-rose-300"
                            }`}
                          >
                            {isRight
                              ? t.explanation
                              : "Atenção à regra: 'a partir de R$ 100' significa valor >= 100."}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Banner de conclusão e próximo passo */}
      {isDone && (
        <Card className="p-4 border-emerald-500/40 bg-emerald-500/8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div>
              <div className="text-sm font-bold text-foreground">
                Excelente! Atividade concluída.
              </div>
              <div className="text-xs text-muted-foreground">
                Seu progresso foi salvo. Continue para consolidar o próximo modelo mental.
              </div>
            </div>
          </div>
          {nextExerciseHref && (
            <Link href={nextExerciseHref}>
              <Button variant="brand" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                {nextExerciseTitle ? `Próximo: ${nextExerciseTitle}` : "Próxima aula"}
              </Button>
            </Link>
          )}
        </Card>
      )}
    </div>
  );
}
