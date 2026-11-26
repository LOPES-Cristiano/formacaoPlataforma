"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Code2, Layers, Map as MapIcon, Target, Terminal } from "lucide-react";
import s from "@/components/iso/IsoHome.module.css";

const FOOTER_COLUMNS = [
  {
    title: "Linguagens & Web",
    links: [
      { label: "Etapa 0 — Introdução (12 aulas)", href: "/trilha/introducao" },
      { label: "Java 25 (90 exercícios)", href: "/trilha/java" },
      { label: "Backend Java & Spring Boot", href: "/trilha/spring-boot" },
      { label: "JavaScript Node.js (84 ex)", href: "/trilha/js" },
      { label: "React & Next.js", href: "/trilha/react-nextjs" },
      { label: "HTML5 & CSS3", href: "/trilha/html-css" },
      { label: "CSS Avançado & Animações", href: "/trilha/css-avancado" },
      { label: "Web Completo", href: "/trilha/web" },
    ],
  },
  {
    title: "SQL, Infra & Escala",
    links: [
      { label: "SQL — PostgreSQL (50 ex)", href: "/trilha/postgresql" },
      { label: "SQL — MySQL (50 ex)", href: "/trilha/mysql" },
      { label: "SQL — Oracle & PL/SQL (50 ex)", href: "/trilha/oracle" },
      { label: "Git & GitHub", href: "/trilha/git-github" },
      { label: "HTTP, REST & APIs", href: "/trilha/http-apis" },
      { label: "Linux & Terminal (Bash)", href: "/trilha/linux-terminal" },
      { label: "DevOps & Infraestrutura", href: "/trilha/devops" },
      { label: "Segurança & AppSec", href: "/trilha/seguranca" },
      { label: "System Design & Escala", href: "/trilha/system-design" },
    ],
  },
  {
    title: "Ferramentas & Conta",
    links: [
      { label: "Avaliação Diagnóstica", href: "/diagnostico" },
      { label: "Mapa de Carreiras", href: "/roadmap" },
      { label: "Laboratório Profissional", href: "/lab" },
      { label: "Desafios Rápidos", href: "/desafios" },
      { label: "Playground Livre", href: "/playground" },
      { label: "Cola Dev (Sintaxe)", href: "/cola" },
      { label: "Ranking & Pódio", href: "/ranking" },
      { label: "Mural da Comunidade", href: "/comunidade" },
      { label: "Meu Painel & Conquistas", href: "/perfil" },
    ],
  },
];

export function SiteFooter() {
  const pathname = usePathname() ?? "";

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
    <footer
      className={`${s.root} mt-20 border-t ${s.line} pb-16 md:pb-0`}
      style={{ flex: "none", minHeight: 0 }}
    >
      <div className="mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-8">
        {/* Card CTA Isométrico */}
        <div className={`${s.stage} mt-10 p-6 sm:p-8`}>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="space-y-2">
              <span className={s.pillBrand}>Orientação de Estudos</span>
              <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                Não sabe por onde começar ou qual carreira seguir?
              </h2>
              <p className={`${s.muted} max-w-xl text-sm leading-relaxed`}>
                Faça o diagnóstico rápido de 2 minutos para descobrir sua trilha ideal ou explore a
                sequência guiada no mapa de carreiras.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/diagnostico" className={s.btnBrand}>
                <Target className="h-4 w-4" aria-hidden="true" />
                Fazer diagnóstico
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/roadmap" className={s.btn}>
                <MapIcon className="h-4 w-4" aria-hidden="true" />
                Mapa de carreiras
              </Link>
            </div>
          </div>
        </div>

        {/* Colunas do Rodapé */}
        <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <Link href="/" className={s.brand}>
              <span className={s.brandMark} aria-hidden="true">
                <Code2 className="h-4 w-4" />
              </span>
              <span className="text-base font-bold tracking-tight">Formação Dev</span>
            </Link>
            <p className={`${s.muted} max-w-sm text-sm leading-relaxed`}>
              Bancada prática e gratuita para aprender Java 25, Spring Boot, JavaScript, React &amp;
              Next.js, HTML/CSS, SQL (PostgreSQL, MySQL e Oracle), Linux, DevOps, Segurança e System
              Design escrevendo código real no navegador.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className={s.pillBrand}>
                <Layers className="h-3 w-3" aria-hidden="true" />
                603 Exercícios · 17 Trilhas
              </span>
              <span className={s.pill}>
                <Terminal className="h-3 w-3" aria-hidden="true" />
                Execução no Navegador
              </span>
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <nav
              key={col.title}
              aria-label={col.title}
              className="space-y-3 lg:col-span-2 first-of-type:lg:col-span-3 [&:nth-of-type(2)]:lg:col-span-3"
            >
              <p className={`${s.mono} text-[11px] font-bold uppercase tracking-[0.12em]`}>
                {col.title}
              </p>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`${s.muted} text-[13px] transition-colors hover:text-foreground hover:underline underline-offset-4`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div
          className={`flex flex-col items-center justify-between gap-2 border-t ${s.line} py-5 text-xs ${s.muted} sm:flex-row`}
        >
          <span className={s.mono}>© {year} Formação Dev · 100% gratuito</span>
          <span>Aprender programação vendo cada peça funcionar na prática.</span>
        </div>
      </div>
    </footer>
  );
}
