"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, XCircle } from "lucide-react";

interface QuizCardProps {
  question: string;
  options: string[];
  correctIndex: number;
  trilhaSlug?: string;
  exercicioSlug?: string;
}

export function QuizCard({
  question,
  options,
  correctIndex,
  trilhaSlug,
  exercicioSlug,
}: QuizCardProps) {
  const [selected, setSelected] = useState<number | null>(null);

  function handleSelect(idx: number) {
    setSelected(idx);
    if (idx === correctIndex && trilhaSlug && exercicioSlug) {
      fetch("/api/progresso", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          trilha_slug: trilhaSlug,
          exercicio_slug: exercicioSlug,
          quiz_aprovado: true,
          concluir: true,
        }),
      }).catch(() => {});
    }
  }

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
        Quiz Rápido (+10 XP)
      </p>
      <p className="mt-2 text-sm font-medium text-zinc-100">{question}</p>
      <div className="mt-3 space-y-2">
        {options.map((opt, idx) => {
          const isSelected = selected === idx;
          const isCorrect = idx === correctIndex;
          return (
            <motion.button
              key={opt}
              type="button"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => handleSelect(idx)}
              className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition ${
                isSelected
                  ? isCorrect
                    ? "border-indigo-500 bg-indigo-500/10 text-indigo-300"
                    : "border-red-500 bg-red-500/10 text-red-300"
                  : "border-zinc-800 bg-zinc-950/60 text-zinc-300 hover:border-zinc-700"
              }`}
            >
              <span>{opt}</span>
              {isSelected &&
                (isCorrect ? (
                  <CheckCircle2 className="h-4 w-4 text-indigo-400" />
                ) : (
                  <XCircle className="h-4 w-4 text-red-400" />
                ))}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
