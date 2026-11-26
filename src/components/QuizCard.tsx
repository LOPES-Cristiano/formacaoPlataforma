"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, HelpCircle, XCircle } from "lucide-react";
import { usePlatform } from "@/context/PlatformContext";
import s from "@/components/iso/IsoHome.module.css";

export interface QuizCardProps {
  question: string;
  options: string[];
  correctIndex: number;
  trilhaSlug?: string;
  exercicioSlug?: string;
  exercicioTitulo?: string;
  onPass?: () => void;
}

const OPTION_LETTERS = ["A", "B", "C", "D", "E"];

export function QuizCard({
  question,
  options,
  correctIndex,
  trilhaSlug,
  exercicioSlug,
  exercicioTitulo,
  onPass,
}: QuizCardProps) {
  const { getExerciseProgress, saveExerciseProgress } = usePlatform();
  const saved =
    trilhaSlug && exercicioSlug ? getExerciseProgress(trilhaSlug, exercicioSlug) : undefined;

  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    if (saved?.quiz_aprovado) {
      setSelected(correctIndex);
    }
  }, [saved?.quiz_aprovado, correctIndex]);

  function handleSelect(idx: number) {
    setSelected(idx);
    if (idx === correctIndex) {
      if (trilhaSlug && exercicioSlug) {
        saveExerciseProgress({
          trilhaSlug,
          exercicioSlug,
          exercicioTitulo,
          quizAprovado: true,
          concluir: true,
        });
      }
      onPass?.();
    }
  }

  const passed = selected === correctIndex || Boolean(saved?.quiz_aprovado);
  const answeredWrong = selected !== null && selected !== correctIndex;

  return (
    <div
      className={s.root}
      style={{ minHeight: "auto", flex: "none", background: "transparent" }}
    >
      <div
        className={`${s.card} space-y-3.5 p-4 sm:p-5`}
        style={
          passed
            ? {
                borderColor:
                  "color-mix(in oklab, var(--iso-ok-left) 45%, var(--iso-line))",
              }
            : undefined
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className={s.pillBrand}>
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Quiz de Fixação · +25 XP
          </span>

          {passed && (
            <span
              className={s.pill}
              style={{
                color: "var(--iso-ok-left)",
                borderColor:
                  "color-mix(in oklab, var(--iso-ok-left) 40%, var(--iso-line))",
                background:
                  "color-mix(in oklab, var(--iso-ok-left) 10%, var(--iso-paper))",
              }}
            >
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              Concluído
            </span>
          )}
        </div>

        <p className="text-sm font-bold leading-snug">{question}</p>

        <div className="space-y-2">
          {options.map((opt, idx) => {
            const isSelected = selected === idx;
            const isCorrect = idx === correctIndex;
            let optClass = `${s.opt} ${s.optBlock}`;
            if (isSelected) {
              optClass += isCorrect ? ` ${s.optOk}` : ` ${s.optBad}`;
            }

            return (
              <motion.button
                key={opt}
                type="button"
                whileTap={{ scale: 0.99 }}
                animate={
                  isSelected && !isCorrect ? { x: [0, -4, 4, -2, 0] } : { x: 0 }
                }
                transition={{ duration: 0.22 }}
                onClick={() => handleSelect(idx)}
                className={`${optClass} !flex items-center gap-3 !px-3.5 !py-2.5 text-xs sm:text-sm cursor-pointer`}
              >
                <span
                  className={`${s.mono} flex h-5 w-5 shrink-0 items-center justify-center rounded border text-[10.5px] font-bold`}
                  style={
                    isSelected
                      ? isCorrect
                        ? {
                            borderColor: "var(--iso-ok-left)",
                            background: "var(--iso-ok-left)",
                            color: "#fff",
                          }
                        : {
                            borderColor: "#e5534b",
                            background: "#e5534b",
                            color: "#fff",
                          }
                      : {
                          borderColor: "var(--iso-line)",
                          background: "var(--iso-stage)",
                          color: "var(--iso-text-muted)",
                        }
                  }
                >
                  {OPTION_LETTERS[idx] ?? idx + 1}
                </span>

                <span className="flex-1 leading-snug">{opt}</span>

                {isSelected &&
                  (isCorrect ? (
                    <CheckCircle2
                      className="h-4 w-4 shrink-0"
                      style={{ color: "var(--iso-ok-left)" }}
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="h-4 w-4 shrink-0"
                      style={{ color: "#e5534b" }}
                      aria-hidden="true"
                    />
                  ))}
              </motion.button>
            );
          })}
        </div>

        {selected !== null && (
          <div className={selected === correctIndex ? s.good : answeredWrong ? s.bad : s.good}>
            {selected === correctIndex ? (
              <>
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Resposta correta! Conceito validado (+25 XP).</span>
              </>
            ) : (
              <>
                <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Ainda não é essa alternativa. Revise o enunciado e tente outra opção.</span>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
