"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, HelpCircle, XCircle } from "lucide-react";
import { Badge } from "lopes-ui";
import { usePlatform } from "@/context/PlatformContext";

interface QuizCardProps {
  question: string;
  options: string[];
  correctIndex: number;
  trilhaSlug?: string;
  exercicioSlug?: string;
  exercicioTitulo?: string;
}

export function QuizCard({
  question,
  options,
  correctIndex,
  trilhaSlug,
  exercicioSlug,
  exercicioTitulo,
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
    if (idx === correctIndex && trilhaSlug && exercicioSlug) {
      saveExerciseProgress({
        trilhaSlug,
        exercicioSlug,
        exercicioTitulo,
        quizAprovado: true,
        concluir: true,
      });
    }
  }

  const passed = selected === correctIndex || Boolean(saved?.quiz_aprovado);

  return (
    <div className="rounded-xl border border-border bg-card p-4 sm:p-5 shadow-[var(--shadow-card)]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand">
          <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Quiz de Fixação (+25 XP)</span>
        </div>
        {passed && (
          <Badge variant="success" className="px-2.5 py-0.5 text-[11px]">
            Concluído ✓
          </Badge>
        )}
      </div>

      <p className="mt-2.5 text-sm font-medium leading-snug text-foreground">{question}</p>

      <div className="mt-3.5 space-y-2">
        {options.map((opt, idx) => {
          const isSelected = selected === idx;
          const isCorrect = idx === correctIndex;
          return (
            <motion.button
              key={opt}
              type="button"
              whileHover={{ scale: 1.005 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => handleSelect(idx)}
              className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-sm transition cursor-pointer ${
                isSelected
                  ? isCorrect
                    ? "border-success bg-success-soft text-success-soft-foreground font-medium"
                    : "border-danger bg-danger-soft text-danger-soft-foreground font-medium"
                  : "border-border bg-surface hover:bg-surface-hover text-foreground"
              }`}
            >
              <span className="leading-snug">{opt}</span>
              {isSelected &&
                (isCorrect ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0 text-danger" />
                ))}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
