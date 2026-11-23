"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Sparkles } from "lucide-react";

interface AnimatedXpBadgeProps {
  xp: number;
  level: number;
  title: string;
}

export function AnimatedXpBadge({ xp, level, title }: AnimatedXpBadgeProps) {
  const prefersReducedMotion = useReducedMotion();
  const prevXpRef = useRef<number | null>(null);
  const [delta, setDelta] = useState<number | null>(null);
  const [pulseKey, setPulseKey] = useState(0);

  useEffect(() => {
    if (prevXpRef.current === null) {
      prevXpRef.current = xp;
      return;
    }

    const diff = xp - prevXpRef.current;
    prevXpRef.current = xp;

    if (diff > 0) {
      setDelta(diff);
      setPulseKey((k) => k + 1);
      const timer = window.setTimeout(() => setDelta(null), 1700);
      return () => window.clearTimeout(timer);
    }
  }, [xp]);

  return (
    <div className="relative inline-flex items-center">
      <Link
        href="/perfil"
        title={`Nível ${level}: ${title}`}
        className="inline-flex items-center"
      >
        <motion.span
          key={pulseKey}
          initial={pulseKey > 0 && !prefersReducedMotion ? { scale: 1.14 } : false}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 460, damping: 22 }}
          className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand-soft-foreground hover:opacity-90 transition-opacity"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="tabular-nums">{xp} XP</span>
        </motion.span>
      </Link>

      <AnimatePresence>
        {delta !== null && (
          <motion.span
            key={`xp-delta-${pulseKey}`}
            aria-live="polite"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 4, scale: 0.9 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: -18, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -28, scale: 0.95 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="pointer-events-none absolute -top-2 right-0 whitespace-nowrap rounded-full border border-success-border bg-success-soft px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-success-soft-foreground shadow-sm"
          >
            +{delta} XP
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
