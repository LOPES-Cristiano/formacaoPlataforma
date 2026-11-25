import Link from "next/link";
import { Compass, Target } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="gb w-full max-w-lg space-y-6 rounded-3xl border border-border bg-card/90 p-8 text-center shadow-[var(--shadow-floating)] backdrop-blur sm:p-10">
        <p className="text-gradient font-mono text-6xl font-black tracking-tighter sm:text-7xl">
          404
        </p>

        <div className="space-y-2">
          <h1 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
            Página ou exercício não encontrado
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            O endereço acessado não existe ou foi movido. Volte para as trilhas ou faça o diagnóstico para escolher por onde começar.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-brand-foreground shadow-[0_10px_30px_-10px_var(--brand)] transition hover:bg-brand-hover"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Voltar para as trilhas
          </Link>
          <Link
            href="/diagnostico"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition hover:border-brand/50 hover:bg-surface-hover"
          >
            <Target className="h-4 w-4 text-brand" aria-hidden="true" />
            Fazer diagnóstico
          </Link>
        </div>
      </div>
    </main>
  );
}
