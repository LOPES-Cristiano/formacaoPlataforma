"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileCode2,
  FolderGit2,
  GitBranch,
  GitCommitHorizontal,
  GitPullRequest,
  Lightbulb,
  RotateCcw,
  Tag,
  Terminal,
  Trash2,
} from "lucide-react";
import { Badge, Button, Card, Progress } from "lopes-ui";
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

interface TerminalEntry {
  cmd: string;
  branch: string;
  out: string;
  hint?: string;
  err?: boolean;
}

function InlineCodeText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("`") && p.endsWith("`") && p.length >= 2 ? (
          <code
            key={i}
            className="rounded-md border border-border/70 bg-surface-muted px-1.5 py-0.5 font-mono text-[0.9em] text-foreground"
          >
            {p.slice(1, -1)}
          </code>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        )
      )}
    </>
  );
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
  const [history, setHistory] = useState<TerminalEntry[]>([]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [completedNow, setCompletedNow] = useState(false);

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setRepo(lesson.initialState);
    setCommandInput("");
    setHistory([]);
    setCmdHistory([]);
    setHistoryIdx(-1);
    setCompletedNow(false);
  }, [lesson]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [history]);

  const goalsStatus = lesson.goals.map((g) => ({
    ...g,
    done: g.check(repo),
  }));
  const completedGoals = goalsStatus.filter((g) => g.done).length;
  const goalsPct = Math.round((completedGoals / Math.max(1, goalsStatus.length)) * 100);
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

  function runCommand(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const branchBefore = repo.initialized ? repo.currentBranch : "sem-git";
    const { nextState, output, isError, hint, clearScreen } = executeGitCommand(repo, trimmed);

    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 49)]);
    setHistoryIdx(-1);
    setCommandInput("");

    if (clearScreen) {
      setHistory([]);
      return;
    }

    setRepo(nextState);
    setHistory((prev) => [
      ...prev,
      { cmd: trimmed, branch: branchBefore, out: output, hint, err: isError },
    ]);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(commandInput);
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(cmdHistory.length - 1, historyIdx + 1);
      setHistoryIdx(nextIdx);
      setCommandInput(cmdHistory[nextIdx] ?? "");
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setCommandInput("");
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setCommandInput(cmdHistory[nextIdx] ?? "");
      }
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const typed = commandInput.trim().toLowerCase();
      if (!typed) return;
      const match = lesson.suggestedCommands.find((c) =>
        c.toLowerCase().startsWith(typed)
      );
      if (match) setCommandInput(match);
      return;
    }
    if (e.ctrlKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      setHistory([]);
    }
  }

  const isDone = alreadyCompleted || completedNow;

  return (
    <div className="space-y-4">
      {/* Cabeçalho compacto e limpo */}
      <Card className="p-5 bg-card border-border">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary">{lesson.moduleTitle}</Badge>
            <Badge variant="neutral">Terminal Git Interativo</Badge>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
              <span>Objetivos:</span>
              <div className="w-20">
                <Progress
                  value={goalsPct}
                  size="sm"
                  tone={allGoalsDone ? "success" : "primary"}
                />
              </div>
              <span className="font-semibold text-foreground tabular-nums">
                {completedGoals}/{goalsStatus.length}
              </span>
            </div>
            {isDone && (
              <Badge variant="success" className="gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Concluído (+25 XP)
              </Badge>
            )}
          </div>
        </div>
        <h2 className="text-xl font-bold tracking-tight text-foreground mb-1">
          {lesson.title}
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          <InlineCodeText text={lesson.summary} />
        </p>
      </Card>

      {/* Workbench: Terminal Interativo (Esquerda) + Inspetor Visual do Repositório (Direita) */}
      <div className="grid gap-4 lg:grid-cols-12 items-start">
        {/* Terminal Direto (clique em qualquer lugar e digite) */}
        <div className="lg:col-span-7 rounded-2xl border border-border bg-card overflow-hidden shadow-xs">
          {/* Barra de título do terminal */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/60 px-4 py-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground truncate">
                <Terminal className="h-3.5 w-3.5 text-brand shrink-0" aria-hidden="true" />
                <span className="font-mono">~/projeto</span>
                {repo.initialized && (
                  <span className="rounded-md bg-brand-soft px-1.5 py-0.5 font-mono text-[11px] text-brand border border-brand-border/50 whitespace-nowrap">
                    {repo.currentBranch}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                onClick={() => {
                  setHistory([]);
                  inputRef.current?.focus();
                }}
              >
                Limpar
              </Button>
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                onClick={() => {
                  setRepo(lesson.initialState);
                  setHistory([]);
                  setCommandInput("");
                  inputRef.current?.focus();
                }}
              >
                Resetar
              </Button>
            </div>
          </div>

          {/* Corpo do terminal — clique para focar e digitar direto */}
          <div
            onClick={() => inputRef.current?.focus()}
            className="min-h-[340px] max-h-[430px] overflow-y-auto bg-zinc-950 px-4 py-4 font-mono text-[13px] leading-relaxed text-zinc-100 cursor-text space-y-3"
          >
            <div className="text-xs text-zinc-400 border-b border-zinc-800/90 pb-2.5">
              Terminal interativo pronto. Digite comandos diretamente (use{" "}
              <span className="text-zinc-200">↑/↓</span> para histórico,{" "}
              <span className="text-zinc-200">Tab</span> para autocompletar,{" "}
              <span className="text-zinc-200">help</span> ou{" "}
              <span className="text-zinc-200">clear</span>).
            </div>

            {history.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-sky-400 font-semibold">dev@formacao</span>
                  <span className="text-zinc-500">:</span>
                  <span className="text-violet-400">~/projeto</span>
                  <span className="text-amber-400 text-xs">({item.branch})</span>
                  <span className="text-zinc-400">$</span>
                  <span className="text-emerald-300">{item.cmd}</span>
                </div>
                {item.out && (
                  <pre
                    className={`whitespace-pre-wrap pl-3 text-xs leading-relaxed ${
                      item.err ? "text-rose-400" : "text-zinc-200"
                    }`}
                  >
                    {item.out}
                  </pre>
                )}
                {item.hint && (
                  <div className="ml-3 flex items-start gap-1.5 rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1.5 text-xs text-amber-300 font-sans">
                    <Lightbulb className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item.hint}</span>
                  </div>
                )}
              </div>
            ))}

            {/* Prompt ativo inline */}
            <div className="flex items-center gap-1.5 pt-1">
              <span className="text-sky-400 font-semibold shrink-0">dev@formacao</span>
              <span className="text-zinc-500 shrink-0">:</span>
              <span className="text-violet-400 shrink-0">~/projeto</span>
              <span className="text-amber-400 text-xs shrink-0">
                ({repo.initialized ? repo.currentBranch : "sem-git"})
              </span>
              <span className="text-emerald-400 font-bold shrink-0">$</span>
              <input
                ref={inputRef}
                type="text"
                autoFocus
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                value={commandInput}
                onChange={(e) => setCommandInput(e.target.value)}
                onKeyDown={handleKeyDown}
                aria-label="Prompt do terminal Git"
                placeholder="digite um comando git e pressione Enter..."
                className="flex-1 min-w-0 bg-transparent text-zinc-100 placeholder:text-zinc-600 focus:outline-none font-mono text-[13px]"
              />
            </div>
            <div ref={terminalEndRef} />
          </div>

          {/* Barra de sugestões rápidas */}
          <div className="border-t border-border bg-surface-muted/40 px-4 py-2.5 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-muted-foreground mr-1">
              Sugestões:
            </span>
            {lesson.suggestedCommands.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => {
                  runCommand(cmd);
                  inputRef.current?.focus();
                }}
                className="rounded-lg border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-foreground hover:border-brand hover:text-brand transition cursor-pointer"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>

        {/* Painel Direito: Objetivos + Áreas do Git ao Vivo + Histórico */}
        <div className="lg:col-span-5 space-y-4">
          {/* Objetivos */}
          <Card className="p-4 bg-card border-border space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Objetivos desta aula
              </h3>
              <Badge variant={allGoalsDone ? "success" : "neutral"} className="text-[11px]">
                {completedGoals}/{goalsStatus.length}
              </Badge>
            </div>
            <div className="space-y-2">
              {goalsStatus.map((g) => (
                <div
                  key={g.id}
                  className={`flex items-start gap-2.5 rounded-xl border p-3 text-xs leading-relaxed transition ${
                    g.done
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold"
                      : "border-border bg-surface-muted/35 text-foreground"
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

          {/* Estado ao Vivo do Repositório */}
          <Card className="p-4 bg-card border-border space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <FolderGit2 className="h-4 w-4 text-brand" aria-hidden="true" />
                <span>Estado do Repositório</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${
                    repo.initialized
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-border bg-surface-muted text-muted-foreground"
                  }`}
                >
                  <GitBranch className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{repo.initialized ? `HEAD → ${repo.currentBranch}` : "Sem .git"}</span>
                </span>
                {repo.prOpened && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/40 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:text-sky-300 whitespace-nowrap">
                    <GitPullRequest className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>PR #42</span>
                  </span>
                )}
                {repo.tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300 whitespace-nowrap"
                  >
                    <Tag className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{t}</span>
                  </span>
                ))}
              </div>
            </div>

            {repo.hasConflict && !repo.conflictResolved && (
              <div className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300 font-medium">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Conflito pendente em app.js — rode `git add app.js` para resolver.</span>
              </div>
            )}

            {/* Working Directory & Staging Area lado a lado */}
            <div className="grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-surface-muted/35 p-3 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold text-muted-foreground">
                  <span>Working Directory</span>
                  <span className="tabular-nums">{repo.workingFiles.length}</span>
                </div>
                {repo.workingFiles.length === 0 ? (
                  <p className="text-[11px] text-muted-foreground italic">Limpo</p>
                ) : (
                  <div className="space-y-1">
                    {repo.workingFiles.map((f) => (
                      <div
                        key={f}
                        className="flex items-center gap-1.5 rounded-md border border-amber-500/30 bg-amber-500/8 px-2 py-1 font-mono text-[11px] text-amber-700 dark:text-amber-300"
                      >
                        <FileCode2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span className="truncate">{f}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-border bg-surface-muted/35 p-3 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold text-muted-foreground">
                  <span>Staging Area</span>
                  <span className="tabular-nums">{repo.stagedFiles.length}</span>
                </div>
                {repo.stagedFiles.length === 0 ? (
                  <p className="text-[11px] text-muted-foreground italic">Vazia</p>
                ) : (
                  <div className="space-y-1">
                    {repo.stagedFiles.map((f) => (
                      <div
                        key={f}
                        className="flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/8 px-2 py-1 font-mono text-[11px] text-emerald-700 dark:text-emerald-300"
                      >
                        <FileCode2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span className="truncate">{f}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Commits */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-bold text-muted-foreground">
                <span>Histórico de Commits</span>
                <span className="tabular-nums">{repo.commits.length}</span>
              </div>
              {repo.commits.length === 0 ? (
                <div className="rounded-xl border border-dashed border-border p-3 text-center text-xs text-muted-foreground">
                  Nenhum commit registrado ainda.
                </div>
              ) : (
                <div className="space-y-1.5 max-h-40 overflow-y-auto">
                  {repo.commits.map((c) => (
                    <div
                      key={c.hash}
                      className="flex items-center gap-2 rounded-lg border border-border bg-surface-muted/40 px-2.5 py-2 font-mono text-xs"
                    >
                      <GitCommitHorizontal className="h-3.5 w-3.5 text-brand shrink-0" />
                      <span className="text-brand font-semibold shrink-0">{c.hash}</span>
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
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>Todos os objetivos desta prática Git foram concluídos!</span>
          </div>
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
