"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  Eye,
  Lightbulb,
} from "lucide-react";
import { Badge, Card } from "lopes-ui";
import type { ExerciseGuide } from "@/lib/tracks";
import { MarkdownDoc } from "@/components/MarkdownDoc";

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
    <Card variant="default" radius="xl" className="p-4 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/12 text-amber-600 dark:text-amber-400 border border-amber-500/25">
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              3. Apoio & Dicas Progressivas
            </p>
            <p className="text-xs text-muted-foreground">
              Tente primeiro; se travar, revele uma dica por vez.
            </p>
          </div>
        </div>
        {hints.length > 0 && (
          <Badge variant="neutral" className="px-2 py-0.5 text-[10px] tabular-nums">
            {revealedCount}/{hints.length} {hints.length === 1 ? "dica" : "dicas"}
          </Badge>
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
                className="text-[11px] font-medium text-muted-foreground hover:text-foreground transition cursor-pointer"
              >
                Ocultar dicas
              </button>
            </div>
          )}

          {revealedCount > 0 && (
            <div className="space-y-2">
              {hints.slice(0, revealedCount).map((hint, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-amber-500/30 bg-amber-500/8 px-3 py-2.5 space-y-1"
                >
                  <p className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                    {hints.length === 1 ? "Dica do exercício" : HINT_LABELS[idx] ?? `Dica ${idx + 1}`}
                  </p>
                  <div className="text-xs leading-relaxed text-foreground">
                    <MarkdownDoc content={hint} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {revealedCount < hints.length && (
            <button
              type="button"
              onClick={() => setRevealedCount((prev) => Math.min(hints.length, prev + 1))}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-brand-border bg-brand-soft/30 px-3 py-2 text-xs font-semibold text-brand hover:bg-brand-soft/60 transition cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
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
        <div className="flex items-start gap-2 rounded-lg border border-border bg-surface-muted/50 px-3 py-2 text-xs text-muted-foreground">
          <AlertTriangle
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500"
            aria-hidden="true"
          />
          <div className="min-w-0 leading-relaxed">
            <span className="font-semibold text-foreground">Atenção: </span>
            <span className="inline">
              <MarkdownDoc content={guide.commonMistake} />
            </span>
          </div>
        </div>
      )}

      {onOpenConceptsModal && (
        <button
          type="button"
          onClick={onOpenConceptsModal}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-surface-hover hover:text-foreground transition cursor-pointer"
        >
          <BookOpen className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
          <span>Revisar sintaxe e significado dos comandos</span>
        </button>
      )}
    </Card>
  );
}
