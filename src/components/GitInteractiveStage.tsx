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
import {
  executeGitCommand,
  type GitLessonConfig,
  type GitRepoState,
} from "@/lib/git-lessons";
import { usePlatform } from "@/context/PlatformContext";
import { BenchFigure } from "@/components/iso/BenchFigure";
import { GIT_GITHUB_BENCH } from "@/components/iso/scenes/git-github-scene";
import s from "@/components/iso/IsoHome.module.css";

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

function moduleStepOf(moduleTitle: string): number {
  const m = moduleTitle.match(/Módulo\s+(\d+)/i);
  const n = m ? Number(m[1]) : 1;
  return Math.max(0, Math.min(GIT_GITHUB_BENCH.steps.length - 1, n - 1));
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

export function GitInteractiveStage({
  lesson,
  nextExerciseHref,
  nextExerciseTitle,
}: GitInteractiveStageProps) {
  const { getExerciseProgress, saveExerciseProgress } = usePlatform();
  const alreadyCompleted =
    getExerciseProgress("git-github", lesson.slug)?.situacao === "concluido";

  const defaultBenchStep = moduleStepOf(lesson.moduleTitle);

  const [repo, setRepo] = useState<GitRepoState>(lesson.initialState);
  const [commandInput, setCommandInput] = useState("");
  const [history, setHistory] = useState<TerminalEntry[]>([]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [completedNow, setCompletedNow] = useState(false);
  const [benchStep, setBenchStep] = useState<number>(defaultBenchStep);

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const savedSlugRef = useRef<string | null>(null);

  useEffect(() => {
    setRepo(lesson.initialState);
    setCommandInput("");
    setHistory([]);
    setCmdHistory([]);
    setHistoryIdx(-1);
    setCompletedNow(false);
    setBenchStep(moduleStepOf(lesson.moduleTitle));
    savedSlugRef.current = null;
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
    if (allGoalsDone && !completedNow && !alreadyCompleted && savedSlugRef.current !== lesson.slug) {
      savedSlugRef.current = lesson.slug;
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

    if (!isError) {
      const lower = trimmed.toLowerCase();
      if (/^git\s+(push|pr|tag)\b/.test(lower)) {
        setBenchStep(2);
      } else if (/^git\s+(branch|checkout|switch|merge)\b/.test(lower)) {
        setBenchStep(1);
      } else if (/^git\s+(init|add|commit)\b/.test(lower) && defaultBenchStep === 0) {
        setBenchStep(0);
      }
    }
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
  const activeBenchStep = GIT_GITHUB_BENCH.steps[benchStep] ?? GIT_GITHUB_BENCH.steps[0]!;

  return (
    <div className={`${s.root} space-y-4`}>
      {/* Cabeçalho compacto no padrão IsoHome */}
      <div className={`${s.card} p-5`}>
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className={s.pillBrand}>{lesson.moduleTitle}</span>
            <span className={s.pill}>Terminal Git Interativo</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="hidden items-center gap-2 text-xs sm:flex">
              <span className={s.muted}>Objetivos:</span>
              <div className={`${s.bar} w-20`}>
                <div
                  className={s.barFill}
                  style={{
                    width: `${goalsPct}%`,
                    background: allGoalsDone ? "var(--iso-ok-left)" : undefined,
                  }}
                />
              </div>
              <span className={`${s.mono} font-bold tabular-nums`}>
                {completedGoals}/{goalsStatus.length}
              </span>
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
        </div>
        <h2 className="mb-1 text-xl font-extrabold tracking-tight">{lesson.title}</h2>
        <p className={`${s.muted} text-sm leading-relaxed`}>
          <InlineCodeText text={lesson.summary} />
        </p>
      </div>

      {/* Palco Isométrico Vivo do Fluxo Git */}
      <div className={`${s.stage} overflow-hidden`}>
        <div className={`flex flex-wrap items-center justify-between gap-2 border-b ${s.line} px-4 py-2.5`}>
          <div className="flex min-w-0 items-center gap-2">
            <span className={s.pillBrand}>{activeBenchStep.tag}</span>
            <span className="truncate text-xs font-bold">{GIT_GITHUB_BENCH.benchTitle}</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Etapas físicas da bancada Git">
            {GIT_GITHUB_BENCH.steps.map((st, idx) => (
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
                scene={GIT_GITHUB_BENCH.scene}
                step={benchStep}
                tilt
                onPartClick={(partId) => {
                  const target = GIT_GITHUB_BENCH.partToStep?.[partId];
                  if (target !== undefined) setBenchStep(target);
                }}
                label={`${GIT_GITHUB_BENCH.benchTitle}: ${activeBenchStep.title}`}
              />
            </div>
          </div>

          <div className="xl:col-span-5 space-y-3">
            <div>
              <p className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.12em]`}>
                BANCADA FÍSICA · PASSO {benchStep + 1} / {GIT_GITHUB_BENCH.steps.length}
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

      {/* Workbench: Terminal Interativo (Esquerda) + Inspetor Visual do Repositório (Direita) */}
      <div className="grid items-start gap-4 lg:grid-cols-12">
        {/* Terminal Direto (clique em qualquer lugar e digite) */}
        <div className={`${s.card} lg:col-span-7 overflow-hidden`}>
          {/* Barra de título do terminal */}
          <div className={`flex flex-wrap items-center justify-between gap-2 border-b ${s.line} px-4 py-2.5`}>
            <div className="flex min-w-0 items-center gap-2">
              <div className="flex items-center gap-1.5 truncate text-xs font-semibold">
                <Terminal className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--iso-brand-left)" }} aria-hidden="true" />
                <span className={s.mono}>~/projeto</span>
                {repo.initialized && (
                  <span className={s.pillBrand}>{repo.currentBranch}</span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                className={`${s.btn} !px-2.5 !py-1 !text-xs`}
                onClick={() => {
                  setHistory([]);
                  inputRef.current?.focus();
                }}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Limpar
              </button>
              <button
                type="button"
                className={`${s.btn} !px-2.5 !py-1 !text-xs`}
                onClick={() => {
                  setRepo(lesson.initialState);
                  setHistory([]);
                  setCommandInput("");
                  setBenchStep(defaultBenchStep);
                  inputRef.current?.focus();
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Resetar
              </button>
            </div>
          </div>

          {/* Corpo do terminal — clique para focar e digitar direto */}
          <div
            onClick={() => inputRef.current?.focus()}
            className="min-h-[320px] max-h-[420px] cursor-text space-y-3 overflow-y-auto bg-zinc-950 px-4 py-4 font-mono text-[13px] leading-relaxed text-zinc-100"
          >
            <div className="border-b border-zinc-800/90 pb-2.5 text-xs text-zinc-400">
              Terminal interativo pronto. Digite comandos diretamente (use{" "}
              <span className="text-zinc-200">↑/↓</span> para histórico,{" "}
              <span className="text-zinc-200">Tab</span> para autocompletar,{" "}
              <span className="text-zinc-200">help</span> ou{" "}
              <span className="text-zinc-200">clear</span>).
            </div>

            {history.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-semibold text-sky-400">dev@formacao</span>
                  <span className="text-zinc-500">:</span>
                  <span className="text-violet-400">~/projeto</span>
                  <span className="text-xs text-amber-400">({item.branch})</span>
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
                  <div className="ml-3 flex items-start gap-1.5 rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1.5 font-sans text-xs text-amber-300">
                    <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{item.hint}</span>
                  </div>
                )}
              </div>
            ))}

            {/* Prompt ativo inline */}
            <div className="flex items-center gap-1.5 pt-1">
              <span className="shrink-0 font-semibold text-sky-400">dev@formacao</span>
              <span className="shrink-0 text-zinc-500">:</span>
              <span className="shrink-0 text-violet-400">~/projeto</span>
              <span className="shrink-0 text-xs text-amber-400">
                ({repo.initialized ? repo.currentBranch : "sem-git"})
              </span>
              <span className="shrink-0 font-bold text-emerald-400">$</span>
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
                className="min-w-0 flex-1 bg-transparent font-mono text-[13px] text-zinc-100 placeholder:text-zinc-600 focus:outline-none"
              />
            </div>
            <div ref={terminalEndRef} />
          </div>

          {/* Barra de sugestões rápidas */}
          <div className={`flex flex-wrap items-center gap-1.5 border-t ${s.line} px-4 py-2.5`}>
            <span className={`${s.muted} mr-1 text-[11px] font-semibold`}>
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
                className={`${s.opt} ${s.mono} !px-2.5 !py-1 !text-[11px] cursor-pointer`}
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>

        {/* Painel Direito: Objetivos + Áreas do Git ao Vivo + Histórico */}
        <div className="lg:col-span-5 space-y-4">
          {/* Objetivos */}
          <div className={`${s.card} space-y-3 p-4`}>
            <div className="flex items-center justify-between gap-2">
              <h3 className={`${s.mono} ${s.muted} text-[11px] font-bold uppercase tracking-[0.1em]`}>
                Objetivos desta aula
              </h3>
              <span className={allGoalsDone ? s.pillBrand : s.pill}>
                {completedGoals}/{goalsStatus.length}
              </span>
            </div>
            <div className="space-y-2">
              {goalsStatus.map((g) => (
                <div
                  key={g.id}
                  className={g.done ? s.good : `${s.item} flex items-start gap-2.5 !py-2.5 text-xs leading-relaxed`}
                >
                  <CheckCircle2
                    className={`mt-0.5 h-4 w-4 shrink-0 ${g.done ? "" : "opacity-35"}`}
                    aria-hidden="true"
                  />
                  <span className={g.done ? "font-semibold" : ""}>{g.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Estado ao Vivo do Repositório */}
          <div className={`${s.card} space-y-4 p-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.1em] ${s.mono} ${s.muted}`}>
                <FolderGit2 className="h-4 w-4" style={{ color: "var(--iso-brand-left)" }} aria-hidden="true" />
                <span>Estado do Repositório</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={repo.initialized ? s.pillBrand : s.pill}>
                  <GitBranch className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{repo.initialized ? `HEAD → ${repo.currentBranch}` : "Sem .git"}</span>
                </span>
                {repo.prOpened && (
                  <span className={s.pillBrand}>
                    <GitPullRequest className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>PR #42</span>
                  </span>
                )}
                {repo.tags.map((t) => (
                  <span key={t} className={s.pill}>
                    <Tag className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{t}</span>
                  </span>
                ))}
              </div>
            </div>

            {repo.hasConflict && !repo.conflictResolved && (
              <div className={s.bad} role="alert">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Conflito pendente em app.js — rode `git add app.js` para resolver.</span>
              </div>
            )}

            {/* Working Directory & Staging Area lado a lado */}
            <div className="grid gap-2.5 sm:grid-cols-2">
              <div className={`${s.item} space-y-2`}>
                <div className={`flex items-center justify-between text-[11px] font-bold ${s.muted}`}>
                  <span>Working Directory</span>
                  <span className={`${s.mono} tabular-nums`}>{repo.workingFiles.length}</span>
                </div>
                {repo.workingFiles.length === 0 ? (
                  <p className={`${s.muted} text-[11px] italic`}>Limpo</p>
                ) : (
                  <div className="space-y-1">
                    {repo.workingFiles.map((f) => (
                      <div
                        key={f}
                        className={`${s.mono} flex items-center gap-1.5 rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-1 text-[11px] text-amber-700 dark:text-amber-300`}
                      >
                        <FileCode2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span className="truncate">{f}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className={`${s.item} space-y-2`}>
                <div className={`flex items-center justify-between text-[11px] font-bold ${s.muted}`}>
                  <span>Staging Area</span>
                  <span className={`${s.mono} tabular-nums`}>{repo.stagedFiles.length}</span>
                </div>
                {repo.stagedFiles.length === 0 ? (
                  <p className={`${s.muted} text-[11px] italic`}>Vazia</p>
                ) : (
                  <div className="space-y-1">
                    {repo.stagedFiles.map((f) => (
                      <div
                        key={f}
                        className={`${s.mono} flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-[11px] text-emerald-700 dark:text-emerald-300`}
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
              <div className={`flex items-center justify-between text-[11px] font-bold ${s.muted}`}>
                <span>Histórico de Commits</span>
                <span className={`${s.mono} tabular-nums`}>{repo.commits.length}</span>
              </div>
              {repo.commits.length === 0 ? (
                <div className={`rounded-xl border border-dashed ${s.line} p-3 text-center text-xs ${s.muted}`}>
                  Nenhum commit registrado ainda.
                </div>
              ) : (
                <div className="max-h-40 space-y-1.5 overflow-y-auto">
                  {repo.commits.map((c) => (
                    <div
                      key={c.hash}
                      className={`${s.item} ${s.mono} flex items-center gap-2 !px-2.5 !py-2 text-xs`}
                    >
                      <GitCommitHorizontal className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--iso-brand-left)" }} aria-hidden="true" />
                      <span className="shrink-0 font-bold" style={{ color: "var(--iso-brand-left)" }}>
                        {c.hash}
                      </span>
                      <span className="truncate">{c.message}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {isDone && (
        <div className={`${s.good} flex-wrap items-center justify-between gap-3 !p-4`} role="status">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {completedNow
                ? "Todos os objetivos desta prática Git foram concluídos! +25 XP salvos ✓"
                : "Prática Git concluída ✓"}
            </span>
          </div>
          {nextExerciseHref ? (
            <Link href={nextExerciseHref} className={s.btnBrand}>
              <span>{nextExerciseTitle ? `Próximo: ${nextExerciseTitle}` : "Próxima aula"}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      )}
    </div>
  );
}
