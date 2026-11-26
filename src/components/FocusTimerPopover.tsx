"use client";

import { useEffect, useRef, useState } from "react";
import { Coffee, Pause, Play, RotateCcw, Timer, Zap } from "lucide-react";
import { playNotificationChime } from "lopes-ui/hooks";
import { usePlatform } from "@/context/PlatformContext";
import s from "@/components/iso/IsoHome.module.css";

type TimerMode = "focus" | "break";

const DURATIONS: Record<TimerMode, number> = {
  focus: 25 * 60,
  break: 5 * 60,
};

function formatMMSS(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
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

  const totalDuration = DURATIONS[mode];
  const progressPct = Math.max(
    0,
    Math.min(100, ((totalDuration - secondsLeft) / totalDuration) * 100),
  );

  return (
    <div
      ref={wrapperRef}
      className={s.root}
      style={{
        minHeight: "auto",
        flex: "none",
        background: "transparent",
        flexDirection: "row",
        alignItems: "center",
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Modo Foco Pomodoro"
        aria-expanded={open}
        title="Timer Pomodoro de Estudo (+15 XP)"
        className={`${s.iconBtn} cursor-pointer gap-1.5`}
        style={
          running
            ? {
                width: "auto",
                padding: "0 0.6rem",
                borderColor:
                  mode === "break"
                    ? "color-mix(in oklab, var(--iso-ok-left) 45%, var(--iso-line))"
                    : "color-mix(in oklab, var(--brand) 45%, var(--iso-line))",
                background:
                  mode === "break"
                    ? "color-mix(in oklab, var(--iso-ok-left) 12%, var(--iso-paper))"
                    : "color-mix(in oklab, var(--brand) 12%, var(--iso-paper))",
                color: mode === "break" ? "var(--iso-ok-left)" : "var(--iso-brand-left)",
              }
            : open
              ? {
                  borderColor: "color-mix(in oklab, var(--brand) 45%, var(--iso-line))",
                  background: "color-mix(in oklab, var(--brand) 9%, var(--iso-paper))",
                  color: "var(--iso-text)",
                }
              : undefined
        }
      >
        <Timer className="h-4 w-4 shrink-0" aria-hidden="true" />
        {running && (
          <span className={`${s.mono} text-[11.5px] font-bold tabular-nums`}>
            {formatMMSS(secondsLeft)}
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Cronômetro Modo Foco Pomodoro"
          className={`${s.card} ${s.fadeIn} absolute -right-10 sm:right-0 top-[calc(100%+0.5rem)] z-50 w-[min(18.5rem,calc(100vw-1.5rem))] p-4 space-y-3`}
          style={{
            boxShadow:
              "0 1px 0 rgba(255, 255, 255, 0.06) inset, 0 20px 42px -14px rgba(0, 0, 0, 0.32)",
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.1em]`}
            >
              Modo Foco
            </span>
            <span className={s.pillBrand}>
              <Zap className="h-3 w-3" aria-hidden="true" />
              +15 XP / ciclo
            </span>
          </div>

          <div
            className="grid grid-cols-2 gap-1.5 rounded-[10px] p-1"
            style={{
              background: "var(--iso-stage)",
              border: "1px solid var(--iso-line)",
            }}
          >
            <button
              type="button"
              onClick={() => switchMode("focus")}
              aria-pressed={mode === "focus"}
              className={`${s.opt} ${mode === "focus" ? s.optOn : s.muted} inline-flex items-center justify-center gap-1.5 text-center cursor-pointer`}
              style={{ padding: "0.35rem 0.5rem", fontSize: "11.5px" }}
            >
              <Timer className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Foco (25m)</span>
            </button>
            <button
              type="button"
              onClick={() => switchMode("break")}
              aria-pressed={mode === "break"}
              className={`${s.opt} ${mode === "break" ? s.optOk : s.muted} inline-flex items-center justify-center gap-1.5 text-center cursor-pointer`}
              style={{ padding: "0.35rem 0.5rem", fontSize: "11.5px" }}
            >
              <Coffee className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Pausa (5m)</span>
            </button>
          </div>

          <div className={`${s.stage} px-3.5 py-3 text-center space-y-2`}>
            <p className={`${s.mono} text-3xl font-extrabold tracking-tight tabular-nums`}>
              {formatMMSS(secondsLeft)}
            </p>
            <div className={s.bar} aria-hidden="true">
              <div
                className={s.barFill}
                style={{
                  width: `${progressPct}%`,
                  background: mode === "break" ? "var(--iso-ok-left)" : undefined,
                  transition: "width 0.35s ease",
                }}
              />
            </div>
            <p className={`${s.muted} text-[11.5px] leading-snug`}>
              {running
                ? mode === "focus"
                  ? "Mantenha o foco na bancada atual!"
                  : "Respire e descanse a vista."
                : "Pronto para iniciar uma sessão focada?"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className={`${s.btnBrand} flex-1 cursor-pointer text-xs`}
              style={{ padding: "0.5rem 0.85rem", borderRadius: "10px" }}
            >
              {running ? (
                <Pause className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{running ? "Pausar" : "Iniciar"}</span>
            </button>
            <button
              type="button"
              aria-label="Reiniciar cronômetro"
              title="Reiniciar cronômetro"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(DURATIONS[mode]);
              }}
              className={`${s.iconBtn} shrink-0 cursor-pointer`}
              style={{ height: "34px", width: "34px" }}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
