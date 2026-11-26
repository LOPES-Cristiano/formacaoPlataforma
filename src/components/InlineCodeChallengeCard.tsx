"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Puzzle, RotateCcw, Sparkles, XCircle } from "lucide-react";
import type { ChallengeDifficulty, ChallengeItem } from "@/lib/challenges-bank";
import s from "@/components/iso/IsoHome.module.css";

const BLANK_SPLIT_REGEX = /(_{3,}|\/\*\s*\?\s*\*\/)/;
const BLANK_TEST_REGEX = /^(?:_{3,}|\/\*\s*\?\s*\*\/)$/;

const DIFFICULTY_META: Record<
  ChallengeDifficulty,
  { label: string; colorVar: string }
> = {
  facil: { label: "Fácil", colorVar: "var(--iso-ok-left)" },
  medio: { label: "Médio", colorVar: "var(--iso-brand-left)" },
  dificil: { label: "Difícil", colorVar: "var(--iso-warn-left)" },
  especialista: { label: "Especialista", colorVar: "var(--iso-brand-left)" },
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
    <div
      className={`${s.root} ${s.card} scroll-reveal-card !min-h-0 justify-between gap-4 p-5`}
      style={
        isSolved
          ? { borderColor: "color-mix(in oklab, var(--iso-ok-left) 45%, var(--iso-line))" }
          : undefined
      }
    >
      <div className="space-y-3">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            className={`${s.mono} inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em]`}
            style={{ color: "var(--iso-brand-left)" }}
          >
            <Puzzle className="h-4 w-4" aria-hidden="true" />
            <span>Complete o Código</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={s.pill}
              style={{
                color: diffMeta.colorVar,
                borderColor: `color-mix(in oklab, ${diffMeta.colorVar} 38%, var(--iso-line))`,
              }}
            >
              {diffMeta.label}
            </span>
            <span className={s.pill}>{item.track}</span>
            {isSolved ? (
              <span
                className={s.pill}
                style={{
                  color: "var(--iso-ok-left)",
                  borderColor: "color-mix(in oklab, var(--iso-ok-left) 42%, var(--iso-line))",
                }}
              >
                Concluído ✓
              </span>
            ) : (
              <span className={s.pillBrand}>+{item.xp} XP</span>
            )}
          </div>
        </div>

        {/* Title & Prompt */}
        <div>
          <h2 className="text-base font-extrabold leading-snug tracking-tight">{item.title}</h2>
          <p className={`${s.muted} mt-1 text-xs leading-relaxed sm:text-sm`}>{item.prompt}</p>
        </div>

        {/* Code Block with Interactive Inline Slot */}
        {item.code && codeParts && (
          <div className={`${s.stage} p-3.5`}>
            <pre className={`${s.mono} overflow-x-auto text-xs leading-relaxed`}>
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
                          className={`${s.opt} ${s.mono} mx-0.5 inline-flex cursor-pointer items-center gap-1 !px-2 !py-0.5 align-baseline !text-xs ${
                            isCorrect ? s.optOk : isWrong ? s.optBad : s.optOn
                          }`}
                          style={
                            !isAnswered
                              ? { borderStyle: "dashed" }
                              : undefined
                          }
                        >
                          <span>{filledText ?? "___"}</span>
                          {isCorrect && (
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0"
                              style={{ color: "var(--iso-ok-left)" }}
                              aria-hidden="true"
                            />
                          )}
                          {isWrong && (
                            <XCircle
                              className="h-3.5 w-3.5 shrink-0"
                              style={{ color: "#d2453d" }}
                              aria-hidden="true"
                            />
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
            <span className={`${s.muted} inline-flex items-center gap-1.5 text-[11px] font-medium`}>
              <Sparkles
                className="h-3.5 w-3.5"
                style={{ color: "var(--iso-brand-left)" }}
                aria-hidden="true"
              />
              {codeParts?.hasBlank
                ? "Clique em um token para preencher a lacuna:"
                : "Escolha o token correto:"}
            </span>

            {isAnswered && (
              <button
                type="button"
                onClick={handleClearSlot}
                className={`${s.btn} cursor-pointer !px-2 !py-0.5 !text-[11px]`}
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
                  className={`${s.opt} ${s.mono} inline-flex cursor-pointer items-center gap-1.5 !rounded-full !px-3.5 !py-1.5 !text-xs sm:!text-sm ${
                    isSelected ? (isOptionCorrect ? s.optOk : s.optBad) : ""
                  }`}
                >
                  <span>{opt}</span>
                  {isSelected &&
                    (isOptionCorrect ? (
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: "var(--iso-ok-left)" }}
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: "#d2453d" }}
                        aria-hidden="true"
                      />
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
            className={isCorrect ? s.good : s.bad}
          >
            {isCorrect ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <div className="space-y-1 text-xs leading-relaxed">
              {isWrong && (
                <p className="font-bold">
                  Quase lá! Tente outro token ou clique em &ldquo;Limpar lacuna&rdquo;.
                </p>
              )}
              <p style={{ color: "var(--iso-text)" }}>
                <strong>Explicação: </strong>
                <span className={s.muted}>{item.explanation}</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
