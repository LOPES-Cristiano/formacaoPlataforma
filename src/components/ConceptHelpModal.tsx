"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, BookOpen, Code2, Cpu, ShieldCheck, Sparkles, X } from "lucide-react";
import type { ExerciseConcept, ExerciseGuide } from "@/lib/tracks";
import { MarkdownDoc } from "@/components/MarkdownDoc";
import { BenchFigure } from "@/components/iso/BenchFigure";
import {
  BOUNCY,
  BZ,
  LIVE_FIT,
  makeScene,
  sinkTo,
  type Group,
  type PartDef,
  type Scene,
} from "@/components/iso/kit/scene";
import s from "@/components/iso/IsoHome.module.css";

export interface ConceptHelpModalProps {
  open: boolean;
  onClose: () => void;
  concepts: ExerciseConcept[];
  initialConceptId: string | null;
  guide: ExerciseGuide | null;
  readmeConcept?: string;
  exerciseTitle: string;
}

/* ------------------------------------------------------------------ */
/* Mini-Bancada Didática de 3 Passos                                   */
/* 0: Analogia -> 1: Mecanismo -> 2: Aplicação Segura                  */
/* ------------------------------------------------------------------ */

const CONCEPT_STEPS = [
  { tag: "Analogia", label: "01 Analogia", summary: "Modelo mental concreto antes da sintaxe" },
  { tag: "Mecanismo", label: "02 Mecanismo", summary: "Como a instrução opera por dentro" },
  { tag: "Aplicação Segura", label: "03 Aplicação Segura", summary: "Uso limpo evitando armadilhas" },
] as const;

const CONCEPT_PARTS: PartDef[] = [
  // Passo 0: Analogia (Modelo Mental concreto)
  {
    id: "ana-tray",
    kind: "slab",
    tone: "base",
    r: 4,
    bevel: 0.8,
    ariaLabel: "Etapa 1: Analogia",
    enter: () => ({ h: 0 }),
  },
  {
    id: "ana-raw",
    kind: "slab",
    tone: "mid",
    r: 2.5,
    steps: 3,
    bevel: 0.6,
    label: "IDEIA",
    labelSize: 7.5,
    ariaLabel: "Ideia do mundo real",
    enter: sinkTo(BZ),
  },
  {
    id: "ana-model",
    kind: "slab",
    tone: "brand",
    r: 2.5,
    steps: 3,
    bevel: 0.7,
    hatch: true,
    label: "MODELO",
    labelSize: 7.2,
    spring: BOUNCY,
    ariaLabel: "Modelo mental estruturado",
    enter: (p) => ({ z: p.z + 44 }),
  },

  // Passo 1: Mecanismo (Motor de execução)
  {
    id: "mech-core",
    kind: "slab",
    tone: "ink",
    r: 6,
    bevel: 1.1,
    dots: { cols: 3, rows: 1, gap: 13, glow: true },
    ariaLabel: "Etapa 2: Mecanismo",
    enter: () => ({ h: 0 }),
  },
  {
    id: "mech-screen",
    kind: "slab",
    tone: "screen",
    r: 2.5,
    steps: 4,
    label: "FLUXO",
    labelSize: 7.5,
    ariaLabel: "Fluxo interno do conceito",
    enter: sinkTo(BZ),
  },
  ...[48, 34, 54].map(
    (_, k): PartDef => ({
      id: `mech-ln${k}`,
      kind: "slab",
      tone: k === 2 ? "ok" : k === 0 ? "brand" : "mid",
      r: 0.8,
      steps: 2,
      bias: 2,
      enter: () => ({ w: 0 }),
    }),
  ),

  // Passo 2: Aplicação Segura (Resultado validado + armadilha isolada)
  {
    id: "safe-out",
    kind: "slab",
    tone: "ok",
    r: 4,
    steps: 3,
    bevel: 0.8,
    hatch: true,
    label: "CÓDIGO OK",
    labelSize: 6.8,
    spring: BOUNCY,
    ariaLabel: "Etapa 3: Aplicação Segura",
    enter: (p) => ({ z: p.z + 42 }),
  },
  {
    id: "safe-seal",
    kind: "cyl",
    tone: "ok",
    steps: 28,
    bevel: 0.5,
    knurl: 18,
    glow: true,
    ariaLabel: "Selo de segurança",
    enter: sinkTo(BZ),
  },
  {
    id: "safe-trap",
    kind: "slab",
    tone: "warn",
    r: 2.5,
    steps: 3,
    bevel: 0.5,
    label: "ERRO",
    labelSize: 7,
    ariaLabel: "Armadilha comum isolada",
    enter: sinkTo(BZ),
  },
];

