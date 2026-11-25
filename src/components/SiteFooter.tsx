"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Code2, Sparkles, Terminal } from "lucide-react";

const FOOTER_COLUMNS = [
  {
    title: "Trilhas Práticas",
    links: [
      { label: "Etapa 0 — Introdução à Tecnologia", href: "/trilha/introducao" },
      { label: "Java 25 (60 exercícios)", href: "/trilha/java" },
      { label: "JavaScript Node.js", href: "/trilha/js" },
      { label: "HTML5 & CSS3", href: "/trilha/html-css" },
      { label: "Web Completo", href: "/trilha/web" },
      { label: "Linux & Terminal (Bash)", href: "/trilha/linux-terminal" },
      { label: "DevOps & Infraestrutura", href: "/trilha/devops" },
      { label: "Segurança & AppSec", href: "/trilha/seguranca" },
      { label: "System Design & Escala", href: "/trilha/system-design" },
    ],
  },
  {
    title: "Ferramentas",
    links: [
      { label: "Avaliação Diagnóstica", href: "/diagnostico" },
      { label: "Laboratório Profissional", href: "/lab" },
      { label: "Desafios Rápidos", href: "/desafios" },
      { label: "Playground Livre", href: "/playground" },
      { label: "Cola Dev (Sintaxe)", href: "/cola" },
      { label: "Mapa de Estudos", href: "/roadmap" },
    ],
  },
  {
    title: "Comunidade & Conta",
    links: [
      { label: "Ranking & Pódio", href: "/ranking" },
      { label: "Mural da Comunidade", href: "/comunidade" },
      { label: "Meu Painel & Conquistas", href: "/perfil" },
      { label: "Entrar / Sincronizar XP", href: "/login" },
    ],
  },
];

export function SiteFooter() {
  const pathname = usePathname();

  const isExerciseIde = /^\/trilha\/[^/]+\/[^/]+/.test(pathname);
  const hideFooter =
    isExerciseIde ||
    pathname === "/login" ||
    pathname === "/redefinir-senha" ||
    pathname.startsWith("/playground") ||
    pathname.startsWith("/desafios");
  if (hideFooter) return null;

  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-border bg-surface/60 pb-16 backdrop-blur-sm md:pb-0">
      <div className="mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-10">
        {/* Chamada para acao */}
        <div className="gb relative mt-14 overflow-hidden rounded-3xl border border-border bg-card/90 p-6 shadow-[var(--shadow-floating)] backdrop-blur sm:p-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-brand/20 blur-3xl"
          />
          <div className="relative flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <p className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                Não sabe por onde começar?
              </p>
              <p className="max-w-lg text-sm text-muted-foreground">
                Faça o diagnóstico de 2 minutos e receba a trilha certa para o seu nível.
              </p>
            </div>
            <Link
              href="/diagnostico"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-bold text-brand-foreground shadow-[0_10px_30px_-10px_var(--brand)] transition hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Fazer diagnóstico
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="space-y-3 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5 font-bold text-foreground">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-[color-mix(in_oklab,var(--brand)_55%,#0ea5e9)] text-brand-foreground shadow-[0_4px_14px_-4px_var(--brand)]">
                <Code2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-base tracking-tight">Formação Dev</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Plataforma prática e gratuita para aprender Java 25, JavaScript, HTML5, CSS3, Web,
              Linux/Bash, DevOps e Segurança escrevendo código real no navegador.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-soft px-2.5 py-1 text-[11px] font-semibold text-brand-soft-foreground">
                <Terminal className="h-3 w-3" aria-hidden="true" />
                Execução no Navegador
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                <Sparkles className="h-3 w-3 text-brand" aria-hidden="true" />
                195+ Exercícios
              </span>
            </div>
          </div>

          {/* Link Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title} className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-foreground">
                {col.title}
              </p>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-brand"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-border py-5 text-xs text-muted-foreground sm:flex-row">
          <span>© {year} Formação Dev. Todos os direitos reservados.</span>
          <span>Feito para aprender programação na prática.</span>
        </div>
      </div>

      {/* Marca gigante decorativa */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden px-4 pb-2 text-center"
      >
        <p
          className="text-gradient whitespace-nowrap pb-6 font-black leading-[1.15] tracking-tight opacity-25"
          style={{ fontSize: "clamp(2.5rem, 12vw, 12rem)" }}
        >
          Formação Dev
        </p>
      </div>
    </footer>
  );
}