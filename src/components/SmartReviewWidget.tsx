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
import { toast } from "lopes-ui";
import {
  CHALLENGES_BANK,
  type ChallengeItem,
  type ChallengeTrack,
} from "@/lib/challenges-bank";
import { usePlatform, type ProgressoItem } from "@/context/PlatformContext";
import s from "@/components/iso/IsoHome.module.css";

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
  const lower = slug.toLowerCase();
  if (lower === "introducao" || lower.includes("intro")) return "introducao";
  if (lower === "git-github" || lower === "git") return "git-github";
  if (lower === "http-apis" || lower.includes("http") || lower.includes("rest")) return "http-apis";
  if (lower === "spring-boot" || lower.includes("spring")) return "spring-boot";
  if (lower === "react-nextjs" || lower.includes("react") || lower.includes("next")) return "react-nextjs";
  if (lower === "java" || lower.includes("java")) return "java";
  if (lower === "js" || lower.includes("javascript")) return "js";
  if (lower === "css-avancado" || lower.includes("avancado")) return "css-avancado";
  if (lower === "html-css" || lower.includes("html") || lower.includes("css")) return "html-css";
  if (lower === "web" || lower.includes("dom") || lower.includes("browser")) return "web";
  if (lower === "mysql") return "mysql";
  if (lower === "postgresql" || lower.includes("postgres")) return "postgresql";
  if (lower === "oracle" || lower.includes("plsql")) return "oracle";
  if (lower === "linux-terminal" || lower.includes("linux") || lower.includes("terminal")) {
    return "linux-terminal";
  }
  if (lower === "devops" || lower.includes("docker") || lower.includes("git") || lower.includes("ci")) {
    return "devops";
  }
  if (lower === "seguranca" || lower.includes("security") || lower.includes("owasp")) {
    return "seguranca";
  }
  if (lower === "system-design" || lower.includes("system") || lower.includes("escala")) {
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
    <div
      className={`${s.root} ${s.card} !min-h-0 !flex-none p-5`}
      style={{ borderColor: "color-mix(in oklab, var(--brand) 30%, var(--iso-line))" }}
    >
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
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-xl border"
                  style={{
                    color: "var(--iso-brand-left)",
                    borderColor: "color-mix(in oklab, var(--brand) 32%, var(--iso-line))",
                    background: "color-mix(in oklab, var(--brand) 12%, var(--iso-paper))",
                  }}
                >
                  <Brain className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="text-base font-extrabold tracking-tight sm:text-lg">
                  Sessão de Reforço
                </h2>
                <span className={s.pillBrand}>
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  <span>3 min · +{SESSION_XP_BONUS} XP</span>
                </span>
              </div>

              <p className={`${s.muted} max-w-2xl text-xs leading-relaxed sm:text-sm`}>
                {previewSession.reason}
              </p>

              {previewTracks.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  <span className={`${s.muted} text-[11px]`}>Foco de hoje:</span>
                  {previewTracks.map((track) => (
                    <span key={track} className={s.pill}>
                      {TRACK_LABELS[track]}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => startSession()}
              className={`${s.btnBrand} shrink-0 cursor-pointer`}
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
                <span className={s.pillBrand}>
                  <Brain className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reforço Inteligente</span>
                </span>
                <span className={s.pill}>
                  Questão {currentIndex + 1} de {sessionQuestions.length}
                </span>
                <span className={s.pill}>{TRACK_LABELS[currentQuestion.track]}</span>
              </div>

              <button
                type="button"
                onClick={() => setMode("idle")}
                aria-label="Fechar sessão de reforço"
                className={`${s.btn} cursor-pointer !px-2.5 !py-1 !text-xs`}
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Fechar</span>
              </button>
            </div>

            {/* Progress Bar */}
            <div className={s.step}>
              <motion.div
                className={s.stepFill}
                initial={false}
                animate={{ scaleX: progressPercent / 100 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </div>

            {/* Question Body */}
            <div className="space-y-3">
              <div>
                <h3 className="text-base font-extrabold leading-snug tracking-tight">
                  {currentQuestion.title}
                </h3>
                <p className={`${s.muted} mt-1 text-xs leading-relaxed sm:text-sm`}>
                  {currentQuestion.prompt}
                </p>
              </div>

              {currentQuestion.code && (
                <div className={`${s.stage} p-3.5`}>
                  <pre className={`${s.mono} overflow-x-auto text-xs leading-relaxed`}>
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
                                className={`${s.opt} ${s.mono} mx-0.5 inline-flex items-center !px-2 !py-0.5 !text-xs ${
                                  !isAnswered
                                    ? s.optOn
                                    : isCorrect
                                      ? s.optOk
                                      : s.optBad
                                }`}
                                style={!isAnswered ? { borderStyle: "dashed" } : undefined}
                              >
                                {filled}
                              </span>
                            );
                          })
                        : currentQuestion.code}
                    </code>
                  </pre>
                </div>
              )}

              <div className="grid gap-2 sm:grid-cols-1">
                {currentQuestion.options.map((opt, idx) => {
                  const isAnswered = selectedOption !== undefined;
                  const isSelected = selectedOption === idx;
                  const isOptionCorrect = idx === currentQuestion.correctIndex;

                  const stateClass = !isAnswered
                    ? ""
                    : isOptionCorrect
                      ? s.optOk
                      : isSelected
                        ? s.optBad
                        : "opacity-65";

                  return (
                    <motion.button
                      key={opt}
                      type="button"
                      disabled={isAnswered}
                      whileTap={!isAnswered ? { scale: 0.99 } : undefined}
                      onClick={() => handleAnswer(idx)}
                      className={`${s.opt} ${s.optBlock} ${stateClass} !flex items-center justify-between gap-3 !px-3.5 !py-2.5 !text-xs sm:!text-sm ${
                        isAnswered ? "cursor-default" : "cursor-pointer"
                      }`}
                    >
                      <span className="leading-snug">{opt}</span>
                      {isAnswered && isOptionCorrect && (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0"
                          style={{ color: "var(--iso-ok-left)" }}
                          aria-hidden="true"
                        />
                      )}
                      {isAnswered && isSelected && !isOptionCorrect && (
                        <XCircle
                          className="h-4 w-4 shrink-0"
                          style={{ color: "#d2453d" }}
                          aria-hidden="true"
                        />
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
                  className={`${s.note} flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between`}
                >
                  <p className="text-xs leading-relaxed">
                    <strong>Explicação: </strong>
                    <span className={s.muted}>{currentQuestion.explanation}</span>
                  </p>
                  <button
                    type="button"
                    onClick={handleNext}
                    className={`${s.btnBrand} shrink-0 cursor-pointer !px-4 !py-2 !text-xs`}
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
              <span
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                style={{
                  color: "var(--iso-ok-left)",
                  borderColor: "color-mix(in oklab, var(--iso-ok-left) 40%, var(--iso-line))",
                  background: "color-mix(in oklab, var(--iso-ok-left) 13%, var(--iso-paper))",
                }}
              >
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-extrabold tracking-tight">
                    Revisão concluída!
                  </h2>
                  <span
                    className={s.pill}
                    style={{
                      color: "var(--iso-ok-left)",
                      borderColor: "color-mix(in oklab, var(--iso-ok-left) 40%, var(--iso-line))",
                    }}
                  >
                    +{SESSION_XP_BONUS} XP
                  </span>
                </div>
                <p className={`${s.muted} text-xs sm:text-sm`}>
                  Você acertou <strong style={{ color: "var(--iso-text)" }}>{correctCount}</strong> de{" "}
                  <strong style={{ color: "var(--iso-text)" }}>{sessionQuestions.length}</strong> questões nesta sessão de
                  reforço rápido.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleRestart}
                className={`${s.btnBrand} cursor-pointer !px-3.5 !py-2 !text-xs`}
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Nova revisão</span>
              </button>
              <button
                type="button"
                onClick={() => setMode("idle")}
                className={`${s.btn} cursor-pointer !px-3.5 !py-2 !text-xs`}
              >
                <span>Fechar</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