function analogyPose(): Group {
  return {
    "ana-tray": { x: 56, y: 48, w: 188, d: 106, z: BZ, h: 10 },
    "ana-raw": { x: 74, y: 68, w: 66, d: 66, z: BZ + 10, h: 16, delay: 60 },
    "ana-model": { x: 158, y: 64, w: 68, d: 72, z: BZ + 10, h: 28, delay: 180 },
  };
}

function mechanismPose(): Group {
  return {
    "ana-tray": { x: 24, y: 58, w: 78, d: 84, z: BZ, h: 8 },
    "ana-model": { x: 34, y: 72, w: 58, d: 56, z: BZ + 8, h: 20 },
    "mech-core": { x: 138, y: 40, w: 132, d: 112, z: BZ, h: 24, delay: 70 },
    "mech-screen": { x: 150, y: 52, w: 108, d: 88, z: BZ + 24, h: 1.4, delay: 130 },
    "mech-ln0": { x: 160, y: 68, w: 64, d: 5, z: BZ + 25.4, h: 1, delay: 220 },
    "mech-ln1": { x: 160, y: 86, w: 46, d: 5, z: BZ + 25.4, h: 1, delay: 300 },
    "mech-ln2": { x: 160, y: 104, w: 74, d: 5, z: BZ + 25.4, h: 1, delay: 380 },
  };
}

function safeApplicationPose(): Group {
  return {
    "mech-core": { x: 24, y: 48, w: 98, d: 92, z: BZ, h: 20 },
    "mech-screen": { x: 34, y: 58, w: 78, d: 72, z: BZ + 20, h: 1.2 },
    "mech-ln0": { x: 42, y: 72, w: 48, d: 4.5, z: BZ + 21.2, h: 0.9 },
    "mech-ln1": { x: 42, y: 88, w: 34, d: 4.5, z: BZ + 21.2, h: 0.9 },
    "mech-ln2": { x: 42, y: 104, w: 56, d: 4.5, z: BZ + 21.2, h: 0.9 },
    "safe-out": { x: 154, y: 44, w: 92, d: 76, z: BZ, h: 28, delay: 140 },
    "safe-seal": { x: 222, y: 50, w: 16, d: 16, z: BZ + 28, h: 5, g: 1, delay: 340 },
    "safe-trap": { x: 168, y: 136, w: 64, d: 38, z: BZ, h: 10, delay: 220 },
  };
}

const CONCEPT_PART_TO_STEP: Record<string, number> = {
  "ana-tray": 0,
  "ana-raw": 0,
  "ana-model": 0,
  "mech-core": 1,
  "mech-screen": 1,
  "safe-out": 2,
  "safe-seal": 2,
  "safe-trap": 2,
};

function createConceptScene(termLabel: string): Scene {
  const shortTerm = termLabel.length > 22 ? `${termLabel.slice(0, 20)}…` : termLabel;
  return makeScene({
    parts: CONCEPT_PARTS,
    fit: LIVE_FIT,
    height: 320,
    headroom: 38,
    poses: [analogyPose(), mechanismPose(), safeApplicationPose()],
    wires: [
      {
        id: "w-mech",
        points: [
          [102, 100, BZ + 0.6],
          [138, 100, BZ + 0.6],
        ],
        steps: [1],
        tone: "brand",
      },
      {
        id: "w-safe",
        points: [
          [122, 86, BZ + 0.6],
          [154, 86, BZ + 0.6],
        ],
        steps: [2],
        tone: "ok",
      },
    ],
    callouts: [
      { id: "c-ana", part: "ana-model", text: `analogia · ${shortTerm}`, tone: "brand", steps: [0], stem: 20 },
      { id: "c-mech", part: "mech-screen", text: "como opera na prática", tone: "brand", steps: [1], stem: 20 },
      { id: "c-safe", part: "safe-out", text: "uso seguro validado ✓", tone: "ok", steps: [2], stem: 20 },
      { id: "c-trap", part: "safe-trap", text: "armadilha isolada", tone: "warn", steps: [2], stem: 16 },
    ],
  });
}

