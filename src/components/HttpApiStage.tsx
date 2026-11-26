"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Lightbulb,
  RotateCcw,
  Send,
  XCircle,
} from "lucide-react";
import type {
  HttpApiLessonConfig,
  HttpApiRequest,
  HttpApiResponse,
  HttpMethod,
} from "@/lib/http-api-lessons";
import { usePlatform } from "@/context/PlatformContext";
import { BenchFigure } from "@/components/iso/BenchFigure";
import { HTTP_APIS_BENCH } from "@/components/iso/scenes/http-apis-scene";
import s from "@/components/iso/IsoHome.module.css";

interface HttpApiStageProps {
  lesson: HttpApiLessonConfig;
  nextExerciseHref?: string | null;
  nextExerciseTitle?: string | null;
}

const METHODS: HttpMethod[] = ["GET", "POST", "PUT", "DELETE"];

function moduleStepOf(moduleTitle: string): number {
  const m = moduleTitle.match(/Módulo\s+(\d+)/i);
  const n = m ? Number(m[1]) : 1;
  return Math.max(0, Math.min(HTTP_APIS_BENCH.steps.length - 1, n - 1));
}

function InlineCodeText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("`") && p.endsWith("`") && p.length >= 2 ? (
          <code key={i} className={s.kbd}>
            {p.slice(1, -1)}
          </code>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        )
      )}
    </>
  );
}

