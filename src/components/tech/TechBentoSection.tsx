"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Command,
  Lightbulb,
  Play,
  Terminal,
  Zap,
} from "lucide-react";
import { usePlatform } from "@/context/PlatformContext";
import { SpotlightCard } from "@/components/tech/SpotlightCard";

interface RuntimeDemo {
  id: string;
  label: string;
  file: string;
  time: string;
  lines: { num: number; code: string; accent?: "keyword" | "string" | "comment" }[];
  output: string;
  trackHref: string;
}

const RUNTIME_DEMOS: RuntimeDemo[] = [
  {
    id: "java",
    label: "Java 25",
    file: "PedidoService.java",
    time: "138ms",
    lines: [
      { num: 1, code: "record Pedido(String item, double valor) {}", accent: "keyword" },
      { num: 2, code: "var pedido = new Pedido(\"Teclado\", 289.90);" },
      { num: 3, code: "var total = pedido.valor() * 0.9; // 10% OFF", accent: "comment" },
      { num: 4, code: "IO.println(\"Total: R$ \" + total);", accent: "string" },
    ],
    output: "Total: R$ 260.91",
    trackHref: "/trilha/java",
  },
  {
    id: "js",
    label: "Node.js",
    file: "metricas.js",
    time: "42ms",
    lines: [
      { num: 1, code: "const tempos = [120, 95, 140, 88];", accent: "keyword" },
      { num: 2, code: "const media = tempos.reduce((a, b) => a + b) / tempos.length;" },
      { num: 3, code: "console.log(`Latência média: ${media.toFixed(1)}ms`);", accent: "string" },
    ],
    output: "Latência média: 110.8ms",
    trackHref: "/trilha/js",
  },
  {
    id: "bash",
    label: "Bash",
    file: "deploy-check.sh",
    time: "19ms",
    lines: [
      { num: 1, code: "# Filtra erros 500 e conta ocorrências", accent: "comment" },
      { num: 2, code: "grep \" 500 \" access.log | awk '{print $7}' | sort | uniq -c" },
      { num: 3, code: "echo \"[OK] Diagnóstico concluído\"", accent: "string" },
    ],
    output: "  3 /api/checkout\n[OK] Diagnóstico concluído",
    trackHref: "/trilha/linux-terminal",
  },
  {
    id: "docker",
    label: "Docker",
    file: "Dockerfile",
    time: "86ms",
    lines: [
      { num: 1, code: "FROM eclipse-temurin:25-jre-alpine", accent: "keyword" },
      { num: 2, code: "WORKDIR /app" },
      { num: 3, code: "COPY --from=build /app/target/app.jar ./app.jar" },
      { num: 4, code: "ENTRYPOINT [\"java\", \"-jar\", \"app.jar\"]", accent: "string" },
    ],
    output: "✓ Image validated · multi-stage · 92MB",
    trackHref: "/trilha/devops",
  },
];

const TRACK_CHIPS = [
  { slug: "java", short: "Java 25", total: 50 },
  { slug: "js", short: "JS", total: 50 },
  { slug: "html-css", short: "HTML/CSS", total: 15 },
  { slug: "web", short: "Web", total: 25 },
  { slug: "linux-terminal", short: "Linux", total: 20 },
  { slug: "devops", short: "DevOps", total: 15 },
  { slug: "seguranca", short: "AppSec", total: 20 },
];