/* ------------------------------------------------------------------ */
/* Componente ConceptHelpModal                                         */
/* ------------------------------------------------------------------ */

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
    initialConceptId ?? concepts[0]?.id ?? "mini-aula",
  );
  const [benchStep, setBenchStep] = useState<number>(0);

  useEffect(() => {
    if (!open) return;
    setBenchStep(0);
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
  const displayTitle = activeConcept
    ? activeConcept.term
    : guide?.conceptTitle ?? exerciseTitle;

  const conceptScene = useMemo(
    () => createConceptScene(displayTitle),
    [displayTitle],
  );

  function handleSelectTab(id: string) {
    setSelectedId(id);
    setBenchStep(0);
  }

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby={titleId}
      className="concept-dialog m-auto max-h-[86dvh] w-[min(94vw,44rem)] overflow-hidden rounded-2xl border border-border bg-transparent p-0 shadow-2xl"
    >
      <div
        className={`${s.root} !min-h-0 !flex-none overflow-hidden`}
        style={{ background: "var(--iso-paper)" }}
      >
        <div className="flex max-h-[86dvh] flex-col overflow-hidden">
          {/* Header */}
          <header
            className={`flex shrink-0 items-start justify-between gap-4 border-b ${s.line} px-5 py-4 sm:px-6`}
            style={{ background: "var(--iso-stage)" }}
          >
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className={s.pillBrand}>
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Explicar Conceito
                </span>
                {activeConcept && (
                  <span className={s.tag}>{activeConcept.category}</span>
                )}
              </div>

              <h1
                id={titleId}
                className="truncate text-lg font-extrabold tracking-tight sm:text-xl"
              >
                {displayTitle}
              </h1>

              {activeConcept && (
                <p className={`text-xs leading-relaxed ${s.muted}`}>
                  {activeConcept.shortMeaning}
                </p>
              )}
            </div>

            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Fechar guia de conceitos"
                className={`${s.iconBtn} cursor-pointer`}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </header>

          {/* Barra de Abas dos Conceitos */}
          {(concepts.length > 0 || hasMiniLesson) && (
            <nav
              aria-label="Conceitos relacionados"
              className={`no-scrollbar flex shrink-0 items-center gap-1 overflow-x-auto border-b ${s.line} px-5 py-2 sm:px-6`}
            >
              {concepts.map((concept) => {
                const isSelected = selectedId === concept.id;
                return (
                  <button
                    key={concept.id}
                    type="button"
                    onClick={() => handleSelectTab(concept.id)}
                    className={`${s.topnavItem} ${
                      isSelected ? s.topnavOn : ""
                    } shrink-0 whitespace-nowrap cursor-pointer`}
                  >
                    {concept.term}
                  </button>
                );
              })}
              {hasMiniLesson && (
                <button
                  type="button"
                  onClick={() => handleSelectTab("mini-aula")}
                  className={`${s.topnavItem} ${
                    selectedId === "mini-aula" ? s.topnavOn : ""
                  } shrink-0 whitespace-nowrap cursor-pointer`}
                >
                  Resumo do exercício
                </button>
              )}
            </nav>
          )}

          {/* Corpo Rolável: Mini-Palco 3D + Seções Didáticas */}
          <div className="thin-scrollbar flex-1 space-y-4 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5">
            {/* Mini-Palco Isométrico de 3 Passos */}
            <div className={`${s.stage} overflow-hidden`}>
              <div
                className={`flex flex-wrap items-center justify-between gap-2 border-b ${s.line} px-3.5 py-2`}
              >
                <span className={s.pill}>Modelo Visual 3D</span>
                <span className={`${s.mono} ${s.muted} text-[11px]`}>
                  {CONCEPT_STEPS[benchStep]?.summary}
                </span>
              </div>

              <div className="flex items-center justify-center px-3 py-1">
                <div className="w-full max-w-[235px]">
                  <BenchFigure
                    scene={conceptScene}
                    step={benchStep}
                    tilt
                    label={`Bancada didática do conceito ${displayTitle}: ${CONCEPT_STEPS[benchStep]?.label}`}
                    onPartClick={(partId) => {
                      const next = CONCEPT_PART_TO_STEP[partId];
                      if (next !== undefined) setBenchStep(next);
                    }}
                  />
                </div>
              </div>

              <ol
                className={`grid grid-cols-3 gap-2 border-t ${s.line} px-3.5 py-2`}
                aria-label="Passos didáticos do conceito"
              >
                {CONCEPT_STEPS.map((st, idx) => {
                  const active = benchStep === idx;
                  return (
                    <li key={st.tag}>
                      <button
                        type="button"
                        onClick={() => setBenchStep(idx)}
                        aria-current={active ? "step" : undefined}
                        className="w-full text-left cursor-pointer"
                      >
                        <div className={s.step}>
                          <div
                            className={s.stepFill}
                            style={{
                              transform:
                                idx <= benchStep ? "scaleX(1)" : "scaleX(0)",
                              background:
                                idx === 2 && active
                                  ? "var(--iso-ok-left)"
                                  : undefined,
                            }}
                          />
                        </div>
                        <span
                          className={`${s.mono} mt-1 block truncate text-[10px] font-bold uppercase tracking-[0.08em] ${
                            active ? "" : s.muted
                          }`}
                        >
                          {st.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Cards Estruturados do Conceito */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selectedId}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className="space-y-3.5"
              >
                {activeConcept ? (
                  <>
                    {/* 01 · Analogia e Propósito */}
                    <div
                      onClick={() => setBenchStep(0)}
                      className="grid gap-3 sm:grid-cols-2 cursor-pointer"
                    >
                      <section className={`${s.item} space-y-1.5`}>
                        <h2
                          className={`${s.mono} flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em]`}
                          style={{ color: "var(--iso-brand-left)" }}
                        >
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          01 · Analogia & Significado
                        </h2>
                        <div className={`text-xs leading-relaxed ${s.muted}`}>
                          <MarkdownDoc content={activeConcept.meaning} />
                        </div>
                      </section>

                      <section className={`${s.item} space-y-1.5`}>
                        <h2
                          className={`${s.mono} flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em]`}
                          style={{ color: "var(--iso-brand-left)" }}
                        >
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          Para que serve
                        </h2>
                        <div className={`text-xs leading-relaxed ${s.muted}`}>
                          <MarkdownDoc content={activeConcept.purpose} />
                        </div>
                      </section>
                    </div>

                    {/* 02 · Como Funciona (Mecanismo) */}
                    <section
                      onClick={() => setBenchStep(1)}
                      className={`${s.item} space-y-1.5 cursor-pointer`}
                    >
                      <h2
                        className={`${s.mono} flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em]`}
                        style={{ color: "var(--iso-brand-left)" }}
                      >
                        <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                        02 · Como Funciona
                      </h2>
                      <div className={`text-xs leading-relaxed ${s.muted}`}>
                        <MarkdownDoc content={activeConcept.howTo} />
                      </div>
                    </section>

                    {/* 03 · Exemplo Anotado */}
                    <section
                      onClick={() => setBenchStep(2)}
                      className={`${s.card} space-y-2 p-3.5 cursor-pointer`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h2
                          className={`${s.mono} flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em]`}
                          style={{ color: "var(--iso-ok-left)" }}
                        >
                          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                          03 · Exemplo Anotado
                        </h2>
                        <span className={s.pill}>Aplicação Segura</span>
                      </div>
                      <MarkdownDoc content={`\`\`\`\n${activeConcept.syntax}\n\`\`\``} />
                    </section>

                    {/* Armadilhas Comuns */}
                    <div
                      onClick={() => setBenchStep(2)}
                      className={`${s.note} flex items-start gap-2.5 px-3.5 py-3 text-xs cursor-pointer`}
                      style={{
                        borderLeftColor: "var(--iso-warn-left)",
                        background:
                          "color-mix(in oklab, var(--iso-warn-left) 9%, var(--iso-paper))",
                      }}
                    >
                      <AlertTriangle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: "var(--iso-warn-left)" }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0 leading-relaxed">
                        <strong style={{ color: "var(--iso-text)" }}>
                          Armadilha comum:{" "}
                        </strong>
                        <span className={s.muted}>
                          <MarkdownDoc content={activeConcept.tip} />
                        </span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="space-y-3.5">
                    {guide ? (
                      <>
                        <section
                          onClick={() => setBenchStep(1)}
                          className={`${s.item} space-y-1.5 cursor-pointer`}
                        >
                          <h2
                            className={`${s.mono} flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em]`}
                            style={{ color: "var(--iso-brand-left)" }}
                          >
                            <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                            Como funciona neste exercício
                          </h2>
                          <div className={`text-xs leading-relaxed ${s.muted}`}>
                            <MarkdownDoc content={guide.howItWorks} />
                          </div>
                        </section>

                        <section
                          onClick={() => setBenchStep(2)}
                          className={`${s.card} space-y-2 p-3.5 cursor-pointer`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h2
                              className={`${s.mono} flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em]`}
                              style={{ color: "var(--iso-ok-left)" }}
                            >
                              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                              Exemplo de sintaxe
                            </h2>
                            <span className={s.pill}>Referência</span>
                          </div>
                          <MarkdownDoc content={`\`\`\`\n${guide.syntaxExample}\n\`\`\``} />
                        </section>

                        <div
                          onClick={() => setBenchStep(2)}
                          className={`${s.note} flex items-start gap-2.5 px-3.5 py-3 text-xs cursor-pointer`}
                          style={{
                            borderLeftColor: "var(--iso-warn-left)",
                            background:
                              "color-mix(in oklab, var(--iso-warn-left) 9%, var(--iso-paper))",
                          }}
                        >
                          <AlertTriangle
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: "var(--iso-warn-left)" }}
                            aria-hidden="true"
                          />
                          <div className="min-w-0 leading-relaxed">
                            <strong style={{ color: "var(--iso-text)" }}>
                              Armadilha comum:{" "}
                            </strong>
                            <span className={s.muted}>
                              <MarkdownDoc content={guide.commonMistake} />
                            </span>
                          </div>
                        </div>
                      </>
                    ) : readmeConcept ? (
                      <section className={`${s.item} space-y-1.5`}>
                        <h2
                          className={`${s.mono} text-[10.5px] font-bold uppercase tracking-[0.1em]`}
                          style={{ color: "var(--iso-brand-left)" }}
                        >
                          Conceito deste exercício
                        </h2>
                        <div className={`text-xs leading-relaxed ${s.muted}`}>
                          <MarkdownDoc content={readmeConcept} />
                        </div>
                      </section>
                    ) : null}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Rodapé */}
          <footer
            className={`flex shrink-0 items-center justify-between gap-2 border-t ${s.line} px-5 py-3 text-[11px] sm:px-6`}
            style={{ background: "var(--iso-stage)" }}
          >
            <span className={s.muted}>
              Pressione <kbd className={s.kbd}>Esc</kbd> para fechar
            </span>
            <form method="dialog">
              <button
                type="submit"
                className={`${s.btnBrand} !px-3.5 !py-1.5 !text-xs cursor-pointer`}
              >
                Voltar ao código
              </button>
            </form>
          </footer>
        </div>
      </div>
    </dialog>
  );
}
