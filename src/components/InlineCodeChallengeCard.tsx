"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Puzzle, RotateCcw, Sparkles, XCircle } from "lucide-react";
import { Badge } from "lopes-ui";
import type { ChallengeDifficulty, ChallengeItem } from "@/lib/challenges-bank";
import { SpotlightCard } from "@/components/tech/SpotlightCard";

const BLANK_SPLIT_REGEX = /(_{3,}|\/\*\s*\?\s*\*\/)/;
const BLANK_TEST_REGEX = /^(?:_{3,}|\/\*\s*\?\s*\*\/)$/;

const DIFFICULTY_META: Record<
  ChallengeDifficulty,
  { label: string; variant: "success" | "info" | "warning" | "primary" }
> = {
  facil: { label: "Fácil", variant: "success" },
  medio: { label: "Médio", variant: "info" },
  dificil: { label: "Difícil", variant: "warning" },
  especialista: { label: "Especialista", variant: "primary" },
};

export interface InlineCodeChallengeCardProps {
  item: ChallengeItem;
  selected?: number;
  isSolved: boolean;
  onAnswer: (item: ChallengeItem, idx: number) => void;
  onReset?: (itemId: string) => void;
}

export function InlineCodeChallengeCard({
  item,
  selected,
  isSolved,
  onAnswer,
  onReset,
}: InlineCodeChallengeCardProps) {
  const [localCleared, setLocalCleared] = useState(false);
  const [localIdx, setLocalIdx] = useState<number | undefined>(undefined);
  const [pulseBank, setPulseBank] = useState(false);

  const effectiveSelected = localCleared ? undefined : (localIdx ?? selected);
  const isAnswered = effectiveSelected !== undefined;
  const isCorrect = isAnswered && effectiveSelected === item.correctIndex;
  const isWrong = isAnswered && effectiveSelected !== item.correctIndex;

  const diffMeta = DIFFICULTY_META[item.difficulty];

  const codeParts = useMemo(() => {
    if (!item.code) return null;
    const parts = item.code.split(BLANK_SPLIT_REGEX);
    const hasBlank = parts.some((part) => BLANK_TEST_REGEX.test(part));
    return { parts, hasBlank };
  }, [item.code]);

  function handleSelectToken(idx: number) {
    setLocalCleared(false);
    setLocalIdx(idx);
    setPulseBank(false);
    onAnswer(item, idx);
  }

  function handleClearSlot() {
    setLocalCleared(true);
    setLocalIdx(undefined);
    onReset?.(item.id);
  }

  function handleSlotClick() {
    if (isAnswered) {
      handleClearSlot();
    } else {
      setPulseBank(true);
      window.setTimeout(() => setPulseBank(false), 600);
    }
  }

  return (
    <SpotlightCard
      className={`scroll-reveal-card rounded-2xl p-5 ${
        isSolved ? "border-success-border/70" : ""
      }`}
    >
      <div className="flex h-full flex-col justify-between gap-4">
        <div className="space-y-3">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand">
              <Puzzle className="h-4 w-4" aria-hidden="true" />
              <span>Complete o Código</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <Badge variant={diffMeta.variant} className="px-2 py-0.5 text-[10px]">
                {diffMeta.label}
              </Badge>
              <Badge variant="neutral" className="px-2 py-0.5 text-[10px] uppercase">
                {item.track}
              </Badge>
              <Badge
                variant={isSolved ? "success" : "primary"}
                className="px-2 py-0.5 text-[10px]"
              >
                {isSolved ? "Concluído ✓" : `+${item.xp} XP`}
              </Badge>
            </div>
          </div>

          {/* Title & Prompt */}
          <div>
            <h2 className="text-base font-bold text-foreground">{item.title}</h2>
            <p className="mt-1 text-xs sm:text-sm text-muted-foreground">{item.prompt}</p>
          </div>

          {/* Code Block with Interactive Inline Slot */}
          {item.code && codeParts && (
            <div className="relative">
              <pre className="overflow-x-auto rounded-xl border border-border bg-surface-muted/80 dark:bg-background p-3.5 font-mono text-xs leading-relaxed text-foreground">
                <code>
                  {codeParts.hasBlank
                    ? codeParts.parts.map((part, i) => {
                        if (!BLANK_TEST_REGEX.test(part)) {
                          return <span key={i}>{part}</span>;
                        }

                        const filledText =
                          effectiveSelected !== undefined
                            ? item.options[effectiveSelected]
                            : undefined;

                        return (
                          <motion.button
                            key={`${i}-${effectiveSelected ?? "empty"}`}
                            type="button"
                            onClick={handleSlotClick}
                            initial={isAnswered ? { scale: 0.92, opacity: 0.7 } : false}
                            animate={
                              isCorrect
                                ? { scale: [0.94, 1.06, 1], opacity: 1 }
                                : isWrong
                                  ? { x: [0, -4, 4, -2, 0], opacity: 1 }
                                  : { scale: 1, opacity: 1 }
                            }
                            transition={{ duration: 0.24 }}
                            title={
                              isAnswered
                                ? "Clique para limpar a lacuna"
                                : "Escolha um token abaixo para preencher"
                            }
                            className={`mx-0.5 inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-xs align-baseline transition-colors cursor-pointer ${
                              isCorrect
                                ? "border-success bg-success-soft text-success-soft-foreground font-semibold"
                                : isWrong
                                  ? "border-danger bg-danger-soft text-danger-soft-foreground font-semibold"
                                  : "border-dashed border-brand/70 bg-brand/10 text-brand hover:bg-brand/15 font-medium"
                            }`}
                          >
                            <span>{filledText ?? "___"}</span>
                            {isCorrect && (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-success" />
                            )}
                            {isWrong && (
                              <XCircle className="h-3.5 w-3.5 shrink-0 text-danger" />
                            )}
                          </motion.button>
                        );
                      })
                    : item.code}
                </code>
              </pre>
            </div>
          )}

          {/* Token Bank */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                {codeParts?.hasBlank
                  ? "Clique em um token para preencher a lacuna:"
                  : "Escolha o token correto:"}
              </span>

              {isAnswered && (
                <button
                  type="button"
                  onClick={handleClearSlot}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium text-muted-foreground hover:bg-surface-hover hover:text-foreground transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Limpar lacuna</span>
                </button>
              )}
            </div>

            <motion.div
              animate={pulseBank ? { scale: [1, 1.02, 1] } : { scale: 1 }}
              transition={{ duration: 0.3 }}
              className="flex flex-wrap gap-2"
            >
              {item.options.map((opt, idx) => {
                const isSelected = effectiveSelected === idx;
                const isOptionCorrect = idx === item.correctIndex;

                return (
                  <motion.button
                    key={opt}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    animate={
                      isSelected
                        ? isOptionCorrect
                          ? { scale: [1, 1.04, 1] }
                          : { x: [0, -3, 3, -2, 0] }
                        : { x: 0, scale: 1 }
                    }
                    transition={{ duration: 0.22 }}
                    onClick={() => handleSelectToken(idx)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs sm:text-sm transition-colors cursor-pointer ${
                      isSelected
                        ? isOptionCorrect
                          ? "border-success bg-success-soft text-success-soft-foreground font-semibold"
                          : "border-danger bg-danger-soft text-danger-soft-foreground font-semibold"
                        : "border-border bg-surface hover:border-brand/50 hover:bg-surface-hover text-foreground"
                    }`}
                  >
                    <span>{opt}</span>
                    {isSelected &&
                      (isOptionCorrect ? (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-success" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5 shrink-0 text-danger" />
                      ))}
                  </motion.button>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* Feedback & Explanation */}
        <AnimatePresence initial={false}>
          {isAnswered && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className={`rounded-lg border p-3 text-xs leading-relaxed ${
                isCorrect
                  ? "border-success/40 bg-success-soft/40 text-muted-foreground"
                  : "border-danger/40 bg-danger-soft/30 text-muted-foreground"
              }`}
            >
              {isWrong && (
                <p className="mb-1.5 font-medium text-danger">
                  Quase lá! Tente outro token ou clique em &ldquo;Limpar lacuna&rdquo;.
                </p>
              )}
              <strong className="text-foreground">Explicação: </strong>
              {item.explanation}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SpotlightCard>
  );
}
