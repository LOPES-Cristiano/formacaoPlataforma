"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  XCircle,
  Zap,
} from "lucide-react";
import { usePlatform } from "@/context/PlatformContext";
import { INTRO_LESSONS, type IntroLessonConfig } from "@/lib/intro-lessons";
import { BenchFigure } from "./BenchFigure";
import { createLessonScene, emptyLive, stepCount, type LessonLive } from "./lesson-scene";
import s from "./IsoHome.module.css";

const BASE = "/trilha/introducao";
const LESSONS = Object.values(INTRO_LESSONS);
const MODULES = [1, 2, 3, 4].map((n) => ({
  n,
  title: LESSONS.find((l) => l.moduleNumber === n)?.moduleTitle.replace(/^Módulo \d+ — /, "") ?? "",
  lessons: LESSONS.filter((l) => l.moduleNumber === n),
}));

export const KIND_LABEL: Record<string, string> = {
  classify: "Classificar",
  "memory-sim": "Simulador de memória",
  "http-sim": "Simulador HTTP",
  "algorithm-builder": "Montar algoritmo",
};

/* ------------------------------------------------------------------ */
/* Estado local da atividade                                           */
/* ------------------------------------------------------------------ */

interface Local {
  checked: boolean;
  memAnswer: number | null;
  httpAnswers: Record<string, number>;
  deskAnswers: Record<string, boolean>;
  orderError: string | null;
}
const emptyLocal = (): Local => ({
  checked: false,
  memAnswer: null,
  httpAnswers: {},
  deskAnswers: {},
  orderError: null,
});

function isComplete(l: IntroLessonConfig, live: LessonLive, loc: Local): boolean {
  if (l.activityKind === "classify" && l.classify)
    return loc.checked && l.classify.items.every((it) => live.selections[it.id] === it.correctCategoryId);
  if (l.activityKind === "memory-sim" && l.memorySim) return loc.memAnswer === l.memorySim.powerLossCorrectIndex;
  if (l.activityKind === "http-sim" && l.httpSim)
    return l.httpSim.endpoints.every((e) => live.fired[e.id] && loc.httpAnswers[e.id] === e.correctOptionIndex);
  if (l.activityKind === "algorithm-builder" && l.algorithmBuilder) {
    const tests = l.algorithmBuilder.deskTests;
    return live.verified && tests.every((t) => loc.deskAnswers[t.id] === t.expectedDiscountApplied);
  }
  return false;
}

export interface LessonScreenProps {
  lesson: IntroLessonConfig;
  embedded?: boolean;
}

/* ------------------------------------------------------------------ */

