"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, X } from "lucide-react";
import type { ExerciseConcept, ExerciseGuide } from "@/lib/tracks";
import { MarkdownDoc } from "@/components/MarkdownDoc";

interface ConceptHelpModalProps {
  open: boolean;
  onClose: () => void;
  concepts: ExerciseConcept[];
  initialConceptId: string | null;
  guide: ExerciseGuide | null;
  readmeConcept?: string;
  exerciseTitle: string;
}

export function ConceptHelpModal({
  open,
  onClose,
  concepts,
  initialConceptId,
  guide,
  readmeConcept,
  exerciseTitle,
}: ConceptHelpModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [selectedId, setSelectedId] = useState<string>(
    initialConceptId ?? concepts[0]?.id ?? "mini-aula"
  );

  useEffect(() => {
    if (!open) return;
    if (initialConceptId) {
      setSelectedId(initialConceptId);
    } else if (concepts.length > 0) {
      setSelectedId(concepts[0].id);
    } else {
      setSelectedId("mini-aula");
    }
  }, [open, initialConceptId, concepts]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    function handleClose() {
      dialog!.returnValue = "";
      onClose();
    }

    dialog.addEventListener("close", handleClose);

    const supportsClosedBy =
      typeof HTMLDialogElement !== "undefined" &&
      "closedBy" in HTMLDialogElement.prototype;

    if (!supportsClosedBy) {
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };

      let pressedOutside = false;
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e) && dialog.open) {
          dialog.close();
        }
        pressedOutside = false;
      };

      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);

      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, [onClose]);

  const activeConcept = concepts.find((c) => c.id === selectedId) ?? null;
  const hasMiniLesson = Boolean(guide || readmeConcept);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby={titleId}
      className="concept-dialog m-auto w-[min(92vw,38rem)] max-h-[82dvh] overflow-hidden rounded-2xl border border-border bg-surface p-0 text-foreground shadow-2xl"
    >
      <div className="flex max-h-[82dvh] flex-col overflow-hidden">
        {/* Clean Header */}
        <header className="flex items-start justify-between gap-4 px-6 pt-5 pb-3 shrink-0">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2">
              <h1 id={titleId} className="truncate text-lg font-bold tracking-tight text-foreground">
                {activeConcept ? activeConcept.term : guide?.conceptTitle ?? exerciseTitle}
              </h1>
              {activeConcept && (
                <span className="shrink-0 rounded-md bg-surface-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                  {activeConcept.category}
                </span>
              )}
            </div>
            {activeConcept && (
              <p className="text-xs text-muted-foreground leading-relaxed">
                {activeConcept.shortMeaning}
              </p>
            )}
          </div>

          <form method="dialog">
            <button
              type="submit"
              autoFocus
              aria-label="Fechar guia de conceitos"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-surface-hover hover:text-foreground transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </header>

        {/* Clean Tab Bar (no thick scrollbar) */}
        {(concepts.length > 0 || hasMiniLesson) && (
          <nav
            aria-label="Conceitos relacionados"
            className="no-scrollbar flex items-center gap-1 overflow-x-auto border-b border-border/80 px-6 pb-3 shrink-0"
          >
            {concepts.map((concept) => {
              const isSelected = selectedId === concept.id;
              return (
                <button
                  key={concept.id}
                  type="button"
                  onClick={() => setSelectedId(concept.id)}
                  className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-brand-soft text-brand-soft-foreground font-semibold"
                      : "text-muted-foreground hover:bg-surface-hover hover:text-foreground"
                  }`}
                >
                  {concept.term}
                </button>
              );
            })}
            {hasMiniLesson && (
              <button
                type="button"
                onClick={() => setSelectedId("mini-aula")}
                className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  selectedId === "mini-aula"
                    ? "bg-brand-soft text-brand-soft-foreground font-semibold"
                    : "text-muted-foreground hover:bg-surface-hover hover:text-foreground"
                }`}
              >
                Resumo do exercício
              </button>
            )}
          </nav>
        )}

        {/* Single Scrollable Editorial Body */}
        <div className="thin-scrollbar flex-1 overflow-y-auto px-6 py-5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selectedId}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.14, ease: "easeOut" }}
              className="space-y-5"
            >
              {activeConcept ? (
                <>
                  {/* Borderless 2-column definition */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <section className="space-y-1">
                      <h2 className="text-xs font-semibold text-foreground">
                        O que significa
                      </h2>
                      <div className="text-xs leading-relaxed text-muted-foreground">
                        <MarkdownDoc content={activeConcept.meaning} />
                      </div>
                    </section>

                    <section className="space-y-1">
                      <h2 className="text-xs font-semibold text-foreground">
                        Para que serve
                      </h2>
                      <div className="text-xs leading-relaxed text-muted-foreground">
                        <MarkdownDoc content={activeConcept.purpose} />
                      </div>
                    </section>
                  </div>

                  {/* How to use */}
                  <section className="space-y-1 border-t border-border/60 pt-4">
                    <h2 className="text-xs font-semibold text-foreground">Como usar</h2>
                    <div className="text-xs leading-relaxed text-muted-foreground">
                      <MarkdownDoc content={activeConcept.howTo} />
                    </div>
                  </section>

                  {/* Syntax & Example (the single focal code surface) */}
                  <section className="space-y-1.5">
                    <h2 className="text-xs font-semibold text-foreground">Exemplo</h2>
                    <MarkdownDoc content={`\`\`\`\n${activeConcept.syntax}\n\`\`\``} />
                  </section>

                  {/* Subtle left-accent tip */}
                  <div className="flex items-start gap-2.5 border-l-2 border-amber-500/70 pl-3 py-0.5 text-xs">
                    <AlertTriangle
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 leading-relaxed text-muted-foreground">
                      <span className="font-semibold text-foreground">Cuidado comum: </span>
                      <MarkdownDoc content={activeConcept.tip} />
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-5">
                  {guide ? (
                    <>
                      <section className="space-y-1.5">
                        <h2 className="text-xs font-semibold text-foreground">
                          Como funciona neste exercício
                        </h2>
                        <div className="text-xs leading-relaxed text-muted-foreground">
                          <MarkdownDoc content={guide.howItWorks} />
                        </div>
                      </section>

                      <section className="space-y-1.5">
                        <h2 className="text-xs font-semibold text-foreground">
                          Exemplo de sintaxe
                        </h2>
                        <MarkdownDoc content={`\`\`\`\n${guide.syntaxExample}\n\`\`\``} />
                      </section>

                      <div className="flex items-start gap-2.5 border-l-2 border-amber-500/70 pl-3 py-0.5 text-xs">
                        <AlertTriangle
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500"
                          aria-hidden="true"
                        />
                        <div className="min-w-0 leading-relaxed text-muted-foreground">
                          <span className="font-semibold text-foreground">Atenção: </span>
                          <MarkdownDoc content={guide.commonMistake} />
                        </div>
                      </div>
                    </>
                  ) : readmeConcept ? (
                    <section className="space-y-1.5">
                      <h2 className="text-xs font-semibold text-foreground">
                        Conceito deste exercício
                      </h2>
                      <div className="text-xs leading-relaxed text-muted-foreground">
                        <MarkdownDoc content={readmeConcept} />
                      </div>
                    </section>
                  ) : null}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Minimal Footer */}
        <footer className="flex items-center justify-between gap-2 border-t border-border/70 px-6 py-3 text-[11px] text-muted-foreground shrink-0">
          <span>
            Pressione <kbd className="rounded border border-border bg-surface-muted px-1 py-0.5 font-mono text-[10px]">Esc</kbd> para fechar
          </span>
          <form method="dialog">
            <button
              type="submit"
              className="rounded-lg bg-brand px-3.5 py-1.5 text-xs font-semibold text-brand-foreground hover:bg-brand-hover transition-colors cursor-pointer"
            >
              Voltar ao código
            </button>
          </form>
        </footer>
      </div>
    </dialog>
  );
}
