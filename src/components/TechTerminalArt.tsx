"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";

const PIPELINE_STEPS = [
  { cmd: "$ javac Exercicio01.java", out: "✓ Compilado em 142ms (JDK 25)" },
  { cmd: "$ java Exercicio01", out: "→ Olá, Formação Dev! [OK]" },
  { cmd: "$ git push origin main", out: "★ +25 XP sincronizado na nuvem" },
];

export function TechTerminalArt() {
  const prefersReducedMotion = useReducedMotion();
  const [stepIdx, setStepIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const isRunning = !paused && !prefersReducedMotion;

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % PIPELINE_STEPS.length);
    }, 2800);
    return () => clearInterval(id);
  }, [isRunning]);

  return (
    <div
      aria-label="Demonstração interativa do terminal"
      className="hidden xl:flex flex-col justify-between w-80 shrink-0 rounded-xl border border-border bg-surface-muted/80 dark:bg-background/90 p-4 font-mono text-[11px] leading-relaxed shadow-inner overflow-hidden"
    >
      {/* Header & Pause Control (WCAG 2.2.2) */}
      <div className="flex items-center justify-between pb-2.5 mb-2 border-b border-border/70">
        <span className="text-[10px] text-muted-foreground">dev@formacao:~</span>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Retomar animação do terminal" : "Pausar animação do terminal"}
          title={paused ? "Retomar" : "Pausar"}
          className="inline-flex h-5 w-5 items-center justify-center rounded border border-border/80 bg-surface/80 text-muted-foreground hover:text-foreground hover:border-brand transition cursor-pointer"
        >
          {paused ? (
            <Play className="h-2.5 w-2.5" aria-hidden="true" />
          ) : (
            <Pause className="h-2.5 w-2.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* ASCII Art Tech Emblem */}
      <pre
        aria-hidden="true"
        className="text-[10px] leading-[1.2] text-brand font-bold tracking-tight overflow-hidden select-none"
      >
{`   ╔═══════════════════════════╗
   ║  </>  FORMAÇÃO DEV  { }   ║
   ╚═══════════════════════════╝`}
      </pre>

      {/* Interactive Animated Pipeline */}
      <div className="mt-3 space-y-1">
        {PIPELINE_STEPS.map((s, idx) => {
          const active = idx === stepIdx;
          return (
            <motion.button
              key={s.cmd}
              type="button"
              onClick={() => setStepIdx(idx)}
              animate={{
                opacity: active ? 1 : 0.48,
                x: active ? 3 : 0,
              }}
              transition={{ duration: 0.25 }}
              className={`block w-full text-left rounded-md px-1.5 py-1 space-y-0.5 transition-colors cursor-pointer ${
                active ? "bg-brand-soft/60" : "hover:bg-surface-hover/40"
              }`}
            >
              <p className="text-foreground font-semibold truncate">{s.cmd}</p>
              <p className="text-brand-soft-foreground truncate pl-2">{s.out}</p>
            </motion.button>
          );
        })}
      </div>

      {/* Blinking Cursor */}
      <div className="mt-3 pt-2 border-t border-border/60 flex items-center justify-between text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <span>$</span>
          <span>{paused ? "paused" : "ready"}</span>
          {isRunning ? (
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1.1, repeat: Infinity }}
              className="inline-block h-3.5 w-1.5 bg-brand"
            />
          ) : (
            <span className="inline-block h-3.5 w-1.5 bg-brand/60" />
          )}
        </div>
        <span className="text-[10px] tabular-nums">
          {stepIdx + 1}/{PIPELINE_STEPS.length}
        </span>
      </div>
    </div>
  );
}
