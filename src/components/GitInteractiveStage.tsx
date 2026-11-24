"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  GitBranch,
  GitCommitHorizontal,
  GitPullRequest,
  RotateCcw,
  Tag,
  Terminal,
} from "lucide-react";
import { Badge, Button, Card } from "lopes-ui";
import {
  executeGitCommand,
  type GitLessonConfig,
  type GitRepoState,
} from "@/lib/git-lessons";
import { usePlatform } from "@/context/PlatformContext";

interface GitInteractiveStageProps {
  lesson: GitLessonConfig;
  nextExerciseHref?: string | null;
  nextExerciseTitle?: string | null;
}

export function GitInteractiveStage({
  lesson,
  nextExerciseHref,
  nextExerciseTitle,
}: GitInteractiveStageProps) {
  const { getExerciseProgress, saveExerciseProgress } = usePlatform();
  const alreadyCompleted =
    getExerciseProgress("git-github", lesson.slug)?.situacao === "concluido";

  const [repo, setRepo] = useState<GitRepoState>(lesson.initialState);
  const [commandInput, setCommandInput] = useState("");
  const [history, setHistory] = useState<Array<{ cmd: string; out: string; err?: boolean }>>([]);
  const [completedNow, setCompletedNow] = useState(false);

  useEffect(() => {
    setRepo(lesson.initialState);
    setCommandInput("");
    setHistory([]);
    setCompletedNow(false);
  }, [lesson]);

  const goalsStatus = lesson.goals.map((g) => ({
    ...g,
    done: g.check(repo),
  }));
  const allGoalsDone = goalsStatus.every((g) => g.done);

  useEffect(() => {
    if (allGoalsDone && !completedNow && !alreadyCompleted) {
      setCompletedNow(true);
      void saveExerciseProgress({
        trilhaSlug: "git-github",
        exercicioSlug: lesson.slug,
        exercicioTitulo: lesson.title,
        quizAprovado: true,
        concluir: true,
      });
    }
  }, [allGoalsDone, alreadyCompleted, completedNow, lesson.slug, lesson.title, saveExerciseProgress]);

  function runCommand(cmd: string) {
    const trimmed = cmd.trim();
    if (!trimmed) return;
    const { nextState, output, isError } = executeGitCommand(repo, trimmed);
    setRepo(nextState);
    setHistory((prev) => [...prev, { cmd: trimmed, out: output, err: isError }]);
    setCommandInput("");
  }

  const isDone = alreadyCompleted || completedNow;

  return (
    <div className="space-y-5">
      <Card className="p-5 bg-surface border-brand-border/60">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <Badge variant="primary">{lesson.moduleTitle}</Badge>
            <Badge variant="neutral">Simulador Git Interativo</Badge>
          </div>
          {isDone && (
            <Badge variant="success" className="gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Concluído (+25 XP)
            </Badge>
          )}
        </div>
        <h2 className="text-xl font-bold text-foreground mb-1.5">{lesson.title}</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">{lesson.summary}</p>
      </Card>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Terminal Git */}
        <Card className="p-4 bg-surface lg:col-span-7 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-foreground">
              <Terminal className="h-4 w-4 text-brand" />
              <span>Terminal Git (/projeto)</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              onClick={() => {
                setRepo(lesson.initialState);
                setHistory([]);
              }}
            >
              Resetar repo
            </Button>
          </div>

          <div className="min-h-56 max-h-72 overflow-y-auto rounded-xl border border-border bg-zinc-950 p-3.5 font-mono text-xs text-zinc-100 space-y-2">
            {history.length === 0 ? (
              <div className="text-zinc-400">
                Digite um comando Git abaixo ou clique em uma sugestão para começar...
              </div>
            ) : (
              history.map((item, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="text-emerald-400">
                    <span className="text-zinc-500 mr-1.5">$</span>
                    {item.cmd}
                  </div>
                  <pre
                    className={`whitespace-pre-wrap pl-3 ${
                      item.err ? "text-rose-400" : "text-zinc-200"
                    }`}
                  >
                    {item.out}
                  </pre>
                </div>
              ))
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runCommand(commandInput);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={commandInput}
              onChange={(e) => setCommandInput(e.target.value)}
              placeholder='Ex.: git status, git add ., git commit -m "mensagem"'
              className="flex-1 rounded-lg border border-border bg-background px-3 py-2 font-mono text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-brand/40"
            />
            <Button type="submit" variant="brand" size="sm">
              Executar
            </Button>
          </form>

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[11px] text-muted-foreground mr-1">Atalhos:</span>
            {lesson.suggestedCommands.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd)}
                className="rounded-md border border-border bg-surface-muted px-2 py-1 font-mono text-[11px] text-foreground hover:border-brand hover:text-brand transition cursor-pointer"
              >
                {cmd}
              </button>
            ))}
          </div>
        </Card>

        {/* Estado Visual do Repositório + Objetivos */}
        <div className="lg:col-span-5 space-y-4">
          <Card className="p-4 bg-surface space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Objetivos desta aula
            </h3>
            <div className="space-y-2">
              {goalsStatus.map((g) => (
                <div
                  key={g.id}
                  className={`flex items-start gap-2 rounded-lg border p-2.5 text-xs ${
                    g.done
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold"
                      : "border-border bg-surface-muted/40 text-foreground"
                  }`}
                >
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 mt-0.5 ${
                      g.done ? "text-emerald-500" : "text-muted-foreground/40"
                    }`}
                  />
                  <span>{g.label}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-4 bg-surface space-y-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={repo.initialized ? "success" : "neutral"} className="gap-1">
                <GitBranch className="h-3 w-3" />
                {repo.initialized ? `HEAD → ${repo.currentBranch}` : "Sem .git"}
              </Badge>
              {repo.prOpened && (
                <Badge variant="info" className="gap-1">
                  <GitPullRequest className="h-3 w-3" />
                  PR Aberto
                </Badge>
              )}
              {repo.tags.map((t) => (
                <Badge key={t} variant="warning" className="gap-1">
                  <Tag className="h-3 w-3" />
                  {t}
                </Badge>
              ))}
            </div>

            {repo.hasConflict && !repo.conflictResolved && (
              <div className="flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 p-2.5 text-rose-700 dark:text-rose-300 font-medium">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>Conflito pendente em app.js!</span>
              </div>
            )}

            <div>
              <div className="font-semibold text-muted-foreground mb-1">
                Commits ({repo.commits.length})
              </div>
              {repo.commits.length === 0 ? (
                <div className="text-muted-foreground italic">Nenhum commit ainda.</div>
              ) : (
                <div className="space-y-1.5 max-h-40 overflow-y-auto">
                  {repo.commits.map((c) => (
                    <div
                      key={c.hash}
                      className="flex items-center gap-2 rounded-md border border-border bg-surface-muted/40 px-2.5 py-1.5 font-mono text-[11px]"
                    >
                      <GitCommitHorizontal className="h-3.5 w-3.5 text-brand shrink-0" />
                      <span className="text-brand">{c.hash}</span>
                      <span className="truncate text-foreground">{c.message}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>

      {isDone && nextExerciseHref && (
        <Card className="p-4 border-emerald-500/40 bg-emerald-500/8 flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm font-semibold text-foreground">
            Todos os objetivos desta prática Git foram concluídos!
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
