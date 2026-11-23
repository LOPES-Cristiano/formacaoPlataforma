"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const PIPELINE_STEPS = [
  { cmd: "$ javac Exercicio01.java", out: "✓ Compilado em 142ms (JDK 25)" },
  { cmd: "$ java Exercicio01", out: "→ Olá, Formação Dev! [OK]" },
  { cmd: "$ git push origin main", out: "★ +25 XP sincronizado na nuvem" },
];

export function TechTerminalArt() {
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % PIPELINE_STEPS.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="hidden xl:flex flex-col justify-between w-80 shrink-0 rounded-xl border border-border bg-surface-muted/70 dark:bg-zinc-950/90 p-4 font-mono text-[11px] leading-relaxed shadow-inner overflow-hidden select-none"
    >
      {/* Window Dots */}
      <div className="flex items-center justify-between pb-2.5 mb-2 border-b border-border/70">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="text-[10px] text-muted-foreground">sandbox@cloud-run:~</span>
      </div>

      {/* ASCII Art Tech Emblem */}
      <pre className="text-[10px] leading-[1.2] text-brand font-bold tracking-tight overflow-hidden">
{`   ╔═══════════════════════════╗
   ║  </>  FORMAÇÃO DEV  { }   ║
   ╚═══════════════════════════╝`}
      </pre>

      {/* Animated Pipeline */}
      <div className="mt-3 space-y-1.5">
        {PIPELINE_STEPS.map((s, idx) => {
          const active = idx === stepIdx;
          return (
            <motion.div
              key={s.cmd}
              animate={{
                opacity: active ? 1 : 0.45,
                x: active ? 2 : 0,
              }}
              transition={{ duration: 0.25 }}
              className="space-y-0.5"
            >
              <p className="text-foreground font-semibold truncate">{s.cmd}</p>
              <p className="text-brand-soft-foreground truncate pl-2">{s.out}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Blinking Cursor */}
      <div className="mt-3 pt-2 border-t border-border/60 flex items-center gap-1.5 text-muted-foreground">
        <span>$</span>
        <span>ready</span>
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="inline-block h-3.5 w-1.5 bg-brand"
        />
      </div>
    </div>
  );
}
