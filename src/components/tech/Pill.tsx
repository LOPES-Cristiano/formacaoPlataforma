import type { ReactNode } from "react";

type PillVariant = "primary" | "neutral" | "success" | "warning" | "danger" | "info";

const VARIANTS: Record<PillVariant, string> = {
  primary: "border-brand/30 bg-brand-soft/70 text-brand",
  neutral: "border-border bg-surface-muted/70 text-muted-foreground",
  success: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  warning: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  danger: "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300",
  info: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
};

/** Etiqueta com icone e texto sempre na mesma linha. */
export function Pill({
  variant = "neutral",
  className = "",
  children,
}: {
  variant?: PillVariant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold leading-none ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </span>
  );
}