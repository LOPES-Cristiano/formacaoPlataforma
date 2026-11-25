import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Puzzle,
  Target,
  Terminal,
  Trophy,
} from "lucide-react";

const CARD =
  "gb group relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-border bg-card/80 p-6 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-floating)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

function CardHead({
  icon: Icon,
  tag,
  title,
  text,
}: {
  icon: typeof Target;
  tag: string;
  title: string;
  text: string;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand ring-1 ring-brand/20">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
          {tag}
          <ArrowUpRight
            className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
            aria-hidden="true"
          />
        </span>
      </div>
      <h3 className="text-lg font-extrabold tracking-tight text-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
    </div>
  );
}

/** Mosaico de ferramentas da plataforma: cada card leva para uma tela real. */
export function HomeBento() {
  return (
    <section aria-labelledby="ferramentas-titulo" className="space-y-5">
      <div className="space-y-1.5">
        <h2
          id="ferramentas-titulo"
          className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
        >
          Muito além de aulas.
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Descubra seu nível, treine com problemas reais e acompanhe a evolução.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-6">
        <Link href="/diagnostico" className={`${CARD} lg:col-span-2`}>
          <CardHead
            icon={Target}
            tag="2 minutos"
            title="Diagnóstico"
            text="10 perguntas para descobrir sua trilha ideal e o que você já pode pular."
          />
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {Array.from({ length: 10 }).map((_, i) => (
              <span
                key={i}
                className={`h-1.5 flex-1 rounded-full ${
                  i < 6 ? "bg-brand" : "bg-border"
                }`}
              />
            ))}
          </div>
        </Link>

        <Link href="/lab" className={`${CARD} lg:col-span-4`}>
          <CardHead
            icon={Briefcase}
            tag="Lab Pro"
            title="Tickets de equipes reais"
            text="Corrija bugs, falhas de segurança e gargalos de performance com critérios de aceite e testes automáticos."
          />
          <div
            className="grid gap-2 sm:grid-cols-3"
            aria-hidden="true"
          >
            {[
              { code: "#0042", t: "Estoque negativo", c: "Bugfix", ok: true },
              { code: "#0044", t: "Falha de autorização", c: "Security", ok: true },
              { code: "#0045", t: "Duplicados O(n²)", c: "Performance", ok: false },
            ].map((tk) => (
              <div
                key={tk.code}
                className="flex items-center gap-2.5 rounded-xl border border-border bg-surface-muted/50 px-3 py-2.5"
              >
                <CheckCircle2
                  className={`h-4 w-4 shrink-0 ${
                    tk.ok ? "text-emerald-500" : "text-muted-foreground/40"
                  }`}
                />
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-xs font-bold text-foreground">
                    <span className="font-mono text-brand">{tk.code}</span> {tk.t}
                  </p>
                  <p className="text-[10px] text-muted-foreground">{tk.c}</p>
                </div>
              </div>
            ))}
          </div>
        </Link>

        <Link href="/playground" className={`${CARD} lg:col-span-2`}>
          <CardHead
            icon={Terminal}
            tag="Livre"
            title="Playground"
            text="Teste Java, Node.js ou HTML/CSS/JS sem configurar nada."
          />
          <div
            className="rounded-xl border border-border bg-surface-muted/60 px-3.5 py-3 font-mono text-xs text-muted-foreground"
            aria-hidden="true"
          >
            <span className="text-brand">$</span> node app.js
            <br />
            <span className="text-emerald-600 dark:text-emerald-400">Olá, mundo!</span>
          </div>
        </Link>

        <Link href="/desafios" className={`${CARD} lg:col-span-2`}>
          <CardHead
            icon={Puzzle}
            tag="3 min"
            title="Desafios rápidos"
            text="Reforço curto para fixar o que você acabou de aprender."
          />
          <div className="flex gap-1.5" aria-hidden="true">
            {["A", "B", "C", "D"].map((l, i) => (
              <span
                key={l}
                className={`flex h-8 flex-1 items-center justify-center rounded-lg border font-mono text-xs font-bold ${
                  i === 1
                    ? "border-brand bg-brand-soft text-brand"
                    : "border-border bg-surface-muted/60 text-muted-foreground"
                }`}
              >
                {l}
              </span>
            ))}
          </div>
        </Link>

        <Link href="/ranking" className={`${CARD} lg:col-span-2`}>
          <CardHead
            icon={Trophy}
            tag="XP"
            title="Ranking & conquistas"
            text="Suba de nível, mantenha a ofensiva e dispute o pódio da comunidade."
          />
          <div className="flex items-end justify-center gap-2" aria-hidden="true">
            {[
              { h: "h-10", n: "2" },
              { h: "h-14", n: "1" },
              { h: "h-7", n: "3" },
            ].map((p) => (
              <span
                key={p.n}
                className={`flex ${p.h} w-12 items-start justify-center rounded-t-lg border border-b-0 border-border bg-brand-soft pt-1 font-mono text-xs font-bold text-brand`}
              >
                {p.n}
              </span>
            ))}
          </div>
        </Link>
      </div>
    </section>
  );
}