export function LessonScreen({ lesson, embedded = false }: LessonScreenProps) {
  const { getExerciseProgress, saveExerciseProgress, isBookmarked, toggleBookmark } = usePlatform();
  const done = useCallback(
    (slug: string) => getExerciseProgress("introducao", slug)?.situacao === "concluido",
    [getExerciseProgress],
  );

  const alreadyCompleted = done(lesson.slug);
  const bookmarked = isBookmarked("introducao", lesson.slug);

  const total = stepCount(lesson);
  const last = total - 1;

  const [step, setStep] = useState(0);
  const [live, setLive] = useState<LessonLive>(() => emptyLive(lesson));
  const [loc, setLoc] = useState<Local>(emptyLocal);
  const [awardedXpNow, setAwardedXpNow] = useState(false);
  const savedForSlugRef = useRef<string | null>(null);

  useEffect(() => {
    setStep(0);
    setLive(emptyLive(lesson));
    setLoc(emptyLocal());
    setAwardedXpNow(false);
    savedForSlugRef.current = null;
  }, [lesson]);

  const scene = useMemo(() => createLessonScene(lesson, live), [lesson, live]);
  const complete = isComplete(lesson, live, loc);
  const patchLive = useCallback((p: Partial<LessonLive>) => setLive((v) => ({ ...v, ...p })), []);
  const patchLoc = useCallback((p: Partial<Local>) => setLoc((v) => ({ ...v, ...p })), []);

  useEffect(() => {
    if (!complete) return;
    if (alreadyCompleted || savedForSlugRef.current === lesson.slug) return;
    savedForSlugRef.current = lesson.slug;
    setAwardedXpNow(true);
    void saveExerciseProgress({
      trilhaSlug: "introducao",
      exercicioSlug: lesson.slug,
      exercicioTitulo: lesson.title,
      quizAprovado: true,
      concluir: true,
    });
  }, [alreadyCompleted, complete, lesson.slug, lesson.title, saveExerciseProgress]);

  const go = useCallback((n: number) => setStep(Math.max(0, Math.min(last, n))), [last]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /INPUT|TEXTAREA|SELECT|BUTTON/.test(el.tagName))) return;
      if (e.key === "ArrowRight") go(step + 1);
      else if (e.key === "ArrowLeft") go(step - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, step]);

  const idx = LESSONS.findIndex((l) => l.slug === lesson.slug);
  const prev = LESSONS[idx - 1];
  const next = LESSONS[idx + 1];
  const mod = MODULES.find((m) => m.n === lesson.moduleNumber)!;

  const stepTag = (i: number) => (i === 0 ? "Analogia" : i === last ? "Atividade" : `Conceito ${i}`);
  const heading =
    step === 0 ? lesson.analogyTitle.replace(/^Analogia:\s*/i, "") : step === last ? lesson.activityTitle : `Ponto-chave ${step}`;
  const body = step === 0 ? lesson.analogyText : step === last ? lesson.activityPrompt : lesson.keyTakeaways[step - 1]!;
  const lessonDone = alreadyCompleted || awardedXpNow;

  return (
    <div className={s.root} data-embedded={embedded ? "" : undefined}>
      <div className="flex w-full flex-1 flex-col px-3 py-3 sm:px-4">
        <div className="grid flex-1 grid-cols-[minmax(0,1fr)] gap-4 xl:h-[calc(100dvh-5rem)] xl:min-h-[560px] xl:grid-rows-[minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)_430px]">
          {/* ---------- Curso (sumário) ---------- */}
          <aside className={`${s.card} order-3 min-w-0 p-3 xl:order-1 xl:min-h-0 xl:overflow-y-auto`}>
            <div className="flex items-center justify-between gap-2 px-2 pb-2 pt-1">
              <Link href={BASE} className={`${s.pill} hover:opacity-85 transition`} title="Voltar para visão geral da trilha">
                <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                Curso
              </Link>
              <span className={`${s.mono} ${s.muted} text-[11px]`}>
                {LESSONS.filter((l) => done(l.slug)).length} / {LESSONS.length}
              </span>
            </div>
            <div className="space-y-3">
              {MODULES.map((m) => (
                <div key={m.n}>
                  <p className={`${s.mono} ${s.muted} px-2 pb-1 text-[10.5px] font-bold uppercase leading-snug tracking-[0.1em]`}>
                    {m.n}. {m.title}
                  </p>
                  <ul className="space-y-0.5">
                    {m.lessons.map((l) => {
                      const on = l.slug === lesson.slug;
                      return (
                        <li key={l.slug}>
                          <Link href={`${BASE}/${l.slug}`} className={`${s.navItem} ${on ? s.navItemOn : ""}`} aria-current={on ? "page" : undefined}>
                            <span className={`${s.navDot} ${done(l.slug) ? s.navDotDone : ""}`} aria-hidden="true">
                              {done(l.slug) ? <Check className="h-2.5 w-2.5" /> : null}
                            </span>
                            <span className="min-w-0 flex-1 truncate">{l.title}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </aside>

          {/* ---------- Palco ---------- */}
          <div className={`${s.stage} order-1 flex min-w-0 flex-col overflow-hidden xl:order-2 xl:min-h-0`}>
            <div className={`flex flex-wrap items-center justify-between gap-3 border-b ${s.line} px-4 py-3`}>
              <div className="flex min-w-0 items-center gap-2">
                <span className={s.pillBrand}>Módulo {mod.n}</span>
                <span className={`${s.mono} ${s.muted} hidden truncate text-xs sm:inline`}>{mod.title}</span>
              </div>
              <div className="flex items-center gap-2">
                {lessonDone ? (
                  <span className={s.pill} style={{ color: "var(--iso-ok-left)", borderColor: "color-mix(in oklab, var(--iso-ok-left) 40%, var(--iso-line))" }}>
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    Aula concluída ✓
                  </span>
                ) : null}
                <span className={`${s.mono} ${s.muted} text-xs`}>
                  Passo {step + 1} de {total}
                </span>
                <button
                  type="button"
                  onClick={() => toggleBookmark("introducao", lesson.slug, lesson.title)}
                  aria-pressed={bookmarked}
                  aria-label={bookmarked ? "Remover aula dos favoritos" : "Favoritar aula para revisão"}
                  title={bookmarked ? "Salva nos favoritos" : "Favoritar aula"}
                  className={s.iconBtn}
                  style={
                    bookmarked
                      ? {
                          color: "var(--iso-warn-left)",
                          borderColor: "color-mix(in oklab, var(--iso-warn-left) 55%, var(--iso-line))",
                          background: "color-mix(in oklab, var(--iso-warn-left) 12%, var(--iso-paper))",
                        }
                      : undefined
                  }
                >
                  <Bookmark className={`h-4 w-4 ${bookmarked ? "fill-current" : ""}`} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative flex flex-1 items-center justify-center px-2 py-4">
              <BenchFigure
                key={lesson.slug}
                scene={scene}
                step={step}
                className=""
                label={`Bancada isométrica, passo ${step + 1}: ${heading}`}
              />
            </div>

            <ol className={`grid gap-2 border-t ${s.line} px-4 py-3`} style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}>
              {Array.from({ length: total }).map((_, i) => (
                <li key={i}>
                  <button type="button" onClick={() => go(i)} className="w-full text-left" aria-current={i === step ? "step" : undefined}>
                    <div className={s.step}>
                      <div
                        className={s.stepFill}
                        style={{
                          transform: i <= step ? "scaleX(1)" : "scaleX(0)",
                          transition: "transform 0.4s cubic-bezier(0.23,1,0.32,1)",
                        }}
                      />
                    </div>
                    <span className={`${s.mono} mt-1.5 block truncate text-[10.5px] font-bold uppercase tracking-[0.1em] ${i === step ? "" : s.muted}`}>
                      {String(i + 1).padStart(2, "0")} {stepTag(i)}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          {/* ---------- Inspetor ---------- */}
          <aside className="order-2 flex min-w-0 flex-col gap-3 xl:order-3 xl:min-h-0">
            <div key={step} className={`${s.card} ${s.fadeIn} flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-5`}>
              <div className="flex items-center justify-between gap-2">
                <span className={`${s.mono} ${s.muted} text-[11px] font-bold tracking-[0.12em]`}>
                  PASSO {step + 1} / {total}
                </span>
                <span className={s.pillBrand}>{stepTag(step)}</span>
              </div>
              <h2 className="text-2xl font-extrabold leading-tight tracking-tight">{heading}</h2>

              {step !== last ? (
                <>
                  <p className={`${s.muted} text-[15px] leading-relaxed`}>{body}</p>
                  {step === 0 ? (
                    <div className={`${s.note} px-3.5 py-3`}>
                      <p className={`${s.mono} text-[10.5px] font-bold uppercase tracking-[0.12em]`} style={{ color: "var(--iso-brand-left)" }}>
                        Repare
                      </p>
                      <p className="mt-1 text-sm leading-relaxed">A cena ao lado muda a cada passo. Use as setas do teclado para avançar.</p>
                    </div>
                  ) : null}
                </>
              ) : (
                <>
                  <p className={`${s.muted} text-sm leading-relaxed`}>{body}</p>
                  <ActivityPanel lesson={lesson} live={live} loc={loc} patchLive={patchLive} patchLoc={patchLoc} setLoc={setLoc} />
                  {complete ? (
                    <div className={s.good} role="status">
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {awardedXpNow ? "Atividade concluída! +25 XP salvos no seu perfil ✓" : "Aula concluída ✓"}
                      </span>
                    </div>
                  ) : null}
                </>
              )}

              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {step === 0 && prev ? (
                  <Link href={`${BASE}/${prev.slug}`} className={s.btn}>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Aula anterior
                  </Link>
                ) : (
                  <button type="button" className={s.btn} onClick={() => go(step - 1)} disabled={step === 0}>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Voltar
                  </button>
                )}
                {step < last ? (
                  <button type="button" className={`${s.btnBrand} min-w-0 flex-1`} onClick={() => go(step + 1)}>
                    <span className="truncate">{step + 1 === last ? "Ir para a atividade" : `Próximo: ${stepTag(step + 1)}`}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                ) : next ? (
                  <Link href={`${BASE}/${next.slug}`} className={`${s.btnBrand} min-w-0 flex-1`}>
                    <span className="truncate">Próxima aula: {next.title}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                ) : (
                  <Link href={BASE} className={`${s.btnBrand} min-w-0 flex-1`}>
                    Voltar à trilha
                  </Link>
                )}
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className={`${s.muted} flex flex-wrap items-center gap-1.5 text-xs`}>
                <kbd className={s.kbd}>←</kbd>
                <kbd className={s.kbd}>→</kbd> passo
              </p>
              <button
                type="button"
                onClick={() => toggleBookmark("introducao", lesson.slug, lesson.title)}
                className={`${s.mono} inline-flex items-center gap-1.5 text-xs font-semibold transition hover:opacity-85`}
                style={{ color: bookmarked ? "var(--iso-warn-left)" : "var(--iso-text-muted)" }}
              >
                <Bookmark className={`h-3.5 w-3.5 ${bookmarked ? "fill-current" : ""}`} aria-hidden="true" />
                {bookmarked ? "Favoritada" : "Favoritar aula"}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Atividades                                                          */
/* ------------------------------------------------------------------ */

function Feedback({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  const Icon = ok ? CheckCircle2 : XCircle;
  return (
    <div className={ok ? s.good : s.bad} role="status">
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

function ActivityPanel({
  lesson,
  live,
  loc,
  patchLive,
  patchLoc,
  setLoc,
}: {
  lesson: IntroLessonConfig;
  live: LessonLive;
  loc: Local;
  patchLive: (p: Partial<LessonLive>) => void;
  patchLoc: (p: Partial<Local>) => void;
  setLoc: React.Dispatch<React.SetStateAction<Local>>;
}) {
  /* ---- classificar ---- */
  if (lesson.activityKind === "classify" && lesson.classify) {
    const { categories, items } = lesson.classify;
    const all = items.every((it) => live.selections[it.id]);
    return (
      <div className="space-y-3">
        {items.map((it, i) => {
          const sel = live.selections[it.id];
          const ok = sel === it.correctCategoryId;
          return (
            <div key={it.id} className={`${s.item} space-y-2.5`}>
              <p className="text-[13px] font-medium leading-snug">
                <span className={s.mono} style={{ color: "var(--iso-brand-left)" }}>
                  {i + 1}.
                </span>{" "}
                {it.text}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`${s.opt} ${sel === c.id ? s.optOn : ""}`}
                    aria-pressed={sel === c.id}
                    onClick={() => {
                      patchLive({ selections: { ...live.selections, [it.id]: c.id } });
                      patchLoc({ checked: false });
                    }}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              {loc.checked && sel ? <Feedback ok={ok}>{ok ? `Correto! ${it.explanation}` : "Quase lá! Releia a analogia e tente outra categoria."}</Feedback> : null}
            </div>
          );
        })}
        <div className="flex flex-wrap gap-2">
          <button type="button" className={s.btnBrand} disabled={!all} onClick={() => patchLoc({ checked: true })}>
            Verificar respostas
          </button>
          <button
            type="button"
            className={s.btn}
            onClick={() => {
              patchLive({ selections: {} });
              patchLoc({ checked: false });
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Limpar
          </button>
        </div>
      </div>
    );
  }

  /* ---- memória ---- */
  if (lesson.activityKind === "memory-sim" && lesson.memorySim) {
    const m = lesson.memorySim;
    const cur = m.steps[Math.min(live.memStep, m.steps.length - 1)]!;
    const lastMem = live.memStep >= m.steps.length - 1;
    return (
      <div className="space-y-3">
        <div className={s.item}>
          <p className={`${s.mono} ${s.muted} text-[10.5px] font-bold tracking-[0.12em]`}>
            ETAPA {live.memStep + 1} / {m.steps.length}
          </p>
          <p className="mt-1 text-sm font-bold">{live.powerLost ? "⚡ Queda de energia simulada!" : cur.instruction}</p>
          <p className={`${s.muted} mt-1 text-xs leading-relaxed`}>
            {live.powerLost ? "O computador desligou e ligou de novo. Compare o que sobrou na RAM e no SSD." : cur.description}
          </p>
          {!live.powerLost && cur.highlightNote ? <p className="mt-2 text-xs leading-relaxed">💡 {cur.highlightNote}</p> : null}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={s.btn} disabled={live.memStep === 0 || live.powerLost} onClick={() => patchLive({ memStep: live.memStep - 1 })}>
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Anterior
          </button>
          <button type="button" className={s.btn} disabled={lastMem || live.powerLost} onClick={() => patchLive({ memStep: live.memStep + 1 })}>
            Próxima etapa
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button type="button" className={s.btnBrand} disabled={!lastMem || live.powerLost} onClick={() => patchLive({ powerLost: true })}>
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            Simular queda de energia
          </button>
          {live.powerLost ? (
            <button
              type="button"
              className={s.btn}
              onClick={() => {
                patchLive({ powerLost: false, memStep: 0 });
                patchLoc({ memAnswer: null });
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Recomeçar
            </button>
          ) : null}
        </div>
        {live.powerLost ? (
          <div className={`${s.item} space-y-2`}>
            <p className="text-[13px] font-semibold leading-snug">{m.powerLossQuestion}</p>
            {m.powerLossOptions.map((o, i) => {
              const chosen = loc.memAnswer === i;
              const right = i === m.powerLossCorrectIndex;
              return (
                <button
                  key={i}
                  type="button"
                  className={`${s.opt} ${s.optBlock} ${chosen ? (right ? s.optOk : s.optBad) : ""}`}
                  onClick={() => patchLoc({ memAnswer: i })}
                >
                  {o}
                </button>
              );
            })}
            {loc.memAnswer !== null ? (
              <Feedback ok={loc.memAnswer === m.powerLossCorrectIndex}>
                {loc.memAnswer === m.powerLossCorrectIndex ? m.powerLossExplanation : "Não foi dessa vez. Olhe o que sobrou na RAM e no SSD."}
              </Feedback>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  }

  /* ---- HTTP ---- */
  if (lesson.activityKind === "http-sim" && lesson.httpSim) {
    const eps = lesson.httpSim.endpoints;
    const active = eps.find((e) => e.id === live.activeEp) ?? eps[0]!;
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {eps.map((e) => (
            <button
              key={e.id}
              type="button"
              className={`${s.opt} ${live.activeEp === e.id ? s.optOn : ""}`}
              onClick={() => patchLive({ activeEp: e.id })}
            >
              {live.fired[e.id] ? "✓ " : ""}
              {e.label}
            </button>
          ))}
        </div>
        <div className={`${s.item} space-y-2`}>
          <p className={`${s.mono} text-[12px] font-bold`}>
            <span style={{ color: "var(--iso-brand-left)" }}>{active.method}</span> {active.path}
          </p>
          {!live.fired[active.id] ? (
            <button type="button" className={s.btnBrand} onClick={() => patchLive({ fired: { ...live.fired, [active.id]: true } })}>
              Disparar requisição
            </button>
          ) : (
            <>
              <p className={`${s.mono} text-[12px]`}>
                <span style={{ color: "var(--iso-ok-left)" }}>
                  {active.status} {active.statusText}
                </span>
              </p>
              <pre className={`${s.mono} ${s.code}`}>
                {Object.entries(active.headers)
                  .map(([k, v]) => `${k}: ${v}`)
                  .join("\n")}
              </pre>
              <pre className={`${s.mono} ${s.code}`}>{active.bodyJson}</pre>
              <p className="text-[13px] font-semibold leading-snug">{active.question}</p>
              {active.options.map((o, i) => {
                const chosen = loc.httpAnswers[active.id] === i;
                const right = i === active.correctOptionIndex;
                return (
                  <button
                    key={i}
                    type="button"
                    className={`${s.opt} ${s.optBlock} ${chosen ? (right ? s.optOk : s.optBad) : ""}`}
                    onClick={() => patchLoc({ httpAnswers: { ...loc.httpAnswers, [active.id]: i } })}
                  >
                    {o}
                  </button>
                );
              })}
              {loc.httpAnswers[active.id] !== undefined ? (
                <Feedback ok={loc.httpAnswers[active.id] === active.correctOptionIndex}>
                  {loc.httpAnswers[active.id] === active.correctOptionIndex ? active.explanation : "Releia a resposta do servidor e tente de novo."}
                </Feedback>
              ) : null}
            </>
          )}
        </div>
      </div>
    );
  }

  /* ---- algoritmo ---- */
  if (lesson.activityKind === "algorithm-builder" && lesson.algorithmBuilder) {
    const a = lesson.algorithmBuilder;
    const byId = new Map(a.blocks.map((b) => [b.id, b]));
    const move = (i: number, d: -1 | 1) => {
      const t = i + d;
      if (t < 0 || t >= live.order.length) return;
      const copy = [...live.order];
      [copy[i], copy[t]] = [copy[t]!, copy[i]!];
      patchLive({ order: copy, verified: false });
      patchLoc({ orderError: null });
    };
    const verify = () => {
      const ok = a.correctOrder.every((id, i) => live.order[i] === id);
      if (!ok) {
        patchLoc({ orderError: "A ordem ainda não está correta. Pense no fluxo: Início → Entrada → Decisão → Saída → Fim." });
        return;
      }
      patchLoc({ orderError: null });
      patchLive({ verified: true });
    };
    return (
      <div className="space-y-3">
        <ol className="space-y-1.5">
          {live.order.map((id, i) => {
            const b = byId.get(id)!;
            return (
              <li key={id} className={`${s.item} flex items-center gap-2 !py-2`}>
                <span className={`${s.mono} ${s.muted} w-5 text-[11px] font-bold`}>{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-semibold leading-tight">{b.label}</span>
                  <span className={`${s.muted} block text-[11.5px] leading-snug`}>{b.detail}</span>
                </span>
                <span className="flex flex-col">
                  <button type="button" className={s.mini} onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Subir ${b.label}`}>
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button type="button" className={s.mini} onClick={() => move(i, 1)} disabled={i === live.order.length - 1} aria-label={`Descer ${b.label}`}>
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </span>
              </li>
            );
          })}
        </ol>
        <button type="button" className={s.btnBrand} onClick={verify}>
          Verificar ordem
        </button>
        {loc.orderError ? <Feedback ok={false}>{loc.orderError}</Feedback> : null}
        {live.verified ? <Feedback ok>Ordem correta!</Feedback> : null}

        {live.verified && a.deskTests.length > 0 ? (
          <div className="space-y-2">
            <p className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.12em]`}>Teste de mesa</p>
            {a.deskTests.map((t) => {
              const ans = loc.deskAnswers[t.id];
              const right = ans === t.expectedDiscountApplied;
              return (
                <div key={t.id} className={`${s.item} space-y-2`}>
                  <p className="text-[13px] font-medium leading-snug">{t.label}</p>
                  <div className="flex gap-1.5">
                    {[true, false].map((v) => (
                      <button
                        key={String(v)}
                        type="button"
                        className={`${s.opt} ${ans === v ? (right ? s.optOk : s.optBad) : ""}`}
                        onClick={() => setLoc((l) => ({ ...l, deskAnswers: { ...l.deskAnswers, [t.id]: v } }))}
                      >
                        {v ? "Aplica desconto" : "Não aplica"}
                      </button>
                    ))}
                  </div>
                  {ans !== undefined ? <Feedback ok={right}>{right ? t.explanation : "Refaça a conta com o valor de entrada."}</Feedback> : null}
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    );
  }

  return null;
}
