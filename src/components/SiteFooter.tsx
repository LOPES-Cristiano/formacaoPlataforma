"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Code2, Sparkles, Terminal } from "lucide-react";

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
    pathname.startsWith("/playground") ||
    pathname.startsWith("/desafios");
  if (hideFooter) return null;

  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-surface/80 backdrop-blur-sm pb-16 md:pb-0">
      <div className="w-full px-4 sm:px-6 lg:px-10 py-10">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5 font-bold text-foreground">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand text-brand-foreground shadow-xs">
                <Code2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-base tracking-tight">Formação Dev</span>
            </Link>
            <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-muted-foreground">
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
                      className="text-xs sm:text-sm text-muted-foreground hover:text-brand transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>© {year} Formação Dev. Todos os direitos reservados.</span>
          <span>Feito para aprender programação na prática.</span>
        </div>
      </div>
    </footer>
  );
}
