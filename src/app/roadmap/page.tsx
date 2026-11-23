"use client";

import Link from "next/link";
import {
  ArrowRight,
  Braces,
  CheckCircle2,
  Coffee,
  Globe,
  Layout,
  Play,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { Badge, Button, Progress } from "lopes-ui";
import { usePlatform } from "@/context/PlatformContext";
import { SpotlightCard } from "@/components/tech/SpotlightCard";

const STAGES = [
  {
    step: 1,
    slug: "html-css",
    title: "Etapa 1 — Fundamentos Visuais (HTML5 & CSS3)",
    total: 15,
    hours: "~8h práticas",
    icon: Layout,
    summary:
      "Comece entendendo como páginas reais são estruturadas e estilizadas com semântica, Box Model, Flexbox, CSS Grid e design responsivo.",
    skills: ["HTML5 Semântico", "Box Model", "Flexbox", "CSS Grid", "Media Queries"],
  },
  {
    step: 2,
    slug: "js",
    title: "Etapa 2 — Lógica de Programação (JavaScript)",
    total: 50,
    hours: "~22h práticas",
    icon: Braces,
    summary:
      "Domine raciocínio lógico, variáveis, estruturas condicionais, laços de repetição, funções, arrays (`map`, `filter`, `reduce`) e objetos.",
    skills: ["Variáveis & Tipos", "Condicionais", "Loops", "Funções", "Arrays & Objetos"],
  },
  {
    step: 3,
    slug: "web",
    title: "Etapa 3 — Aplicações Web Interativas (DOM & APIs)",
    total: 25,
    hours: "~15h práticas",
    icon: Globe,
    summary:
      "Conecte HTML, CSS e JavaScript manipulando o DOM, ouvindo eventos, validando formulários, persistindo dados no `localStorage` e criando mini-apps.",
    skills: ["Manipulação de DOM", "Eventos", "Formulários", "LocalStorage", "Mini-Apps"],
  },
  {
    step: 4,
    slug: "java",
    title: "Etapa 4 — Engenharia Backend & POO (Java 25)",
    total: 50,
    hours: "~28h práticas",
    icon: Coffee,
    summary:
      "Dê o salto para tipagem estática forte, coleções, tratamento de dados e Orientação a Objetos moderna com Java 25.",
    skills: ["Tipagem Forte", "Métodos", "ArrayList & Map", "Classes & POO", "Records & Streams"],
  },
  {
    step: 5,
    slug: "linux-terminal",
    title: "Etapa 5 — Linux & Terminal (Bash)",
    total: 20,
    hours: "~12h práticas",
    icon: Terminal,
    summary:
      "Domine a linha de comando do zero: navegação, arquivos, redirecionamento, pipes, grep, sed, awk, permissões e automação em Bash.",
    skills: ["Navegação & Arquivos", "Pipes & Filtros", "grep / sed / awk", "chmod", "Shell Script"],
  },
  {
    step: 6,
    slug: "devops",
    title: "Etapa 6 — DevOps & Infraestrutura",
    total: 15,
    hours: "~10h práticas",
    icon: Server,
    summary:
      "Aprenda a preparar aplicações para produção: variáveis .env, logs estruturados, Dockerfile multi-stage, Compose, CI/CD, healthchecks e estratégias de deploy.",
    skills: ["Twelve-Factor & .env", "Dockerfile", "Docker Compose", "CI/CD YAML", "Deploy & Health"],
  },
  {
    step: 7,
    slug: "seguranca",
    title: "Etapa 7 — Segurança & AppSec (DevSecOps)",
    total: 20,
    hours: "~14h práticas",
    icon: ShieldCheck,
    summary:
      "Encontre vazamentos de dados (LGPD), defenda código contra payloads reais (SQLi, XSS, Path Traversal, SSRF), valide JWT/IDOR e faça forense de logs.",
    skills: ["Secret Scanning & LGPD", "Defesa OWASP", "Hash & JWT", "Forense de Logs", "Hardening"],
  },
];

export default function RoadmapPage() {
  const { getTrackCompletedCount } = usePlatform();

  return (
    <main className="mx-auto w-full w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Mapa de Estudos Full-Stack
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-muted-foreground max-w-2xl">
          Não sabe por onde começar? Siga esta sequência planejada do zero até a Orientação a
          Objetos e aplicações interativas completas — 100% prática no navegador.
        </p>
      </div>

      <div className="relative space-y-5 md:pl-12">
        {/* Vertical Pipeline Spine (Desktop) */}
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute left-[15px] top-6 bottom-6 w-px bg-gradient-to-b from-brand/50 via-border to-border"
        />

        {STAGES.map((stage) => {
          const done = getTrackCompletedCount(stage.slug);
          const pct = Math.min(100, Math.round((done / stage.total) * 100));
          const Icon = stage.icon;
          const isDone = pct === 100;
          const isStarted = done > 0 && !isDone;

          return (
            <div key={stage.slug} className="relative">
              {/* Pipeline Step Node */}
              <div
                aria-hidden="true"
                className={`hidden md:flex absolute -left-12 top-7 h-8 w-8 items-center justify-center rounded-full border font-mono text-[11px] font-bold transition-colors ${
                  isDone
                    ? "border-success bg-success text-success-foreground shadow-xs"
                    : isStarted
                      ? "border-brand bg-brand-soft text-brand-soft-foreground ring-4 ring-brand/15"
                      : "border-border bg-surface text-muted-foreground"
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  String(stage.step).padStart(2, "0")
                )}
              </div>

              <SpotlightCard
                className={`scroll-reveal-card group rounded-2xl p-5 sm:p-6 ${
                  isDone
                    ? "border-success-border/70"
                    : isStarted
                      ? "border-brand-border"
                      : ""
                }`}
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="space-y-3 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="tech-spring-hover flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft text-brand-soft-foreground border border-brand-border group-hover:scale-105 group-hover:-rotate-3">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <Badge
                        variant={isDone ? "success" : isStarted ? "primary" : "neutral"}
                        className="px-2.5 py-0.5 text-xs"
                      >
                        {isDone
                          ? "Etapa Concluída"
                          : isStarted
                            ? "Em Andamento"
                            : `Passo ${stage.step} de ${STAGES.length}`}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {stage.total} exercícios · {stage.hours}
                      </span>
                    </div>

                    <div>
                      <h2 className="text-base sm:text-lg font-bold text-foreground">
                        {stage.title}
                      </h2>
                      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                        {stage.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {stage.skills.map((sk) => (
                        <span
                          key={sk}
                          className="rounded-md border border-border bg-surface-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="w-full lg:w-64 shrink-0 rounded-xl border border-border bg-surface-muted/50 p-4 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1 font-medium text-muted-foreground">
                        {isDone && <CheckCircle2 className="h-3.5 w-3.5 text-success" />}
                        {done}/{stage.total} concluídos
                      </span>
                      <span className="font-bold tabular-nums text-foreground">{pct}%</span>
                    </div>
                    <Progress
                      value={pct}
                      size="sm"
                      tone={isDone ? "success" : "primary"}
                    />
                    <Link href={`/trilha/${stage.slug}`} className="block">
                      <Button
                        variant={isStarted ? "brand" : "outline"}
                        size="sm"
                        fullWidth
                        leftIcon={<Play className="h-3.5 w-3.5" />}
                        rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                      >
                        {isDone
                          ? "Revisar Etapa"
                          : isStarted
                            ? "Continuar Etapa"
                            : "Acessar Trilha"}
                      </Button>
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          );
        })}
      </div>
    </main>
  );
}
