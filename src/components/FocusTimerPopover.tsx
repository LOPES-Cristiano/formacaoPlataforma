"use client";

import { useEffect, useRef, useState } from "react";
import { Coffee, Pause, Play, RotateCcw, Timer } from "lucide-react";
import { Button } from "lopes-ui";
import { playNotificationChime } from "lopes-ui/hooks";
import { usePlatform } from "@/context/PlatformContext";

type TimerMode = "focus" | "break";

const DURATIONS: Record<TimerMode, number> = {
  focus: 25 * 60,
  break: 5 * 60,
};

function formatMMSS(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function FocusTimerPopover() {
  const { awardFocusSessionXp } = usePlatform();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<TimerMode>("focus");
  const [secondsLeft, setSecondsLeft] = useState(DURATIONS.focus);
  const [running, setRunning] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          try {
            playNotificationChime();
          } catch {
            // ignore audio restrictions
          }
          if (mode === "focus") {
            awardFocusSessionXp(25);
            setMode("break");
            return DURATIONS.break;
          } else {
            setMode("focus");
            return DURATIONS.focus;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [awardFocusSessionXp, mode, running]);

  useEffect(() => {
    if (!open) return;
    function onDocClick(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  function switchMode(next: TimerMode) {
    setRunning(false);
    setMode(next);
    setSecondsLeft(DURATIONS[next]);
  }

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Modo Foco Pomodoro"
        aria-expanded={open}
        title="Timer Pomodoro de Estudo (+15 XP)"
        className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-xl px-2.5 text-xs font-medium transition cursor-pointer ${
          running
            ? "bg-brand-soft text-brand-soft-foreground border border-brand-border font-semibold"
            : "text-header-theme-foreground hover:bg-header-theme-hover hover:text-header-theme-hover-foreground"
        }`}
      >
        <Timer className="h-4 w-4 shrink-0" aria-hidden="true" />
        {running && <span className="font-mono tabular-nums">{formatMMSS(secondsLeft)}</span>}
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-72 rounded-2xl border border-border bg-surface p-4 shadow-[var(--shadow-floating)] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Modo Foco Pomodoro
            </span>
            <span className="text-[11px] font-semibold text-brand">+15 XP / ciclo</span>
          </div>

          <div className="grid grid-cols-2 gap-1 rounded-lg bg-surface-muted p-1">
            <button
              type="button"
              onClick={() => switchMode("focus")}
              className={`rounded-md py-1 text-xs font-medium transition cursor-pointer ${
                mode === "focus"
                  ? "bg-surface text-foreground shadow-2xs font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Foco (25m)
            </button>
            <button
              type="button"
              onClick={() => switchMode("break")}
              className={`inline-flex items-center justify-center gap-1 rounded-md py-1 text-xs font-medium transition cursor-pointer ${
                mode === "break"
                  ? "bg-surface text-foreground shadow-2xs font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Coffee className="h-3 w-3" />
              Pausa (5m)
            </button>
          </div>

          <div className="py-2 text-center">
            <p className="font-mono text-3xl font-extrabold tracking-tight tabular-nums text-foreground">
              {formatMMSS(secondsLeft)}
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {running
                ? mode === "focus"
                  ? "Mantenha o foco no exercício atual!"
                  : "Respire e descanse a vista."
                : "Pronto para iniciar uma sessão focada?"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="brand"
              size="sm"
              fullWidth
              leftIcon={
                running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />
              }
              onClick={() => setRunning((r) => !r)}
            >
              {running ? "Pausar" : "Iniciar"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              square
              aria-label="Reiniciar cronômetro"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(DURATIONS[mode]);
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
