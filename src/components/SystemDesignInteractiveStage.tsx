"use client";

import { useCallback, useEffect, useId, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Box,
  Check,
  CheckCircle2,
  Code2,
  HelpCircle,
  Lightbulb,
  Network,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import type {
  PedagogicalBeat,
  SdDiagramNode,
  SdPacketKind,
  SystemDesignLesson,
} from "@/lib/system-design-lessons";
import { usePlatform } from "@/context/PlatformContext";
import { BenchFigure } from "@/components/iso/BenchFigure";
import { useStillness } from "@/components/iso/kit/live";
import { createSystemDesignLessonScene } from "@/components/iso/system-design-live-scene";
import s from "@/components/iso/IsoHome.module.css";

interface SystemDesignInteractiveStageProps {
  lesson: SystemDesignLesson;
  nextExerciseHref?: string | null;
  nextExerciseTitle?: string | null;
  onSwitchToCode?: () => void;
}

interface SdLessonQuiz {
  question: string;
  options: readonly string[];
  correctIndex: number;
  explanation: string;
}

const STEP_MS = 7800;

const BEAT_ACCENT: Record<
  PedagogicalBeat,
  { color: string; bg: string; border: string }
> = {
  CONTEXTO: {
    color: "#0284c7",
    bg: "color-mix(in oklab, #0ea5e9 12%, var(--iso-paper))",
    border: "color-mix(in oklab, #0ea5e9 34%, transparent)",
  },
  PROBLEMA: {
    color: "#e5534b",
    bg: "color-mix(in oklab, #e5534b 12%, var(--iso-paper))",
    border: "color-mix(in oklab, #e5534b 34%, transparent)",
  },
  SOLUÇÃO: {
    color: "var(--iso-ok-left)",
    bg: "color-mix(in oklab, var(--iso-ok-left) 13%, var(--iso-paper))",
    border: "color-mix(in oklab, var(--iso-ok-left) 35%, transparent)",
  },
  TÉCNICA: {
    color: "#7c3aed",
    bg: "color-mix(in oklab, #8b5cf6 12%, var(--iso-paper))",
    border: "color-mix(in oklab, #8b5cf6 34%, transparent)",
  },
  CASO: {
    color: "var(--iso-warn-left)",
    bg: "color-mix(in oklab, var(--iso-warn-left) 13%, var(--iso-paper))",
    border: "color-mix(in oklab, var(--iso-warn-left) 35%, transparent)",
  },
  RESUMO: {
    color: "var(--iso-brand-left)",
    bg: "color-mix(in oklab, var(--brand) 10%, var(--iso-paper))",
    border: "color-mix(in oklab, var(--brand) 34%, transparent)",
  },
};

const PACKET_META: Record<SdPacketKind, { color: string; label: string }> = {
  request: { color: "#0ea5e9", label: "Requisição" },
  response: { color: "#10b981", label: "Resposta / HIT" },
  miss: { color: "#f59e0b", label: "Cache MISS" },
  error: { color: "#f43f5e", label: "Erro / Falha" },
  async: { color: "#8b5cf6", label: "Evento Assíncrono" },
  sync: { color: "#64748b", label: "Leitura / Escrita DB" },
};

const NODE_COLORS: Record<
  SdDiagramNode["kind"],
  { fill: string; stroke: string; badge: string }
> = {
  users: { fill: "rgba(14,165,233,0.12)", stroke: "#0ea5e9", badge: "CLI" },
  lb: { fill: "rgba(245,158,11,0.14)", stroke: "#d97706", badge: "LB" },
  server: { fill: "rgba(59,130,246,0.14)", stroke: "#2563eb", badge: "API" },
  cache: { fill: "rgba(16,185,129,0.14)", stroke: "#059669", badge: "RAM" },
  cdn: { fill: "rgba(20,184,166,0.14)", stroke: "#0d9488", badge: "CDN" },
  db: { fill: "rgba(139,92,246,0.14)", stroke: "#7c3aed", badge: "DB" },
  queue: { fill: "rgba(249,115,22,0.14)", stroke: "#ea580c", badge: "MQ" },
  worker: { fill: "rgba(99,102,241,0.14)", stroke: "#4f46e5", badge: "WRK" },
  limiter: { fill: "rgba(236,72,153,0.14)", stroke: "#db2777", badge: "RL" },
  breaker: { fill: "rgba(245,158,11,0.16)", stroke: "#b45309", badge: "CB" },
  ring: { fill: "rgba(168,85,247,0.14)", stroke: "#9333ea", badge: "RING" },
  analytics: { fill: "rgba(34,197,94,0.14)", stroke: "#16a34a", badge: "BI" },
};

/* ── Quiz Final de Validação Arquitetural (+25 XP) ─────────────────────────── */

const SD_LESSON_QUIZZES: Record<string, SdLessonQuiz> = {
  ex01: {
    question:
      "Para eliminar o ponto único de falha (SPOF) na camada de API e escalar horizontalmente atrás de um Load Balancer, qual requisito os servidores precisam cumprir?",
    options: [
      "Guardar a sessão do usuário apenas em memória RAM local de cada instância",
      "Serem stateless, mantendo estado compartilhado fora da memória local do nó",
      "Usar exclusivamente uma única máquina com 128 vCPUs sem balanceador",
    ],
    correctIndex: 1,
    explanation:
      "Servidores stateless permitem que qualquer instância atenda qualquer requisição e que nós defeituosos saiam da rotação sem derrubar sessões.",
  },
  ex02: {
    question:
      "Como um endpoint GET /health deve ser implementado para que o Load Balancer isole instâncias travadas com segurança?",
    options: [
      "Executar relatórios pesados com JOINs em todas as tabelas a cada 5 segundos",
      "Responder rápido verificando se o processo está vivo, sem sobrecarregar o banco",
      "Desativar o monitoramento automático e remover máquinas apenas manualmente",
    ],
    correctIndex: 1,
    explanation:
      "Um health check leve detecta travamentos em segundos sem transformar a própria checagem em um ataque de negação de serviço ao banco.",
  },
  ex03: {
    question:
      "Por que nunca devemos dimensionar a quantidade de servidores de produção apenas pela média diária de requisições por segundo?",
    options: [
      "Porque o tráfego concentra picos (2x a 5x a média) no horário nobre e exige folga operacional",
      "Porque a média diária é sempre maior do que o tráfego de pico noturno",
      "Porque servidores ociosos de madrugada corrompem o banco de dados",
    ],
    correctIndex: 0,
    explanation:
      "Dimensionar pela média derruba o sistema todos os dias no horário de pico; planejamos pelo pico (~3x) somado a ~30% de margem para deploys e falhas.",
  },
  ex04: {
    question:
      "No padrão Cache-Aside com Redis, qual é a prática mais segura quando um registro é atualizado no banco de dados?",
    options: [
      "Remover o TTL para sempre e nunca invalidar a chave antiga no Redis",
      "Invalidar/deletar a chave no Redis após gravar no banco, mantendo TTL com jitter",
      "Desligar o banco relacional e usar apenas o cache volátil como única fonte",
    ],
    correctIndex: 1,
    explanation:
      "Deletar a chave evita condições de corrida entre escritas concorrentes, e o TTL com jitter previne que milhares de chaves expirem no mesmo milissegundo (Thundering Herd).",
  },
  ex05: {
    question:
      "Qual combinação permite cachear bundles JS/CSS por 1 ano na CDN sem risco de entregar código desatualizado após um deploy?",
    options: [
      "Usar sempre o mesmo nome app.js com Cache-Control: immutable",
      "Versionar o nome do arquivo com hash de conteúdo (app.8f3a1c.js) + max-age longo e immutable",
      "Configurar Cache-Control: public, max-age=31536000 para dados bancários privados",
    ],
    correctIndex: 1,
    explanation:
      "Com hash no nome do arquivo, cada mudança gera uma nova URL limpa na CDN, mantendo cache perpétuo para assets antigos sem purges manuais.",
  },
  ex06: {
    question:
      "Após editar o próprio perfil no DB Primary, o usuário recarrega a tela e vê o nome antigo vindo de uma Read Replica. Como resolver?",
    options: [
      "Ler do Primary para o próprio autor logo após a escrita (Read-Your-Own-Writes)",
      "Apagar todas as Read Replicas e bloquear leituras por 10 minutos",
      "Enviar comandos INSERT e UPDATE diretamente para as Read Replicas",
    ],
    correctIndex: 0,
    explanation:
      "Roteando leituras do próprio autor para o Primary (Read-Your-Own-Writes), evitamos a estranheza do replication lag mantendo as réplicas livres para o tráfego geral.",
  },
  ex07: {
    question:
      "Qual é a grande vantagem do Consistent Hashing sobre `hash(key) % N` ao adicionar um novo nó ao cluster?",
    options: [
      "Move em média apenas ~1/N das chaves no anel em vez de remanejar quase todas",
      "Elimina completamente o uso de funções de hash no roteador",
      "Duplica todos os dados em todos os nós sem particionar o armazenamento",
    ],
    correctIndex: 0,
    explanation:
      "No anel circular, um novo nó assume apenas a fatia vizinha (~1/N das chaves), evitando tempestades globais de cache miss em auto-scaling.",
  },
  ex08: {
    question:
      "O que evita que uma mensagem corrompida ('poison pill') trave infinitamente os workers de uma fila assíncrona?",
    options: [
      "Retentar a mensagem em loop infinito sem pausa na frente da fila principal",
      "Limitar tentativas (maxRetries) e isolar a mensagem falha em uma Dead-Letter Queue (DLQ)",
      "Descartar silenciosamente toda a fila principal quando ocorrer qualquer exceção",
    ],
    correctIndex: 1,
    explanation:
      "A Dead-Letter Queue isola mensagens venenosas após N falhas para inspeção e alerta, mantendo o fluxo saudável para os demais pedidos.",
  },
  ex09: {
    question:
      "Por que o algoritmo Token Bucket é amplamente escolhido para Rate Limiting na borda de APIs públicas?",
    options: [
      "Porque bloqueia 100% das requisições legítimas nos primeiros 10 segundos",
      "Porque permite pequenas rajadas legítimas até a capacidade do balde mantendo a taxa média controlada",
      "Porque retorna HTTP 500 Internal Server Error sem informar o cliente",
    ],
    correctIndex: 1,
    explanation:
      "O balde acumula até N tokens para absorver rajadas naturais de uso real e devolve HTTP 429 (com Retry-After) imediatamente quando um bot esgota a cota.",
  },
  ex10: {
    question:
      "Quando um serviço externo de pagamento começa a demorar 30s para responder, como o Circuit Breaker protege sua API?",
    options: [
      "Aumenta o timeout para 10 minutos, segurando todas as threads abertas",
      "Abre o circuito (OPEN) após falhas repetidas e responde fallback rápido (fail-fast) em milissegundos",
      "Dispara 1.000 retries simultâneos sem espera a cada erro recebido",
    ],
    correctIndex: 1,
    explanation:
      "Ao abrir o circuito (fail-fast), suas threads ficam livres e o restante da aplicação permanece 100% online enquanto a dependência se recupera.",
  },
  ex11: {
    question:
      "Em um encurtador de URL com 100 leituras para cada escrita, como contabilizar cliques sem travar o redirecionamento 302?",
    options: [
      "Executar UPDATE síncrono na mesma linha SQL antes de devolver cada redirect",
      "Servir o redirect pelo Redis Cache e publicar o evento de clique em um Stream assíncrono",
      "Bloquear novos acessos ao link enquanto o banco analítico soma os cliques",
    ],
    correctIndex: 1,
    explanation:
      "O redirecionamento sai do cache em ~5 ms sem lock de linha, enquanto workers agregam os eventos do stream em lote no banco analítico.",
  },
  ex12: {
    question:
      "Como redes sociais evitam milhões de escritas no Redis quando uma conta celebridade publica um novo post?",
    options: [
      "Usam Fan-out Híbrido: Fan-out on Write para contas comuns e Fan-out on Read (merge na leitura) para celebridades",
      "Bloqueiam postagens de contas com mais de 100 mil seguidores em horários de pico",
      "Recalculam o banco inteiro com JOIN global a cada abertura de aplicativo",
    ],
    correctIndex: 0,
    explanation:
      "O modelo híbrido pré-computa feeds para 99% das contas e mescla sob demanda apenas os posts das poucas celebridades seguidas.",
  },
};

function getQuizForLesson(lesson: SystemDesignLesson): SdLessonQuiz {
  const mapped = SD_LESSON_QUIZZES[lesson.exSlug];
  if (mapped) return mapped;
  const rule =
    lesson.steps[lesson.steps.length - 1]?.summaryTable?.ruleOfThumb ??
    lesson.steps[lesson.steps.length - 1]?.keyIdea ??
    lesson.learningGoals[lesson.learningGoals.length - 1]?.text ??
    lesson.hook;
  return {
    question: `Qual princípio resume a decisão arquitetural central de "${lesson.title}"?`,
    options: [
      rule,
      "Concentrar todo o processamento síncrono em uma única instância sem timeout ou observabilidade",
      "Ignorar métricas de latência p95 e escalar apenas depois que o banco corromper dados",
    ],
    correctIndex: 0,
    explanation: rule,
  };
}

function RichInlineText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
          return (
            <code
              key={i}
              className={`${s.mono} rounded px-1.5 py-0.5 text-[0.9em]`}
              style={{
                background: "var(--iso-stage)",
                border: "1px solid var(--iso-line)",
                color: "var(--iso-text)",
              }}
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
          return (
            <strong key={i} className="font-semibold" style={{ color: "var(--iso-text)" }}>
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

export function SystemDesignInteractiveStage({
  lesson,
  nextExerciseHref,
  nextExerciseTitle,
  onSwitchToCode,
}: SystemDesignInteractiveStageProps) {
  const { getExerciseProgress, saveExerciseProgress } = usePlatform();
  const reduced = useStillness();

  const existingProgress = getExerciseProgress("system-design", lesson.exSlug);
  const alreadyCompleted = existingProgress?.situacao === "concluido";

  const [stageMode, setStageMode] = useState<"3d" | "2d">("3d");
  const [stepIdx, setStepIdx] = useState(0);
  const [maxReachedStep, setMaxReachedStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [cycle, setCycle] = useState(0);
  const [replayNonce, setReplayNonce] = useState(0);

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [completedNow, setCompletedNow] = useState(false);

  const tableCaptionId = useId();
  const gridPatternId = useId();

  useEffect(() => {
    if (reduced) setPlaying(false);
  }, [reduced]);

  useEffect(() => {
    setStepIdx(0);
    setMaxReachedStep(0);
    setPlaying(!reduced);
    setCycle((c) => c + 1);
    setReplayNonce(0);
    setSelectedOption(null);
    setQuizSubmitted(false);
    setCompletedNow(false);
  }, [lesson.exSlug, reduced]);

  const isoScene = useMemo(() => createSystemDesignLessonScene(lesson), [lesson]);
  const quiz = useMemo(() => getQuizForLesson(lesson), [lesson]);
  const isDone = alreadyCompleted || completedNow;

  const goToStep = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(lesson.steps.length - 1, idx));
      setStepIdx(clamped);
      setMaxReachedStep((prev) => Math.max(prev, clamped));
      setCycle((c) => c + 1);
    },
    [lesson.steps.length],
  );

  const handleReplay = useCallback(() => {
    setStepIdx(0);
    setPlaying(true);
    setCycle((c) => c + 1);
    setReplayNonce((n) => n + 1);
  }, []);

  const handleTogglePlay = useCallback(() => {
    setPlaying((prev) => {
      if (!prev && stepIdx >= lesson.steps.length - 1) {
        setStepIdx(0);
      }
      return !prev;
    });
    setCycle((c) => c + 1);
  }, [lesson.steps.length, stepIdx]);

  /* Autoplay sincronizado com a barra de passo (`s.stepPlaying`) */
  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= lesson.steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      goToStep(stepIdx + 1);
    }, STEP_MS);
    return () => window.clearTimeout(timer);
  }, [playing, stepIdx, cycle, lesson.steps.length, goToStep]);

  /* Atalhos de teclado (← → passo, R repetir, Space play/pause) */
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable ||
          target.closest(".monaco-editor"))
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goToStep(stepIdx + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToStep(stepIdx - 1);
      } else if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        handleReplay();
      } else if (e.key === " ") {
        if (target?.tagName === "BUTTON") return;
        e.preventDefault();
        handleTogglePlay();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goToStep, handleReplay, handleTogglePlay, stepIdx]);

  async function handleSelectQuizOption(idx: number) {
    setSelectedOption(idx);
    setQuizSubmitted(true);
    if (idx === quiz.correctIndex && !isDone) {
      setCompletedNow(true);
      await saveExerciseProgress({
        trilhaSlug: "system-design",
        exercicioSlug: lesson.exSlug,
        exercicioTitulo: lesson.title,
        quizAprovado: true,
        concluir: true,
      });
    }
  }

  const step = lesson.steps[stepIdx] ?? lesson.steps[0]!;
  const prevStep = stepIdx > 0 ? lesson.steps[stepIdx - 1] : null;
  const nextStep =
    stepIdx < lesson.steps.length - 1 ? lesson.steps[stepIdx + 1] : null;

  const nodeById = useMemo(
    () => new Map(step.nodes.map((n) => [n.id, n])),
    [step.nodes],
  );

  const activePacketKinds = useMemo(() => {
    const kinds = new Set<SdPacketKind>();
    for (const edge of step.edges) {
      if (edge.packet) kinds.add(edge.packet);
    }
    return Array.from(kinds);
  }, [step.edges]);

  const beatAccent = BEAT_ACCENT[step.beat];
  const quizCorrect = quizSubmitted && selectedOption === quiz.correctIndex;
  const showQuizCard =
    stepIdx === lesson.steps.length - 1 ||
    maxReachedStep >= lesson.steps.length - 1 ||
    isDone;

  return (
    <div
      className={`${s.root} gap-4`}
      style={{ background: "transparent", minHeight: 0 }}
    >
      {/* ── Cabeçalho do Estúdio de System Design ─────────────────────────── */}
      <header className={`${s.card} p-4 sm:p-5 space-y-2.5`}>
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className={s.pillBrand}>{lesson.chapter}</span>
            <span className={s.pill}>~{lesson.estimatedMinutes} min</span>
            <span className={s.pill}>{lesson.difficulty}</span>
            <span className={s.pill}>{lesson.steps.length} passos</span>
            {isDone && (
              <span
                className={s.pill}
                style={{
                  color: "var(--iso-ok-left)",
                  borderColor: "color-mix(in oklab, var(--iso-ok-left) 40%, transparent)",
                  background: "color-mix(in oklab, var(--iso-ok-left) 12%, var(--iso-paper))",
                }}
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Concluído · +25 XP
              </span>
            )}
          </div>

          {onSwitchToCode && (
            <button
              type="button"
              onClick={onSwitchToCode}
              className={`${s.btn} cursor-pointer !py-1.5 !px-3 !text-xs`}
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Laboratório</span>
            </button>
          )}
        </div>

        <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">
          {lesson.title}
        </h2>
        <p className={`${s.muted} text-xs sm:text-sm leading-relaxed`}>
          {lesson.hook}
        </p>
      </header>

      {/* ── Grade Principal: Palco Isométrico + Inspetor Pedagógico ───────── */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        {/* Coluna Esquerda/Central: Métricas + Palco (`s.stage`) + Tabela + Quiz */}
        <div className="xl:col-span-7 flex flex-col gap-3.5 min-w-0">
          {/* Métricas em Tempo Real */}
          <dl
            className="grid gap-2"
            style={{
              gridTemplateColumns: `repeat(${Math.min(step.kpis.length, 5)}, minmax(0, 1fr))`,
            }}
          >
            {step.kpis.map((kpi) => {
              const valueColor =
                kpi.tone === "good"
                  ? "var(--iso-ok-left)"
                  : kpi.tone === "warn"
                    ? "var(--iso-warn-left)"
                    : kpi.tone === "bad"
                      ? "#e5534b"
                      : undefined;
              return (
                <div key={kpi.label} className={`${s.card} px-3 py-2.5 min-w-0`}>
                  <dt
                    className={`${s.mono} ${s.muted} text-[10px] font-bold uppercase tracking-[0.1em] truncate`}
                  >
                    {kpi.label}
                  </dt>
                  <dd
                    className={`${s.mono} mt-0.5 text-sm sm:text-base font-extrabold tabular-nums truncate`}
                    style={valueColor ? { color: valueColor } : undefined}
                  >
                    {kpi.value}
                  </dd>
                </div>
              );
            })}
          </dl>

          {/* Palco Unificado (`s.stage`) com alternador Bancada 3D | Topologia 2D */}
          <div className={`${s.stage} flex min-w-0 flex-col overflow-hidden`}>
            {/* Barra do Palco */}
            <div
              className={`flex flex-wrap items-center justify-between gap-2 border-b ${s.line} px-3.5 py-2.5`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <div
                  role="group"
                  aria-label="Modo de visualização da arquitetura"
                  className="inline-flex items-center gap-1"
                >
                  <button
                    type="button"
                    aria-pressed={stageMode === "3d"}
                    onClick={() => setStageMode("3d")}
                    className={`${s.opt} ${stageMode === "3d" ? s.optOn : ""} inline-flex items-center gap-1.5 !py-1 !px-2.5 !text-[11.5px] cursor-pointer`}
                  >
                    <Box className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Bancada 3D</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={stageMode === "2d"}
                    onClick={() => setStageMode("2d")}
                    className={`${s.opt} ${stageMode === "2d" ? s.optOn : ""} inline-flex items-center gap-1.5 !py-1 !px-2.5 !text-[11.5px] cursor-pointer`}
                  >
                    <Network className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Topologia 2D</span>
                  </button>
                </div>

                {stageMode === "2d" && activePacketKinds.length > 0 && (
                  <div className="hidden sm:flex flex-wrap items-center gap-2.5 pl-1">
                    {activePacketKinds.map((kind) => (
                      <span
                        key={kind}
                        className={`${s.mono} ${s.muted} inline-flex items-center gap-1.5 text-[10.5px]`}
                      >
                        <span
                          className="h-2 w-2 rounded-full shrink-0"
                          style={{ backgroundColor: PACKET_META[kind].color }}
                          aria-hidden="true"
                        />
                        {PACKET_META[kind].label}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleReplay}
                  className={`${s.btn} !py-1 !px-2.5 !text-xs cursor-pointer`}
                  title="Repetir animação (R)"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Repetir</span>
                </button>
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-pressed={!playing}
                  className={`${s.btn} !py-1 !px-2.5 !text-xs cursor-pointer`}
                  title={playing ? "Pausar reprodução (Space)" : "Tocar passos (Space)"}
                >
                  {playing ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">
                    {playing ? "Pausar" : "Tocar"}
                  </span>
                </button>
              </div>
            </div>

            {/* Área Visual: Bancada 3D Isométrica (padrão) ou Diagrama 2D */}
            {stageMode === "3d" ? (
              <div className="relative flex flex-col items-center justify-center px-2 py-3 sm:py-4">
                <BenchFigure
                  key={`${lesson.exSlug}-${replayNonce}`}
                  scene={isoScene}
                  step={stepIdx}
                  tilt
                  label={`Bancada 3D de System Design — Passo ${stepIdx + 1}: ${step.title}`}
                />

                {step.calcCard && (
                  <div
                    className={`${s.card} mt-2 w-full max-w-md px-3.5 py-2.5 sm:mt-1`}
                  >
                    <p
                      className={`${s.mono} text-[10px] font-extrabold uppercase tracking-[0.12em]`}
                      style={{ color: "var(--iso-brand-left)" }}
                    >
                      {step.calcCard.title}
                    </p>
                    <div className="mt-1 space-y-0.5">
                      {step.calcCard.lines.map((line, i) => (
                        <p key={i} className={`${s.mono} text-xs font-semibold`}>
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative">
                <svg
                  key={`${lesson.exSlug}-${stepIdx}-${replayNonce}`}
                  viewBox="0 0 800 360"
                  role="img"
                  aria-label={`Diagrama arquitetural: ${step.title}`}
                  className={`w-full h-auto block select-none ${
                    !playing ? "sd-stage-paused" : ""
                  }`}
                >
                  <defs>
                    <pattern
                      id={gridPatternId}
                      width="32"
                      height="32"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 16 0 L 32 16 L 16 32 L 0 16 Z"
                        fill="none"
                        stroke="currentColor"
                        strokeOpacity="0.06"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>

                  <rect
                    x="0"
                    y="0"
                    width="800"
                    height="360"
                    fill={`url(#${gridPatternId})`}
                    className="text-foreground"
                  />

                  {step.edges.map((edge, idx) => {
                    const from = nodeById.get(edge.from);
                    const to = nodeById.get(edge.to);
                    if (!from || !to) return null;

                    const packetColor = edge.packet
                      ? PACKET_META[edge.packet].color
                      : "#94a3b8";
                    const pathD = `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
                    const midX = (from.x + to.x) / 2;
                    const midY = (from.y + to.y) / 2 - 8;

                    return (
                      <g key={`${edge.from}-${edge.to}-${idx}`}>
                        <path
                          d={pathD}
                          fill="none"
                          stroke={packetColor}
                          strokeOpacity="0.38"
                          strokeWidth="2.25"
                          strokeDasharray={edge.dashed ? "6 5" : undefined}
                        />
                        {edge.packet && (
                          <path
                            d={pathD}
                            fill="none"
                            stroke={packetColor}
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeDasharray="10 54"
                            className="sd-packet-flow"
                            style={{
                              animationDelay: `${(idx % 4) * 0.28}s`,
                            }}
                          />
                        )}
                        {edge.label && (
                          <g transform={`translate(${midX}, ${midY})`}>
                            <rect
                              x="-30"
                              y="-10"
                              width="60"
                              height="18"
                              rx="5"
                              className="fill-card stroke-border"
                              strokeWidth="1"
                            />
                            <text
                              textAnchor="middle"
                              y="3"
                              className="fill-muted-foreground text-[9px] font-bold"
                            >
                              {edge.label}
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}

                  {step.nodes.map((node) => {
                    const palette = NODE_COLORS[node.kind];
                    const statusStroke =
                      node.status === "error"
                        ? "#f43f5e"
                        : node.status === "warn"
                          ? "#f59e0b"
                          : node.status === "muted"
                            ? "#94a3b8"
                            : palette.stroke;
                    const opacity = node.status === "muted" ? 0.5 : 1;

                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.x}, ${node.y})`}
                        opacity={opacity}
                      >
                        {node.highlight && (
                          <rect
                            x="-66"
                            y="-34"
                            width="132"
                            height="68"
                            rx="16"
                            fill="none"
                            stroke={statusStroke}
                            strokeOpacity="0.35"
                            strokeWidth="3"
                          />
                        )}

                        {typeof node.cpuPct === "number" && (
                          <g transform="translate(-44, -44)">
                            <rect
                              x="0"
                              y="0"
                              width="88"
                              height="8"
                              rx="4"
                              className="fill-surface-muted stroke-border"
                              strokeWidth="0.75"
                            />
                            <rect
                              x="0"
                              y="0"
                              width={Math.max(
                                4,
                                Math.min(88, (node.cpuPct / 100) * 88),
                              )}
                              height="8"
                              rx="4"
                              fill={
                                node.cpuPct >= 90
                                  ? "#f43f5e"
                                  : node.cpuPct >= 75
                                    ? "#f59e0b"
                                    : "#10b981"
                              }
                            />
                            <text
                              x="44"
                              y="-3"
                              textAnchor="middle"
                              className="fill-muted-foreground text-[9px] font-bold"
                            >
                              CPU {node.cpuPct}%
                            </text>
                          </g>
                        )}

                        <rect
                          x="-60"
                          y="-28"
                          width="120"
                          height="56"
                          rx="12"
                          className="fill-card"
                          stroke={statusStroke}
                          strokeWidth={node.highlight ? "2.25" : "1.5"}
                        />
                        <rect
                          x="-60"
                          y="-28"
                          width="120"
                          height="56"
                          rx="12"
                          fill={palette.fill}
                        />

                        <rect
                          x="-52"
                          y="-21"
                          width="32"
                          height="14"
                          rx="4"
                          fill={statusStroke}
                        />
                        <text
                          x="-36"
                          y="-11"
                          textAnchor="middle"
                          fill="#ffffff"
                          className="text-[8px] font-extrabold tracking-wider"
                        >
                          {palette.badge}
                        </text>

                        <text
                          x="0"
                          y="6"
                          textAnchor="middle"
                          className="fill-foreground text-[11px] font-bold"
                        >
                          {node.label}
                        </text>

                        {node.sublabel && (
                          <text
                            x="0"
                            y="20"
                            textAnchor="middle"
                            className="fill-muted-foreground text-[9.5px] font-medium"
                          >
                            {node.sublabel}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {step.calcCard && (
                    <g transform="translate(22, 242)">
                      <rect
                        x="0"
                        y="0"
                        width="275"
                        height={34 + step.calcCard.lines.length * 18}
                        rx="10"
                        className="fill-card stroke-brand-border"
                        strokeWidth="1.5"
                      />
                      <text
                        x="12"
                        y="19"
                        className="fill-brand text-[10px] font-extrabold uppercase tracking-wider"
                      >
                        {step.calcCard.title}
                      </text>
                      {step.calcCard.lines.map((line, i) => (
                        <text
                          key={i}
                          x="12"
                          y={38 + i * 18}
                          className="fill-foreground text-[11px] font-mono font-semibold"
                        >
                          {line}
                        </text>
                      ))}
                    </g>
                  )}
                </svg>
              </div>
            )}

            {/* Régua Inferior de Passos com Barra de Reprodução (`s.step` + `s.stepFill`) */}
            <nav
              aria-label="Passos desta lição"
              className={`border-t ${s.line} px-3.5 py-3`}
            >
              <ol
                className="grid gap-2"
                style={{
                  gridTemplateColumns: `repeat(${lesson.steps.length}, minmax(0, 1fr))`,
                }}
              >
                {lesson.steps.map((st, idx) => {
                  const isActive = idx === stepIdx;
                  const isVisited = idx <= maxReachedStep && !isActive;
                  const canAutoAdvance =
                    isActive && playing && idx < lesson.steps.length - 1;
                  return (
                    <li key={st.shortLabel} className="min-w-0">
                      <button
                        type="button"
                        onClick={() => goToStep(idx)}
                        aria-current={isActive ? "step" : undefined}
                        className="group w-full text-left cursor-pointer"
                      >
                        <div className={s.step}>
                          <div
                            key={isActive ? `${cycle}-${playing}` : "idle"}
                            className={`${s.stepFill} ${canAutoAdvance ? s.stepPlaying : ""}`}
                            style={{
                              transform:
                                idx < stepIdx || (isActive && !canAutoAdvance)
                                  ? "scaleX(1)"
                                  : idx > stepIdx
                                    ? "scaleX(0)"
                                    : undefined,
                              ["--step-ms" as string]: `${STEP_MS}ms`,
                            }}
                          />
                        </div>
                        <span
                          className={`${s.mono} mt-1.5 flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.08em] ${
                            isActive ? "" : s.muted
                          }`}
                        >
                          {isVisited ? (
                            <Check
                              className="h-3 w-3 shrink-0"
                              style={{ color: "var(--iso-ok-left)" }}
                              aria-hidden="true"
                            />
                          ) : (
                            <span>{String(idx + 1).padStart(2, "0")}</span>
                          )}
                          <span className="truncate">{st.shortLabel}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </div>

          {/* Tabela Comparativa Responsiva (no passo RESUMO) */}
          {step.summaryTable && (
            <div className={`${s.card} p-4 sm:p-5 space-y-3`}>
              <h3 id={tableCaptionId} className="text-sm font-bold">
                {step.summaryTable.caption}
              </h3>

              <div
                tabIndex={0}
                role="region"
                aria-labelledby={tableCaptionId}
                className={`sd-table-wrapper rounded-xl border ${s.line} overflow-x-auto`}
              >
                <table className="w-full text-left text-xs">
                  <thead
                    className={`${s.mono} ${s.muted} text-[10.5px] uppercase tracking-wider`}
                    style={{ background: "var(--iso-stage)" }}
                  >
                    <tr>
                      {step.summaryTable.headers.map((header) => (
                        <th key={header} scope="col" className="px-3 py-2.5 font-bold">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {step.summaryTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className={`border-t ${s.line}`}>
                        {row.map((cell, cIdx) =>
                          cIdx === 0 ? (
                            <th
                              key={cIdx}
                              scope="row"
                              className="px-3 py-2.5 font-semibold align-top"
                            >
                              {cell}
                            </th>
                          ) : (
                            <td
                              key={cIdx}
                              data-label={step.summaryTable?.headers[cIdx] ?? ""}
                              className={`px-3 py-2.5 ${s.muted} align-top`}
                            >
                              {cell}
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className={`${s.note} px-3.5 py-2.5 text-xs font-medium leading-relaxed`}>
                {step.summaryTable.ruleOfThumb}
              </div>
            </div>
          )}

          {/* Quiz Final de Fixação (+25 XP) */}
          {showQuizCard && (
            <section
              aria-label="Quiz final da lição"
              className={`${s.card} p-4 sm:p-5 space-y-3.5`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={s.pillBrand}>
                  <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Validação Arquitetural · +25 XP
                </span>
                {isDone && (
                  <span
                    className={`${s.mono} inline-flex items-center gap-1 text-xs font-bold`}
                    style={{ color: "var(--iso-ok-left)" }}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    XP creditado
                  </span>
                )}
              </div>

              <p className="text-sm font-bold leading-snug">{quiz.question}</p>

              <div className="space-y-2">
                {quiz.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const optStateClass = !quizSubmitted
                    ? isSelected
                      ? s.optOn
                      : ""
                    : idx === quiz.correctIndex
                      ? s.optOk
                      : isSelected
                        ? s.optBad
                        : "";
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => void handleSelectQuizOption(idx)}
                      className={`${s.opt} ${s.optBlock} ${optStateClass} cursor-pointer`}
                    >
                      <span className={`${s.mono} mr-2 text-xs font-bold opacity-70`}>
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {quizSubmitted && (
                <div className={quizCorrect ? s.good : s.bad}>
                  {quizCorrect ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <XCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <div>
                    <p className="font-semibold">
                      {quizCorrect
                        ? "Decisão arquitetural correta! (+25 XP)"
                        : "Quase lá — revise o trade-off e tente outra alternativa:"}
                    </p>
                    {quizCorrect && (
                      <p className="mt-0.5 opacity-90">{quiz.explanation}</p>
                    )}
                  </div>
                </div>
              )}
            </section>
          )}
        </div>

        {/* Coluna Direita: Narrativa do Passo + Checklist Você Vai Aprender */}
        <aside className="xl:col-span-5 flex flex-col gap-3.5 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${lesson.exSlug}-narrative-${stepIdx}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className={`${s.card} p-4 sm:p-5 space-y-4`}
            >
              {/* Meta do Passo + Beat Pedagógico */}
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`${s.mono} ${s.muted} text-[11px] font-bold uppercase tracking-[0.12em] tabular-nums`}
                >
                  PASSO {stepIdx + 1} / {lesson.steps.length}
                </span>
                <span
                  className={s.pill}
                  style={{
                    color: beatAccent.color,
                    background: beatAccent.bg,
                    borderColor: beatAccent.border,
                  }}
                >
                  {step.beat}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-extrabold tracking-tight leading-snug">
                {step.title}
              </h3>

              <div className="space-y-2.5 text-xs sm:text-[13.5px] leading-relaxed">
                {step.paragraphs.map((p, idx) => (
                  <p key={idx} className="opacity-90">
                    <RichInlineText text={p} />
                  </p>
                ))}
              </div>

              {/* Callout IDEIA-CHAVE */}
              {step.keyIdea && (
                <div className={`${s.note} px-3.5 py-3 space-y-1`}>
                  <p
                    className={`${s.mono} inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.1em]`}
                    style={{ color: "var(--iso-brand-left)" }}
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Ideia-Chave
                  </p>
                  <p className="text-xs leading-relaxed">
                    <RichInlineText text={step.keyIdea} />
                  </p>
                </div>
              )}

              {/* Callout BOM SABER */}
              {step.goodToKnow && (
                <div
                  className={`${s.note} px-3.5 py-3 space-y-1`}
                  style={{
                    borderLeftColor: "var(--iso-ok-left)",
                    background:
                      "color-mix(in oklab, var(--iso-ok-left) 9%, var(--iso-paper))",
                  }}
                >
                  <p
                    className={`${s.mono} inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.1em]`}
                    style={{ color: "var(--iso-ok-left)" }}
                  >
                    <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                    Bom Saber
                  </p>
                  <p className="text-xs leading-relaxed">
                    <RichInlineText text={step.goodToKnow} />
                  </p>
                </div>
              )}

              {/* Bloco O QUE MUDOU */}
              {step.changes && step.changes.length > 0 && (
                <div className={`${s.item} space-y-2`}>
                  <p
                    className={`${s.mono} ${s.muted} text-[10.5px] font-extrabold uppercase tracking-[0.12em]`}
                  >
                    O que mudou na bancada
                  </p>
                  <ul className="space-y-1.5">
                    {step.changes.map((c, idx) => (
                      <li
                        key={idx}
                        className={`${s.mono} flex items-start gap-2 text-xs`}
                      >
                        <span
                          className="font-bold shrink-0"
                          style={{
                            color:
                              c.type === "add"
                                ? "var(--iso-ok-left)"
                                : "var(--iso-warn-left)",
                          }}
                          aria-hidden="true"
                        >
                          {c.type === "add" ? "+" : "~"}
                        </span>
                        <span>{c.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Navegação de Passos + CTA Laboratório */}
              <div className={`space-y-2.5 pt-3 border-t ${s.line}`}>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={!prevStep}
                    onClick={() => goToStep(stepIdx - 1)}
                    className={`${s.btn} !py-2 !px-3 !text-xs cursor-pointer`}
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Anterior</span>
                  </button>

                  {nextStep ? (
                    <button
                      type="button"
                      onClick={() => goToStep(stepIdx + 1)}
                      className={`${s.btnBrand} min-w-0 flex-1 !py-2 !px-3.5 !text-xs cursor-pointer`}
                    >
                      <span className="truncate">
                        Próximo: {nextStep.shortLabel}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  ) : onSwitchToCode ? (
                    <button
                      type="button"
                      onClick={onSwitchToCode}
                      className={`${s.btnBrand} min-w-0 flex-1 !py-2 !px-3.5 !text-xs cursor-pointer`}
                    >
                      <Code2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">Ir para o Laboratório</span>
                    </button>
                  ) : nextExerciseHref ? (
                    <Link
                      href={nextExerciseHref}
                      className={`${s.btnBrand} min-w-0 flex-1 !py-2 !px-3.5 !text-xs`}
                    >
                      <span className="truncate">
                        Próxima: {nextExerciseTitle ?? "Lição"}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>

                <p className={`${s.muted} text-[11px] text-center`}>
                  <kbd className={s.kbd}>←</kbd> <kbd className={s.kbd}>→</kbd> passo ·{" "}
                  <kbd className={s.kbd}>R</kbd> repetir ·{" "}
                  <kbd className={s.kbd}>Space</kbd> pausar
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Checklist Dinâmico VOCÊ VAI APRENDER */}
          <div className={`${s.card} p-4 space-y-2.5`}>
            <div className="flex items-center justify-between gap-2">
              <p
                className={`${s.mono} ${s.muted} inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.12em]`}
              >
                <BookOpen
                  className="h-3.5 w-3.5"
                  style={{ color: "var(--iso-brand-left)" }}
                  aria-hidden="true"
                />
                Você vai aprender
              </p>
              <span className={`${s.mono} ${s.muted} text-[11px] font-bold tabular-nums`}>
                {
                  lesson.learningGoals.filter((g) => maxReachedStep >= g.unlockAtStep)
                    .length
                }
                /{lesson.learningGoals.length}
              </span>
            </div>

            <ul className="space-y-2">
              {lesson.learningGoals.map((goal, idx) => {
                const unlocked = maxReachedStep >= goal.unlockAtStep;
                return (
                  <li
                    key={idx}
                    className={`flex items-start gap-2.5 text-xs leading-snug transition-colors ${
                      unlocked ? "" : s.muted
                    }`}
                  >
                    <span
                      className={`${s.navDot} ${unlocked ? s.navDotDone : ""} mt-0.5`}
                      aria-hidden="true"
                    >
                      {unlocked && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                    </span>
                    <span>{goal.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
