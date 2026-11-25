"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Clock,
  RefreshCw,
  Sparkles,
  Trophy,
  X,
  XCircle,
} from "lucide-react";
import { Badge, toast } from "lopes-ui";
import {
  CHALLENGES_BANK,
  type ChallengeItem,
  type ChallengeTrack,
} from "@/lib/challenges-bank";
import { usePlatform, type ProgressoItem } from "@/context/PlatformContext";
import { SpotlightCard } from "@/components/tech/SpotlightCard";

const SESSION_SIZE = 3;
const SESSION_XP_BONUS = 20;
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
const BLANK_SPLIT_REGEX = /(_{3,}|\/\*\s*\?\s*\*\/)/;
const BLANK_TEST_REGEX = /^(?:_{3,}|\/\*\s*\?\s*\*\/)$/;

const TRACK_LABELS: Record<ChallengeTrack, string> = {
  introducao: "Etapa 0 (Intro)",
  "git-github": "Git & GitHub",
  "http-apis": "HTTP & APIs",
  "spring-boot": "Spring Boot",
  "react-nextjs": "React & Next.js",
  java: "Java 25",
  js: "JavaScript",
  "html-css": "HTML & CSS",
  "css-avancado": "CSS Avançado",
  web: "Web",
  mysql: "MySQL",
  postgresql: "PostgreSQL",
  oracle: "Oracle SQL",
  "linux-terminal": "Linux",
  devops: "DevOps",
  seguranca: "Segurança",
  "system-design": "System Design",
};

function normalizeTrackSlug(slug: string): ChallengeTrack | null {
  const s = slug.toLowerCase();
  if (s === "introducao" || s.includes("intro")) return "introducao";
  if (s === "git-github" || s === "git") return "git-github";
  if (s === "http-apis" || s.includes("http") || s.includes("rest")) return "http-apis";
  if (s === "spring-boot" || s.includes("spring")) return "spring-boot";
  if (s === "react-nextjs" || s.includes("react") || s.includes("next")) return "react-nextjs";
  if (s === "java" || s.includes("java")) return "java";
  if (s === "js" || s.includes("javascript")) return "js";
  if (s === "css-avancado" || s.includes("avancado")) return "css-avancado";
  if (s === "html-css" || s.includes("html") || s.includes("css")) return "html-css";
  if (s === "web" || s.includes("dom") || s.includes("browser")) return "web";
  if (s === "mysql") return "mysql";
  if (s === "postgresql" || s.includes("postgres")) return "postgresql";
  if (s === "oracle" || s.includes("plsql")) return "oracle";
  if (s === "linux-terminal" || s.includes("linux") || s.includes("terminal")) {
    return "linux-terminal";
  }
  if (s === "devops" || s.includes("docker") || s.includes("git") || s.includes("ci")) {
    return "devops";
  }
  if (s === "seguranca" || s.includes("security") || s.includes("owasp")) {
    return "seguranca";
  }
  if (s === "system-design" || s.includes("system") || s.includes("escala")) {
    return "system-design";
  }
  return null;
}

function buildSmartReviewSession(
  progressMap: Record<string, ProgressoItem>,
  solvedChallenges: Record<string, number>,
  rotationSeed: number
): { questions: ChallengeItem[]; reason: string } {
  const now = Date.now();
  const priorityTracks = new Set<ChallengeTrack>();
  const startedTracks = new Set<ChallengeTrack>();

  for (const item of Object.values(progressMap)) {
    const track = normalizeTrackSlug(item.trilha_slug);
    if (!track) continue;
    startedTracks.add(track);

    const hasManyAttempts = item.tentativas >= 2;
    const isStale =
      Boolean(item.data_conclusao) &&
      now - new Date(item.data_conclusao as string).getTime() > SEVEN_DAYS_MS;

    if (hasManyAttempts || isStale) {
      priorityTracks.add(track);
    }
  }

  const picked: ChallengeItem[] = [];
  const pickedIds = new Set<string>();

  const rotate = <T,>(arr: T[]): T[] => {
    if (arr.length <= 1) return arr;
    const offset = (rotationSeed * SESSION_SIZE) % arr.length;
    return [...arr.slice(offset), ...arr.slice(0, offset)];
  };

  const addFromPool = (pool: ChallengeItem[]) => {
    for (const q of rotate(pool)) {
      if (picked.length >= SESSION_SIZE) break;
      if (!pickedIds.has(q.id)) {
        picked.push(q);
        pickedIds.add(q.id);
      }
    }
  };

  let reason = "Seleção rápida de fundamentos para aquecer seu raciocínio.";

  // Priority A: Tracks with tentativas >= 2 or completed > 7 days ago
  if (priorityTracks.size > 0) {
    const priorityUnsolved = CHALLENGES_BANK.filter(
      (c) => priorityTracks.has(c.track) && solvedChallenges[c.id] === undefined
    );
    const prioritySolved = CHALLENGES_BANK.filter(
      (c) => priorityTracks.has(c.track) && solvedChallenges[c.id] !== undefined
    );
    addFromPool(priorityUnsolved);
    addFromPool(prioritySolved);
    if (picked.length > 0) {
      reason =
        "Priorizamos trilhas com mais tentativas ou exercícios concluídos há mais de 7 dias.";
    }
  }

  // Priority B: Unsolved challenges from started tracks
  if (picked.length < SESSION_SIZE && startedTracks.size > 0) {
    const startedUnsolved = CHALLENGES_BANK.filter(
      (c) => startedTracks.has(c.track) && solvedChallenges[c.id] === undefined
    );
    const before = picked.length;
    addFromPool(startedUnsolved);
    if (before === 0 && picked.length > 0) {
      reason = "Desafios ainda não resolvidos nas trilhas que você já iniciou.";
    }
  }

  // Priority C: Fallback — 3 mixed easy/medium challenges
  if (picked.length < SESSION_SIZE) {
    const fallbackUnsolved = CHALLENGES_BANK.filter(
      (c) =>
        (c.difficulty === "facil" || c.difficulty === "medio") &&
        solvedChallenges[c.id] === undefined
    );
    const fallbackAll = CHALLENGES_BANK.filter(
      (c) => c.difficulty === "facil" || c.difficulty === "medio"
    );
    addFromPool(fallbackUnsolved);
    addFromPool(fallbackAll);
  }

  return { questions: picked.slice(0, SESSION_SIZE), reason };
}

