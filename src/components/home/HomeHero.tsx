"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Flame, Play, Sparkles, Target, Zap } from "lucide-react";
import { Button, Progress } from "lopes-ui";

interface HomeHeroProps {
  tracksCount: number;
  totalExercises: number;
  continueHref: string;
  hasProgress: boolean;
  xp: number;
  level: number;
  levelTitle: string;
  completedAll: number;
  overallPct: number;
  streakDays: number;
  studiedToday: boolean;
  completedToday: number;
  dailyGoalPct: number;
}

export function HomeHero({
  tracksCount,
  totalExercises,
  continueHref,
  hasProgress,
  xp,
  level,
  levelTitle,
  completedAll,
  overallPct,
  streakDays,
  studiedToday,
  completedToday,
  dailyGoalPct,
}: HomeHeroProps) {
  return (
    <section className="relative grid items-center gap-10 py-6 sm:py-10 lg:grid-cols-12 lg:gap-8 lg:py-14">
      {/* Texto */}
      <div className="space-y-7 lg:col-span-6">
        <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-brand/30 bg-brand-soft/60 px-3.5 py-1.5 text-xs font-bold text-brand">
          <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          100% gratuito · código real no navegador
        </span>

        <h1 className="text-4xl font-black leading-[1.04] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Aprenda a programar{" "}
          <span className="text-gradient">escrevendo código</span> de verdade.
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {tracksCount} trilhas e {totalExercises} exercícios práticos, do zero absoluto até Java,
          React, SQL, DevOps e System Design. Sem instalar nada.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <Link href={continueHref}>
            <Button
              variant="brand"
              size="lg"
              leftIcon={<Play className="h-4 w-4" />}
              className="font-bold shadow-[0_10px_30px_-10px_var(--brand)]"
            >
              {hasProgress ? "Continuar estudando" : "Começar agora"}
            </Button>
          </Link>
          <Link href="/diagnostico">
            <Button variant="outline" size="lg" leftIcon={<Target className="h-4 w-4" />}>
              Não sei por onde começar
            </Button>
          </Link>
        </div>

        <dl className="grid max-w-md grid-cols-3 gap-4 border-t border-border/70 pt-6">
          <div>
            <dt className="text-xs text-muted-foreground">Trilhas</dt>
            <dd className="text-2xl font-extrabold tabular-nums text-foreground">{tracksCount}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Exercícios</dt>
            <dd className="text-2xl font-extrabold tabular-nums text-foreground">
              {totalExercises}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Seu XP</dt>
            <dd className="text-2xl font-extrabold tabular-nums text-brand">{xp}</dd>
          </div>
        </dl>
      </div>

      {/* Visual: janela de código + cards flutuantes com o progresso real */}
      <div className="relative lg:col-span-6">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 rounded-[3rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--brand)_28%,transparent),transparent)] blur-2xl sm:-inset-6"
        />

        <div className="gb overflow-hidden rounded-2xl border border-border bg-card/90 shadow-[var(--shadow-floating)] backdrop-blur">
          <div className="flex items-center gap-2 border-b border-border bg-surface-muted/60 px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span className="ml-2 font-mono text-xs text-muted-foreground">desconto.js</span>
          </div>
          <pre
            className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-foreground sm:text-sm"
            aria-label="Exemplo de código de exercício"
          >
            <code>
              <span className="text-muted-foreground">{"// Ticket #0043 · corrija o bug"}</span>
              {"\n"}
              <span className="text-violet-500 dark:text-violet-400">function</span>{" "}
              <span className="text-sky-600 dark:text-sky-400">calcularTotal</span>
              {"(valor) {"}
              {"\n  "}
              <span className="text-violet-500 dark:text-violet-400">if</span>
              {" (valor "}
              <span className="text-rose-500">{">="}</span>{" "}
              <span className="text-amber-600 dark:text-amber-400">100</span>
              {") {"}
              {"\n    "}
              <span className="text-violet-500 dark:text-violet-400">return</span>
              {" valor * "}
              <span className="text-amber-600 dark:text-amber-400">0.9</span>
              {";"}
              {"\n  }"}
              {"\n  "}
              <span className="text-violet-500 dark:text-violet-400">return</span>
              {" valor;"}
              {"\n}"}
              <span className="caret-blink ml-0.5 inline-block h-4 w-[7px] translate-y-0.5 bg-brand" />
            </code>
          </pre>
          <div className="flex items-center gap-2 border-t border-border bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            Todos os testes passaram · +120 XP
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {/* Card: nível e progresso geral */}
        <div className="rounded-xl border border-border bg-card/95 p-3.5 shadow-[var(--shadow-card)] backdrop-blur">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Zap className="h-3 w-3 text-brand" aria-hidden="true" />
              Nv. {level}
            </span>
            <span className="tabular-nums text-foreground">{overallPct}%</span>
          </div>
          <p className="mt-1 truncate text-sm font-bold text-foreground">{levelTitle}</p>
          <div className="mt-2">
            <Progress value={overallPct} size="sm" tone="primary" />
          </div>
          <p className="mt-1.5 text-[11px] tabular-nums text-muted-foreground">
            {completedAll}/{totalExercises} exercícios
          </p>
        </div>

        {/* Card: ofensiva e meta diária */}
        <div className="rounded-xl border border-border bg-card/95 p-3.5 shadow-[var(--shadow-card)] backdrop-blur">
          <div className="flex items-center gap-2">
            <Flame
              className={`h-5 w-5 ${
                studiedToday ? "fill-amber-500 text-amber-500" : "text-amber-500"
              }`}
              aria-hidden="true"
            />
            <div className="leading-tight">
              <p className="text-lg font-extrabold tabular-nums text-foreground">{streakDays}d</p>
              <p className="text-[11px] text-muted-foreground">de ofensiva</p>
            </div>
          </div>
          <div className="mt-2">
            <Progress
              value={dailyGoalPct}
              size="sm"
              tone={dailyGoalPct === 100 ? "success" : "warning"}
            />
          </div>
          <p className="mt-1.5 text-[11px] tabular-nums text-muted-foreground">
            Meta diária {Math.min(3, completedToday)}/3
          </p>
        </div>
        </div>
      </div>
    </section>
  );
}

export function HeroScrollHint() {
  return (
    <a
      href="#trilhas"
      className="mx-auto inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition hover:text-brand"
    >
      Ver trilhas <ArrowRight className="h-3.5 w-3.5 rotate-90" aria-hidden="true" />
    </a>
  );
}