export function HttpApiStage({
  lesson,
  nextExerciseHref,
  nextExerciseTitle,
}: HttpApiStageProps) {
  const { getExerciseProgress, saveExerciseProgress } = usePlatform();
  const alreadyCompleted =
    getExerciseProgress("http-apis", lesson.slug)?.situacao === "concluido";

  const defaultBenchStep = moduleStepOf(lesson.moduleTitle);

  const [req, setReq] = useState<HttpApiRequest>(lesson.defaultRequest);
  const [res, setRes] = useState<HttpApiResponse | null>(null);
  const [completedNow, setCompletedNow] = useState(false);
  const [benchStep, setBenchStep] = useState<number>(defaultBenchStep);
  const savedSlugRef = useRef<string | null>(null);

  useEffect(() => {
    setReq(lesson.defaultRequest);
    setRes(null);
    setCompletedNow(false);
    setBenchStep(moduleStepOf(lesson.moduleTitle));
    savedSlugRef.current = null;
  }, [lesson]);

  async function handleSend() {
    const response = lesson.simulate(req);
    setRes(response);

    if (req.authHeader.trim().length > 0 || response.status === 401 || response.status === 403) {
      setBenchStep(2);
    } else if (req.method === "POST" || req.method === "PUT") {
      setBenchStep(1);
    } else if (defaultBenchStep === 0) {
      setBenchStep(0);
    }

    if (
      lesson.validateSuccess(req, response) &&
      !completedNow &&
      !alreadyCompleted &&
      savedSlugRef.current !== lesson.slug
    ) {
      savedSlugRef.current = lesson.slug;
      setCompletedNow(true);
      await saveExerciseProgress({
        trilhaSlug: "http-apis",
        exercicioSlug: lesson.slug,
        exercicioTitulo: lesson.title,
        quizAprovado: true,
        concluir: true,
      });
    }
  }

  const isDone = alreadyCompleted || completedNow;
  const currentAttemptValid = res !== null && lesson.validateSuccess(req, res);
  const activeBenchStep = HTTP_APIS_BENCH.steps[benchStep] ?? HTTP_APIS_BENCH.steps[0]!;

  const statusToneColor =
    res === null
      ? undefined
      : res.status < 300
        ? "var(--iso-ok-left)"
        : res.status < 500
          ? "var(--iso-warn-left)"
          : "#d2453d";

  return (
    <div className={`${s.root} space-y-4`}>
      {/* Cabeçalho e Missão no padrão IsoHome */}
      <div className={`${s.card} space-y-3 p-5`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className={s.pillBrand}>{lesson.moduleTitle}</span>
            <span className={s.pill}>Cliente REST Interativo</span>
          </div>
          {isDone && (
            <span
              className={s.pill}
              style={{
                color: "var(--iso-ok-left)",
                borderColor: "color-mix(in oklab, var(--iso-ok-left) 40%, var(--iso-line))",
              }}
            >
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Concluído (+25 XP)
            </span>
          )}
        </div>

        <div>
          <h2 className="mb-1 text-xl font-extrabold tracking-tight">{lesson.title}</h2>
          <p className={`${s.muted} text-sm leading-relaxed`}>
            <InlineCodeText text={lesson.summary} />
          </p>
        </div>

        {/* Checklist da Missão */}
        <div className={isDone || currentAttemptValid ? s.good : `${s.note} px-3.5 py-3`}>
          {isDone || currentAttemptValid ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <div className="flex items-start gap-2.5 text-xs leading-relaxed">
              <Lightbulb
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: "var(--iso-brand-left)" }}
                aria-hidden="true"
              />
              <div>
                <span className="font-bold">Missão:</span> {lesson.goalDescription} —{" "}
                <span className={s.muted}>{lesson.hint}</span>
              </div>
            </div>
          )}
          {(isDone || currentAttemptValid) && (
            <div className="text-xs leading-relaxed">
              <strong>Missão cumprida:</strong> {lesson.goalDescription}
            </div>
          )}
        </div>
      </div>

      {/* Palco Isométrico Vivo da Requisição HTTP & REST */}
      <div className={`${s.stage} overflow-hidden`}>
        <div className={`flex flex-wrap items-center justify-between gap-2 border-b ${s.line} px-4 py-2.5`}>
          <div className="flex min-w-0 items-center gap-2">
            <span className={s.pillBrand}>{activeBenchStep.tag}</span>
            <span className="truncate text-xs font-bold">{HTTP_APIS_BENCH.benchTitle}</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Etapas físicas da bancada HTTP">
            {HTTP_APIS_BENCH.steps.map((st, idx) => (
              <button
                key={st.topicId}
                type="button"
                role="tab"
                aria-selected={benchStep === idx}
                onClick={() => setBenchStep(idx)}
                className={`${s.opt} !px-2.5 !py-1 !text-[11px] ${benchStep === idx ? s.optOn : ""}`}
              >
                <span className={s.mono}>{String(idx + 1).padStart(2, "0")}</span> {st.tag}
              </button>
            ))}
          </div>
        </div>

        <div className="grid items-center gap-4 p-4 xl:grid-cols-12">
          <div className="xl:col-span-7 flex items-center justify-center">
            <div className="mx-auto w-full max-w-[400px]">
              <BenchFigure
                scene={HTTP_APIS_BENCH.scene}
                step={benchStep}
                tilt
                onPartClick={(partId) => {
                  const target = HTTP_APIS_BENCH.partToStep?.[partId];
                  if (target !== undefined) setBenchStep(target);
                }}
                label={`${HTTP_APIS_BENCH.benchTitle}: ${activeBenchStep.title}`}
              />
            </div>
          </div>

          <div className="xl:col-span-5 space-y-3">
            <div>
              <p className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.12em]`}>
                TRÂNSITO EM REDE · PASSO {benchStep + 1} / {HTTP_APIS_BENCH.steps.length}
              </p>
              <h3 className="mt-1 text-base font-extrabold leading-snug">{activeBenchStep.title}</h3>
              <p className={`${s.muted} mt-1.5 text-xs leading-relaxed`}>{activeBenchStep.text}</p>
            </div>

            <div className={`${s.note} px-3 py-2.5`}>
              <p
                className={`${s.mono} text-[10px] font-bold uppercase tracking-[0.12em]`}
                style={{ color: "var(--iso-brand-left)" }}
              >
                Repare na bancada
              </p>
              <p className="mt-0.5 text-xs leading-relaxed">{activeBenchStep.note}</p>
            </div>

            {activeBenchStep.code ? (
              <pre className={`${s.mono} ${s.code}`}>{activeBenchStep.code}</pre>
            ) : null}
          </div>
        </div>
      </div>

      {/* Construtor de Requisição + Inspetor de Resposta */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Requisição */}
        <div className={`${s.card} space-y-3.5 p-4`}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold">
              <Globe className="h-4 w-4" style={{ color: "var(--iso-brand-left)" }} aria-hidden="true" />
              <span>Requisição HTTP</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setReq(lesson.defaultRequest);
                setRes(null);
              }}
              className={`${s.btn} !px-2.5 !py-1 !text-xs`}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Restaurar
            </button>
          </div>

          <div className="flex gap-2">
            <select
              aria-label="Método HTTP"
              value={req.method}
              onChange={(e) => {
                const method = e.target.value as HttpMethod;
                setReq((p) => ({ ...p, method }));
                if (method === "POST" || method === "PUT") setBenchStep(1);
                else if (method === "GET" && !req.authHeader.trim()) setBenchStep(0);
              }}
              className={`${s.mono} rounded-lg border ${s.line} bg-background px-2.5 py-2 text-xs font-bold text-foreground`}
            >
              {METHODS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            <input
              type="text"
              aria-label="Caminho e query da URL"
              value={req.path}
              onChange={(e) => setReq((p) => ({ ...p, path: e.target.value }))}
              className={`${s.mono} min-w-0 flex-1 rounded-lg border ${s.line} bg-background px-3 py-2 text-xs text-foreground`}
            />
          </div>

          <div className="space-y-1">
            <label className={`block text-[11px] font-semibold ${s.muted}`}>
              Header Authorization (opcional)
            </label>
            <input
              type="text"
              value={req.authHeader}
              onChange={(e) => setReq((p) => ({ ...p, authHeader: e.target.value }))}
              placeholder="Bearer token-valido-123"
              className={`${s.mono} w-full rounded-lg border ${s.line} bg-background px-3 py-2 text-xs text-foreground`}
            />
          </div>

          {(req.method === "POST" || req.method === "PUT") && (
            <div className="space-y-1">
              <label className={`block text-[11px] font-semibold ${s.muted}`}>
                Body (JSON)
              </label>
              <textarea
                rows={6}
                value={req.body}
                onChange={(e) => setReq((p) => ({ ...p, body: e.target.value }))}
                className={`${s.mono} w-full rounded-lg border ${s.line} bg-background p-3 text-xs text-foreground`}
              />
            </div>
          )}

          <button
            type="button"
            className={s.btnBrand}
            onClick={() => void handleSend()}
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            Enviar requisição
          </button>
        </div>

        {/* Resposta */}
        <div className={`${s.card} space-y-3.5 p-4`}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold">Resposta do Servidor</span>
            {res && (
              <span
                className={s.pill}
                style={
                  statusToneColor
                    ? {
                        color: statusToneColor,
                        borderColor: `color-mix(in oklab, ${statusToneColor} 45%, var(--iso-line))`,
                      }
                    : undefined
                }
              >
                HTTP {res.status} {res.statusText}
              </span>
            )}
          </div>

          {!res ? (
            <div className={`rounded-xl border border-dashed ${s.line} p-8 text-center text-xs ${s.muted}`}>
              Clique em <strong>Enviar requisição</strong> para inspecionar os headers e o JSON retornado.
            </div>
          ) : (
            <div className="space-y-3">
              <div className={`${s.mono} ${s.code}`}>
                {Object.entries(res.headers)
                  .filter(([, v]) => v !== undefined)
                  .map(([k, v]) => (
                    <div key={k}>
                      <span style={{ color: "var(--iso-brand-left)" }}>{k}:</span> {v}
                    </div>
                  ))}
              </div>
              <pre className={`${s.mono} max-h-72 overflow-auto rounded-xl border ${s.line} bg-zinc-950 p-3.5 text-xs leading-relaxed text-zinc-100`}>
                {res.body}
              </pre>
              {currentAttemptValid ? (
                <div className={s.good} role="status">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {completedNow
                      ? "Resposta validada! +25 XP salvos no seu perfil ✓"
                      : "Resposta validada conforme o objetivo da aula ✓"}
                  </span>
                </div>
              ) : (
                <div className={s.bad} role="status">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Ainda não atingiu o objetivo esperado. Confira a dica da missão acima e tente novamente.</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {isDone && nextExerciseHref && (
        <div className={`${s.good} flex-wrap items-center justify-between gap-3 !p-4`} role="status">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Requisição validada com sucesso!</span>
          </div>
          <Link href={nextExerciseHref} className={s.btnBrand}>
            <span>{nextExerciseTitle ? `Próximo: ${nextExerciseTitle}` : "Próxima aula"}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