type WidgetMode = "idle" | "active" | "completed";

export function SmartReviewWidget() {
  const { progressMap, solvedChallenges, markChallengeSolved, awardFocusSessionXp } =
    usePlatform();

  const [mode, setMode] = useState<WidgetMode>("idle");
  const [rotationSeed, setRotationSeed] = useState(0);
  const [sessionQuestions, setSessionQuestions] = useState<ChallengeItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | undefined>(undefined);
  const [correctCount, setCorrectCount] = useState(0);

  const previewSession = useMemo(
    () => buildSmartReviewSession(progressMap, solvedChallenges, rotationSeed),
    [progressMap, solvedChallenges, rotationSeed]
  );

  const previewTracks = useMemo(() => {
    const unique = Array.from(new Set(previewSession.questions.map((q) => q.track)));
    return unique;
  }, [previewSession.questions]);

  function startSession(nextSeed = rotationSeed) {
    const built = buildSmartReviewSession(progressMap, solvedChallenges, nextSeed);
    setSessionQuestions(built.questions);
    setCurrentIndex(0);
    setSelectedOption(undefined);
    setCorrectCount(0);
    setMode("active");
  }

  function handleAnswer(idx: number) {
    if (selectedOption !== undefined) return;
    const current = sessionQuestions[currentIndex];
    if (!current) return;

    setSelectedOption(idx);
    if (idx === current.correctIndex) {
      setCorrectCount((c) => c + 1);
      markChallengeSolved(current.id, idx, current.xp);
    }
  }

  function handleNext() {
    if (currentIndex + 1 < sessionQuestions.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(undefined);
    } else {
      setMode("completed");
      awardFocusSessionXp(SESSION_XP_BONUS, true);
      toast.success(`Reforço Inteligente concluído! +${SESSION_XP_BONUS} XP`, {
        description: `Você acertou ${correctCount} de ${sessionQuestions.length} questões na revisão rápida.`,
      });
    }
  }

  function handleRestart() {
    const nextSeed = rotationSeed + 1;
    setRotationSeed(nextSeed);
    startSession(nextSeed);
  }

  const currentQuestion = sessionQuestions[currentIndex];
  const progressPercent =
    sessionQuestions.length > 0
      ? Math.round(
          ((currentIndex + (selectedOption !== undefined ? 1 : 0)) /
            sessionQuestions.length) *
            100
        )
      : 0;

  return (
    <SpotlightCard className="rounded-2xl border-brand/25 p-5">
      <AnimatePresence mode="wait" initial={false}>
        {mode === "idle" && (
          <motion.div
            key="idle"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-brand/15 text-brand">
                  <Brain className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="text-base sm:text-lg font-bold text-foreground">
                  Sessão de Reforço
                </h2>
                <Badge variant="primary" className="px-2.5 py-0.5 text-[11px]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    3 min · +{SESSION_XP_BONUS} XP
                  </span>
                </Badge>
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
                {previewSession.reason}
              </p>

              {previewTracks.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  <span className="text-[11px] text-muted-foreground">Foco de hoje:</span>
                  {previewTracks.map((track) => (
                    <Badge
                      key={track}
                      variant="neutral"
                      className="px-2 py-0.5 text-[10px]"
                    >
                      {TRACK_LABELS[track]}
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => startSession()}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Iniciar Reforço</span>
            </button>
          </motion.div>
        )}

        {mode === "active" && currentQuestion && (
          <motion.div
            key={`active-${currentQuestion.id}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand">
                  <Brain className="h-4 w-4" aria-hidden="true" />
                  Reforço Inteligente
                </span>
                <Badge variant="neutral" className="px-2 py-0.5 text-[10px]">
                  Questão {currentIndex + 1} de {sessionQuestions.length}
                </Badge>
                <Badge variant="neutral" className="px-2 py-0.5 text-[10px] uppercase">
                  {TRACK_LABELS[currentQuestion.track]}
                </Badge>
              </div>

              <button
                type="button"
                onClick={() => setMode("idle")}
                aria-label="Fechar sessão de reforço"
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-muted-foreground hover:bg-surface-hover hover:text-foreground transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Fechar</span>
              </button>
            </div>

            {/* Progress Bar */}
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
              <motion.div
                className="h-full rounded-full bg-brand"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </div>

            {/* Question Body */}
            <div className="space-y-3">
              <div>
                <h3 className="text-base font-bold text-foreground">
                  {currentQuestion.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                  {currentQuestion.prompt}
                </p>
              </div>

              {currentQuestion.code && (
                <pre className="overflow-x-auto rounded-xl border border-border bg-surface-muted/80 dark:bg-background p-3.5 font-mono text-xs leading-relaxed text-foreground">
                  <code>
                    {BLANK_SPLIT_REGEX.test(currentQuestion.code)
                      ? currentQuestion.code.split(BLANK_SPLIT_REGEX).map((part, idx) => {
                          if (!BLANK_TEST_REGEX.test(part)) {
                            return <span key={idx}>{part}</span>;
                          }
                          const isAnswered = selectedOption !== undefined;
                          const isCorrect =
                            isAnswered && selectedOption === currentQuestion.correctIndex;
                          const filled = isAnswered
                            ? currentQuestion.options[selectedOption]
                            : "___";

                          return (
                            <span
                              key={idx}
                              className={`mx-0.5 inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-xs font-semibold ${
                                !isAnswered
                                  ? "border-dashed border-brand/70 bg-brand/10 text-brand"
                                  : isCorrect
                                    ? "border-success bg-success-soft text-success-soft-foreground"
                                    : "border-danger bg-danger-soft text-danger-soft-foreground"
                              }`}
                            >
                              {filled}
                            </span>
                          );
                        })
                      : currentQuestion.code}
                  </code>
                </pre>
              )}

              <div className="grid gap-2 sm:grid-cols-1">
                {currentQuestion.options.map((opt, idx) => {
                  const isAnswered = selectedOption !== undefined;
                  const isSelected = selectedOption === idx;
                  const isOptionCorrect = idx === currentQuestion.correctIndex;

                  let stateClass =
                    "border-border bg-surface hover:bg-surface-hover text-foreground";
                  if (isAnswered) {
                    if (isOptionCorrect) {
                      stateClass =
                        "border-success bg-success-soft text-success-soft-foreground font-medium";
                    } else if (isSelected) {
                      stateClass =
                        "border-danger bg-danger-soft text-danger-soft-foreground font-medium";
                    } else {
                      stateClass = "border-border bg-surface/60 text-muted-foreground opacity-70";
                    }
                  }

                  return (
                    <motion.button
                      key={opt}
                      type="button"
                      disabled={isAnswered}
                      whileTap={!isAnswered ? { scale: 0.99 } : undefined}
                      onClick={() => handleAnswer(idx)}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-colors ${
                        isAnswered ? "cursor-default" : "cursor-pointer"
                      } ${stateClass}`}
                    >
                      <span className="leading-snug">{opt}</span>
                      {isAnswered && isOptionCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                      )}
                      {isAnswered && isSelected && !isOptionCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-danger" />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Explanation + Next CTA */}
            <AnimatePresence initial={false}>
              {selectedOption !== undefined && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border bg-surface-muted/60 p-3.5"
                >
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    <strong className="text-foreground">Explicação: </strong>
                    {currentQuestion.explanation}
                  </p>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <span>
                      {currentIndex + 1 < sessionQuestions.length
                        ? "Próxima"
                        : "Concluir Reforço"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {mode === "completed" && (
          <motion.div
            key="completed"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-success-soft text-success">
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-bold text-foreground">
                    Revisão concluída!
                  </h2>
                  <Badge variant="success" className="px-2 py-0.5 text-[11px]">
                    +{SESSION_XP_BONUS} XP
                  </Badge>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Você acertou <strong>{correctCount}</strong> de{" "}
                  <strong>{sessionQuestions.length}</strong> questões nesta sessão de
                  reforço rápido.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90 transition-opacity cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Nova revisão</span>
              </button>
              <button
                type="button"
                onClick={() => setMode("idle")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-medium text-foreground hover:bg-surface-hover transition-colors cursor-pointer"
              >
                <span>Fechar</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SpotlightCard>
  );
}
