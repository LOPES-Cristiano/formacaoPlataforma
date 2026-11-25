import type { ComponentType, ReactNode } from "react";

interface PageHeaderProps {
  eyebrow: string;
  icon?: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
  title: ReactNode;
  description?: ReactNode;
  /** Pequenos numeros de contexto exibidos abaixo do texto. */
  stats?: Array<{ label: string; value: ReactNode }>;
  /** Botoes/links alinhados a direita no desktop. */
  actions?: ReactNode;
}

/** Cabecalho padrao das paginas internas (mesmo estilo da home). */
export function PageHeader({ eyebrow, icon: Icon, title, description, stats, actions }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl space-y-4">
        <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-brand/30 bg-brand-soft/60 px-3.5 py-1.5 text-xs font-bold text-brand">
          {Icon && <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
          {eyebrow}
        </span>
        <h1 className="text-3xl font-black leading-[1.08] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">{description}</p>
        )}
        {stats && stats.length > 0 && (
          <dl className="flex flex-wrap gap-x-8 gap-y-3 pt-2">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-xs text-muted-foreground">{s.label}</dt>
                <dd className="text-xl font-extrabold tabular-nums text-foreground">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>}
    </header>
  );
}