export function TechBentoSection() {
  const { getTrackCompletedCount } = usePlatform();
  const [activeRuntimeId, setActiveRuntimeId] = useState<string>("java");

  const activeDemo =
    RUNTIME_DEMOS.find((d) => d.id === activeRuntimeId) ?? RUNTIME_DEMOS[0];

  const stats = useMemo(() => {
    const items = TRACK_CHIPS.map((t) => {
      const done = getTrackCompletedCount(t.slug);
      return { ...t, done, pct: Math.min(100, Math.round((done / t.total) * 100)) };
    });
    const totalDone = items.reduce((sum, i) => sum + i.done, 0);
    const totalAll = items.reduce((sum, i) => sum + i.total, 0);
    const overallPct = totalAll > 0 ? Math.round((totalDone / totalAll) * 100) : 0;
    const nextTrack =
      items.find((i) => i.done > 0 && i.pct < 100) ??
      items.find((i) => i.pct < 100) ??
      items[0];
    return { items, totalDone, totalAll, overallPct, nextTrack };
  }, [getTrackCompletedCount]);

  // SVG ring math (r = 34 => circumference ≈ 213.6)
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset =
    circumference - (circumference * Math.max(stats.overallPct, stats.totalDone > 0 ? 3 : 0)) / 100;

  return (
    <section
      aria-label="Ambiente interativo e atalhos"
      className="grid gap-4 lg:grid-cols-12"
    >
      {/* Left (7 cols): Dark Interactive IDE Runtime Switcher */}
      <div className="lg:col-span-7 flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 dark:border-border bg-zinc-950 dark:bg-background text-zinc-100 shadow-[var(--shadow-card)]">
        {/* IDE Top Bar with Sliding Runtime Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/90 dark:border-border bg-zinc-900/70 dark:bg-surface-muted/70 px-4 py-2.5">
          <div className="flex items-center gap-1" role="tablist" aria-label="Runtimes disponíveis">
            {RUNTIME_DEMOS.map((demo) => {
              const selected = demo.id === activeDemo.id;
              return (
                <button
                  key={demo.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveRuntimeId(demo.id)}
                  className={`relative rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                    selected ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="bento-runtime-tab"
                      transition={{ type: "spring", stiffness: 440, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-zinc-800 dark:bg-surface-hover border border-zinc-700/80 dark:border-border-strong"
                    />
                  )}
                  <span className="relative z-[1]">{demo.label}</span>
                </button>
              );
            })}
          </div>

          <span className="hidden sm:inline font-mono text-[11px] text-zinc-500">
            {activeDemo.file}
          </span>
        </div>

        {/* Code Area + Simulated Output */}
        <div className="flex-1 p-5 font-mono text-xs leading-relaxed">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeDemo.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="space-y-4"
            >
              <div className="space-y-1 overflow-x-auto">
                {activeDemo.lines.map((line) => (
                  <div key={line.num} className="flex items-start gap-4">
                    <span className="w-4 shrink-0 select-none text-right text-zinc-600 tabular-nums">
                      {line.num}
                    </span>
                    <code
                      className={
                        line.accent === "comment"
                          ? "text-zinc-500"
                          : line.accent === "keyword"
                            ? "text-sky-300"
                            : line.accent === "string"
                              ? "text-emerald-300"
                              : "text-zinc-200"
                      }
                    >
                      {line.code}
                    </code>
                  </div>
                ))}
              </div>

              {/* Execution Output Strip */}
              <div className="rounded-xl border border-zinc-800 dark:border-border bg-zinc-900/80 dark:bg-surface-muted/80 px-3.5 py-2.5">
                <div className="mb-1 flex items-center justify-between text-[10px] text-zinc-500">
                  <span className="inline-flex items-center gap-1.5 text-emerald-400">
                    <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                    stdout
                  </span>
                  <span className="tabular-nums">{activeDemo.time}</span>
                </div>
                <pre className="whitespace-pre-wrap text-[11px] text-zinc-200">
                  {activeDemo.output}
                </pre>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* IDE Bottom Action Strip */}
        <div className="flex items-center justify-between gap-3 border-t border-zinc-800/90 dark:border-border bg-zinc-900/40 dark:bg-surface-muted/40 px-5 py-2.5 text-xs">
          <span className="text-zinc-400">
            Execução direta no navegador, sem instalar nada.
          </span>
          <Link
            href={activeDemo.trackHref}
            className="inline-flex shrink-0 items-center gap-1 font-semibold text-sky-400 hover:text-sky-300 transition-colors"
          >
            <span>Abrir trilha</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Right (5 cols): Asymmetric Stack — Progress Ring + Quick Dock */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        {/* Top Tile: Animated SVG Ring + Track Chips */}
        <SpotlightCard className="flex-1 rounded-2xl p-5">
          <div className="flex h-full flex-col justify-between gap-4">
            <div className="flex items-center gap-4">
              {/* Animated SVG Progress Ring */}
              <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
                <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
                  <circle
                    cx="40"
                    cy="40"
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    className="text-surface-muted"
                  />
                  <motion.circle
                    cx="40"
                    cy="40"
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: strokeOffset }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="text-brand"
                  />
                </svg>
                <span className="absolute text-sm font-extrabold tabular-nums text-foreground">
                  {stats.overallPct}%
                </span>
              </div>

              <div className="min-w-0 space-y-1">
                <h3 className="text-sm font-bold text-foreground">Domínio da Stack</h3>
                <p className="text-xs text-muted-foreground tabular-nums">
                  {stats.totalDone} de {stats.totalAll} desafios concluídos nas 7 trilhas.
                </p>
                <Link
                  href={`/trilha/${stats.nextTrack.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
                >
                  <span>Focar em {stats.nextTrack.short}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Compact Track Chips */}
            <div className="flex flex-wrap gap-1.5">
              {stats.items.map((item) => {
                const active = item.done > 0;
                const doneAll = item.pct === 100;
                return (
                  <Link
                    key={item.slug}
                    href={`/trilha/${item.slug}`}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      doneAll
                        ? "border-success-border bg-success-soft text-success-soft-foreground"
                        : active
                          ? "border-brand-border bg-brand-soft text-brand-soft-foreground"
                          : "border-border bg-surface-muted/60 text-muted-foreground hover:border-brand/50 hover:text-foreground"
                    }`}
                  >
                    <span>{item.short}</span>
                    <span className="font-mono text-[10px] opacity-75 tabular-nums">
                      {item.done}/{item.total}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </SpotlightCard>

        {/* Bottom Tile: Compact 2x2 Quick Dock */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="flex items-center justify-between rounded-xl border border-border bg-card px-3.5 py-3 shadow-[var(--shadow-card)]">
            <div className="flex items-center gap-2 min-w-0">
              <Command className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              <span className="truncate text-xs font-semibold text-foreground">Busca</span>
            </div>
            <kbd className="rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground">
              Ctrl K
            </kbd>
          </div>

          <Link
            href="/playground"
            className="tech-spring-hover group flex items-center justify-between rounded-xl border border-border bg-card px-3.5 py-3 shadow-[var(--shadow-card)] hover:border-brand hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Terminal className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              <span className="truncate text-xs font-semibold text-foreground">Playground</span>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-brand transition-colors" />
          </Link>

          <Link
            href="/cola"
            className="tech-spring-hover group flex items-center justify-between rounded-xl border border-border bg-card px-3.5 py-3 shadow-[var(--shadow-card)] hover:border-brand hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Lightbulb className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              <span className="truncate text-xs font-semibold text-foreground">Cola Dev</span>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-brand transition-colors" />
          </Link>

          <Link
            href="/desafios"
            className="tech-spring-hover group flex items-center justify-between rounded-xl border border-border bg-card px-3.5 py-3 shadow-[var(--shadow-card)] hover:border-brand hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Zap className="h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
              <span className="truncate text-xs font-semibold text-foreground">Desafios</span>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-brand transition-colors" />
          </Link>
        </div>
      </div>
    </section>
  );
}
