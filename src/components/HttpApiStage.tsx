"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe, Lightbulb, Send } from "lucide-react";
import { Badge, Button, Card } from "lopes-ui";
import type {
  HttpApiLessonConfig,
  HttpApiRequest,
  HttpApiResponse,
  HttpMethod,
} from "@/lib/http-api-lessons";
import { usePlatform } from "@/context/PlatformContext";

interface HttpApiStageProps {
  lesson: HttpApiLessonConfig;
  nextExerciseHref?: string | null;
  nextExerciseTitle?: string | null;
}

const METHODS: HttpMethod[] = ["GET", "POST", "PUT", "DELETE"];

export function HttpApiStage({
  lesson,
  nextExerciseHref,
  nextExerciseTitle,
}: HttpApiStageProps) {
  const { getExerciseProgress, saveExerciseProgress } = usePlatform();
  const alreadyCompleted =
    getExerciseProgress("http-apis", lesson.slug)?.situacao === "concluido";

  const [req, setReq] = useState<HttpApiRequest>(lesson.defaultRequest);
  const [res, setRes] = useState<HttpApiResponse | null>(null);
  const [completedNow, setCompletedNow] = useState(false);

  useEffect(() => {
    setReq(lesson.defaultRequest);
    setRes(null);
    setCompletedNow(false);
  }, [lesson]);

  async function handleSend() {
    const response = lesson.simulate(req);
    setRes(response);
    if (lesson.validateSuccess(req, response) && !completedNow && !alreadyCompleted) {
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

  return (
    <div className="space-y-5">
      <Card className="p-5 bg-surface border-brand-border/60">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <Badge variant="primary">{lesson.moduleTitle}</Badge>
            <Badge variant="neutral">Cliente REST Interativo</Badge>
          </div>
          {isDone && (
            <Badge variant="success" className="gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Concluído (+25 XP)
            </Badge>
          )}
        </div>
        <h2 className="text-xl font-bold text-foreground mb-1.5">{lesson.title}</h2>
        <p className="text-sm text-muted-foreground mb-3">{lesson.summary}</p>
        <div className="flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/8 p-3 text-xs text-foreground/90">
          <Lightbulb className="h-4 w-4 shrink-0 text-amber-500 mt-0.5" />
          <div>
            <strong>Objetivo:</strong> {lesson.goalDescription} — <span className="text-muted-foreground">{lesson.hint}</span>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Requisição */}
        <Card className="p-4 bg-surface space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-foreground">
            <Globe className="h-4 w-4 text-brand" />
            <span>Requisição HTTP</span>
          </div>

          <div className="flex gap-2">
            <select
              value={req.method}
              onChange={(e) => setReq((p) => ({ ...p, method: e.target.value as HttpMethod }))}
              className="rounded-lg border border-border bg-background px-2.5 py-2 font-mono text-xs font-bold text-foreground"
            >
              {METHODS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={req.path}
              onChange={(e) => setReq((p) => ({ ...p, path: e.target.value }))}
              className="flex-1 rounded-lg border border-border bg-background px-3 py-2 font-mono text-xs text-foreground"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-muted-foreground">
              Header Authorization (opcional)
            </label>
            <input
              type="text"
              value={req.authHeader}
              onChange={(e) => setReq((p) => ({ ...p, authHeader: e.target.value }))}
              placeholder="Bearer token-valido-123"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 font-mono text-xs text-foreground"
            />
          </div>

          {(req.method === "POST" || req.method === "PUT") && (
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-muted-foreground">
                Body (JSON)
              </label>
              <textarea
                rows={6}
                value={req.body}
                onChange={(e) => setReq((p) => ({ ...p, body: e.target.value }))}
                className="w-full rounded-lg border border-border bg-background p-3 font-mono text-xs text-foreground"
              />
            </div>
          )}

          <Button
            variant="brand"
            size="sm"
            leftIcon={<Send className="h-3.5 w-3.5" />}
            onClick={() => void handleSend()}
          >
            Enviar requisição
          </Button>
        </Card>

        {/* Resposta */}
        <Card className="p-4 bg-surface space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-foreground">Resposta do Servidor</span>
            {res && (
              <Badge
                variant={
                  res.status < 300 ? "success" : res.status < 500 ? "warning" : "danger"
                }
              >
                HTTP {res.status} {res.statusText}
              </Badge>
            )}
          </div>

          {!res ? (
            <div className="rounded-xl border border-dashed border-border p-8 text-center text-xs text-muted-foreground">
              Clique em <strong>Enviar requisição</strong> para inspecionar os headers e o JSON retornado.
            </div>
          ) : (
            <div className="space-y-3">
              <div className="rounded-lg border border-border bg-surface-muted/40 p-2.5 font-mono text-[11px]">
                {Object.entries(res.headers)
                  .filter(([, v]) => v !== undefined)
                  .map(([k, v]) => (
                    <div key={k}>
                      <span className="text-brand">{k}:</span> {v}
                    </div>
                  ))}
              </div>
              <pre className="max-h-72 overflow-auto rounded-xl border border-border bg-zinc-950 p-3.5 font-mono text-xs text-zinc-100 leading-relaxed">
                {res.body}
              </pre>
            </div>
          )}
        </Card>
      </div>

      {isDone && nextExerciseHref && (
        <Card className="p-4 border-emerald-500/40 bg-emerald-500/8 flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm font-semibold text-foreground">
            Requisição validada com sucesso!
          </span>
          <Link href={nextExerciseHref}>
            <Button variant="brand" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
              {nextExerciseTitle ? `Próximo: ${nextExerciseTitle}` : "Próxima aula"}
            </Button>
          </Link>
        </Card>
      )}
    </div>
  );
}
