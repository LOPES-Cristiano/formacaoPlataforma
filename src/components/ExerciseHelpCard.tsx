"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  Eye,
  EyeOff,
  Lightbulb,
} from "lucide-react";
import type { ExerciseGuide } from "@/lib/tracks";
import { MarkdownDoc } from "@/components/MarkdownDoc";
import s from "@/components/iso/IsoHome.module.css";

const HINT_LABELS = [
  "Dica 1 · Por onde começar",
  "Dica 2 · Montando a lógica",
  "Dica 3 · Detalhe final",
] as const;

export function ExerciseHelpCard({
  guide,
  readmeHint,
  exerciseKey,
  onOpenConceptsModal,
}: {
  guide: ExerciseGuide | null;
  readmeHint?: string;
  exerciseKey: string;
  onOpenConceptsModal?: () => void;
}) {
  const [revealedCount, setRevealedCount] = useState(0);

  // Reseta o nível de dicas ao trocar de exercício
  useEffect(() => {
    setRevealedCount(0);
  }, [exerciseKey]);

  const hints: string[] = guide
    ? guide.hints
    : readmeHint
      ? [readmeHint]
      : [];

  if (hints.length === 0 && !guide?.commonMistake) {
    return null;
  }

  return (
    <div
      className={s.root}
      style={{ minHeight: "auto", flex: "none", background: "transparent" }}
    >
      <div className={`${s.card} p-4 space-y-3.5`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px]"
              style={{
                background:
                  "color-mix(in oklab, var(--iso-warn-left) 14%, var(--iso-paper))",
                border:
                  "1px solid color-mix(in oklab, var(--iso-warn-left) 35%, var(--iso-line))",
                color: "var(--iso-warn-left)",
              }}
            >
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p
                className={`${s.mono} text-[10.5px] font-bold uppercase tracking-[0.1em]`}
                style={{ color: "var(--iso-warn-left)" }}
              >
                3. Apoio & Dicas Progressivas
              </p>
              <p className={`${s.muted} text-xs`}>
                Tente primeiro; se travar, revele uma dica por vez.
              </p>
            </div>
          </div>

          {hints.length > 0 && (
            <span
              className={`${revealedCount > 0 ? s.pillBrand : s.pill} tabular-nums`}
            >
              {revealedCount}/{hints.length} {hints.length === 1 ? "dica" : "dicas"}
            </span>
          )}
        </div>

        {/* Dicas Progressivas sob demanda */}
        {hints.length > 0 && (
          <div className="space-y-2">
            {revealedCount > 0 && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setRevealedCount(0)}
                  className={`${s.mono} ${s.muted} inline-flex items-center gap-1 text-[11px] font-semibold hover:underline cursor-pointer`}
                >
                  <EyeOff className="h-3 w-3" aria-hidden="true" />
                  <span>Ocultar dicas</span>
                </button>
              </div>
            )}

            {revealedCount > 0 && (
              <div className="space-y-2">
                {hints.slice(0, revealedCount).map((hint, idx) => (
                  <div
                    key={idx}
                    className={`${s.note} ${s.fadeIn} px-3.5 py-2.5 space-y-1`}
                  >
                    <p
                      className={`${s.mono} text-[10px] font-bold uppercase tracking-[0.1em]`}
                      style={{ color: "var(--iso-brand-left)" }}
                    >
                      {hints.length === 1
                        ? "Dica do exercício"
                        : HINT_LABELS[idx] ?? `Dica ${idx + 1}`}
                    </p>
                    <div className="text-xs leading-relaxed">
                      <MarkdownDoc content={hint} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {revealedCount < hints.length && (
              <button
                type="button"
                onClick={() =>
                  setRevealedCount((prev) => Math.min(hints.length, prev + 1))
                }
                className={`${s.btn} w-full cursor-pointer text-xs`}
                style={{
                  padding: "0.5rem 0.85rem",
                  borderStyle: "dashed",
                  borderColor:
                    "color-mix(in oklab, var(--brand) 42%, var(--iso-line))",
                  background:
                    "color-mix(in oklab, var(--brand) 8%, var(--iso-paper))",
                  color: "var(--iso-brand-left)",
                }}
              >
                <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  Revelar{" "}
                  {hints.length === 1
                    ? "dica do exercício"
                    : HINT_LABELS[revealedCount] ?? `Dica ${revealedCount + 1}`}
                </span>
              </button>
            )}
          </div>
        )}

        {/* Armadilha Comum */}
        {guide?.commonMistake && (
          <div
            className="flex items-start gap-2.5 px-3.5 py-2.5 text-xs"
            style={{
              borderLeft: "3px solid var(--iso-warn-left)",
              background:
                "color-mix(in oklab, var(--iso-warn-left) 9%, var(--iso-paper))",
              borderRadius: "0 10px 10px 0",
            }}
          >
            <AlertTriangle
              className="mt-0.5 h-3.5 w-3.5 shrink-0"
              style={{ color: "var(--iso-warn-left)" }}
              aria-hidden="true"
            />
            <div className="min-w-0 space-y-0.5 leading-relaxed">
              <p
                className={`${s.mono} text-[10px] font-bold uppercase tracking-[0.1em]`}
                style={{ color: "var(--iso-warn-left)" }}
              >
                Atenção · Pegadinha Comum
              </p>
              <div className="text-xs leading-relaxed">
                <MarkdownDoc content={guide.commonMistake} />
              </div>
            </div>
          </div>
        )}

        {onOpenConceptsModal && (
          <button
            type="button"
            onClick={onOpenConceptsModal}
            className={`${s.btn} w-full cursor-pointer text-xs`}
            style={{ padding: "0.48rem 0.85rem" }}
          >
            <BookOpen
              className="h-3.5 w-3.5 shrink-0"
              style={{ color: "var(--iso-brand-left)" }}
              aria-hidden="true"
            />
            <span>Revisar sintaxe e significado dos comandos</span>
          </button>
        )}
      </div>
    </div>
  );
}
