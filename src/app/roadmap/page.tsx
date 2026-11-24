"use client";

import Link from "next/link";
import {
  ArrowRight,
  Braces,
  CheckCircle2,
  Coffee,
  Database,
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
    total: 30,
    hours: "~16h práticas",
    icon: Layout,
    summary:
      "Comece entendendo como páginas reais são estruturadas e estilizadas com semântica, Box Model, Flexbox, CSS Grid e design responsivo.",
    skills: ["HTML5 Semântico", "Box Model", "Flexbox", "CSS Grid", "Media Queries"],
  },
  {
    step: 2,
    slug: "js",
    title: "Etapa 2 — Lógica de Programação (JavaScript)",
    total: 60,
    hours: "~28h práticas",
    icon: Braces,
    summary:
      "Domine raciocínio lógico, variáveis, estruturas condicionais, laços de repetição, funções, arrays (`map`, `filter`, `reduce`) e objetos.",
    skills: ["Variáveis & Tipos", "Condicionais", "Loops", "Funções", "Arrays & Objetos"],
  },
  {
    step: 3,
    slug: "web",
    title: "Etapa 3 — Aplicações Web Interativas (DOM & APIs)",
    total: 35,
    hours: "~22h práticas",
    icon: Globe,
    summary:
      "Conecte HTML, CSS e JavaScript manipulando o DOM, ouvindo eventos, validando formulários, persistindo dados no `localStorage` e criando mini-apps.",
    skills: ["Manipulação de DOM", "Eventos", "Formulários", "LocalStorage", "Mini-Apps"],
  },
  {
    step: 4,
    slug: "java",
    title: "Etapa 4 — Engenharia Backend & POO (Java 25)",
    total: 60,
    hours: "~34h práticas",
    icon: Coffee,
    summary:
      "Dê o salto para tipagem estática forte, coleções, tratamento de dados e Orientação a Objetos moderna com Java 25.",
    skills: ["Tipagem Forte", "Métodos", "ArrayList & Map", "Classes & POO", "Records & Streams"],
  },
  {
    step: 5,
    slug: "mysql",
    title: "Etapa 5 — MySQL (Banco de Dados SQL)",
    total: 50,
    hours: "~24h práticas",
    icon: Database,
    summary:
      "Domine SQL relacional do zero: SELECT, filtros, funções MySQL, agregações GROUP BY/HAVING, JOINs multi-tabela, DDL/DML, índices, views e triggers.",
    skills: ["SELECT & WHERE", "JOINs", "GROUP BY & HAVING", "AUTO_INCREMENT", "Views & Triggers"],
  },
  {
    step: 6,
    slug: "postgresql",
    title: "Etapa 6 — PostgreSQL (SQL Avançado)",
    total: 50,
    hours: "~26h práticas",
    icon: Database,
    summary:
      "Avance com recursos modernos do Postgres: ILIKE, COALESCE, JSONB, CTEs com WITH, índices GIN/B-Tree, transações MVCC e análise de performance.",
    skills: ["ILIKE & COALESCE", "JSONB & SERIAL", "CTEs (WITH)", "JOINs Avançados", "Transações & EXPLAIN"],
  },
  {
    step: 7,
    slug: "oracle",
    title: "Etapa 7 — Oracle SQL & PL/SQL",
    total: 50,
    hours: "~26h práticas",
    icon: Database,
    summary:
      "Prepare-se para ambientes corporativos Oracle: DUAL, SYSDATE, NVL, ROWNUM/FETCH FIRST, VARCHAR2/NUMBER, Sequences, Views e blocos PL/SQL.",
    skills: ["DUAL & SYSDATE", "NVL & ROWNUM", "Sequences", "JOINs Corporativos", "PL/SQL & Triggers"],
  },
  {
    step: 8,
    slug: "linux-terminal",
    title: "Etapa 8 — Linux & Terminal (Bash)",
    total: 30,
    hours: "~18h práticas",
    icon: Terminal,
    summary:
      "Domine a linha de comando do zero: navegação, arquivos, redirecionamento, pipes, grep, sed, awk, permissões, backups e automação em Bash.",
    skills: ["Navegação & Arquivos", "Pipes & Filtros", "grep / sed / awk", "chmod", "Shell Script"],
  },
  {
    step: 9,
    slug: "devops",
    title: "Etapa 9 — DevOps & Infraestrutura",
    total: 30,
    hours: "~20h práticas",
    icon: Server,
    summary:
      "Prepare aplicações para produção: .env, logs estruturados, Dockerfile multi-stage, Compose, CI/CD, Kubernetes, observabilidade, SLOs e deploy.",
    skills: ["Docker Multi-Stage", "CI/CD YAML", "Kubernetes", "Métricas & SLO", "Blue-Green & Canary"],
  },
  {
    step: 10,
    slug: "seguranca",
    title: "Etapa 10 — Segurança & AppSec (DevSecOps)",
    total: 30,
    hours: "~20h práticas",
    icon: ShieldCheck,
    summary:
      "Encontre vazamentos (LGPD), defenda código contra SQLi, XSS, CSRF, SSRF, valide JWT/RBAC, implemente rate limiting e faça forense de logs.",
    skills: ["LGPD & Secrets", "OWASP (SQLi/XSS/CSRF)", "Hash & JWT", "RBAC & CSP", "Forense & Hardening"],
  },
  {
    step: 11,
    slug: "system-design",
    title: "Etapa 11 — System Design & Arquitetura Escalável",
    total: 12,
    hours: "~12h interativas",
    icon: Server,
    summary:
      "Aprenda visualmente passo-a-passo como sistemas escalam para milhões de usuários: Load Balancers, Cache-Aside, CDN, Sharding, Filas, Rate Limiting e Case Studies.",
    skills: ["Escala & Load Balancing", "Cache & CDN", "Consistent Hashing", "Filas & Circuit Breaker", "URL Shortener & Feed"],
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

      {/* Etapa 6 — Preparação para o Mercado de Trabalho */}
      <SpotlightCard className="p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="primary">Etapa 6 — Mercado de Trabalho (~16h)</Badge>
          <div className="flex flex-wrap gap-2">
            <Link href="/diagnostico">
              <Button variant="outline" size="sm">Fazer Avaliação Diagnóstica</Button>
            </Link>
            <Link href="/lab">
              <Button variant="brand" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                Abrir Laboratório Profissional
              </Button>
            </Link>
          </div>
        </div>
        <h2 className="text-xl font-bold text-foreground">
          Preparação para Equipes Reais, Portfólio e Entrevistas Técnicas
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Consolide sua transição para o mercado unindo prática técnica com rotina de engenharia: Scrum/Kanban, leitura de documentação, inglês técnico, uso consciente de IA (validar, testar e compreender todo código gerado), GitHub profissional, portfólio público e simulações de entrevistas.
        </p>
        <div className="flex flex-wrap gap-2">
          {[
            "Scrum & Kanban",
            "Papéis (Dev, QA, PO, Tech Lead)",
            "Requisitos & Regras de Negócio",
            "Leitura de Documentação",
            "Uso Consciente de IA",
            "GitHub Profissional",
            "Portfólio Público (/dev)",
            "Currículo & LinkedIn",
            "Entrevistas Técnicas",
          ].map((topic) => (
            <span
              key={topic}
              className="rounded-md border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground/90"
            >
              {topic}
            </span>
          ))}
        </div>
      </SpotlightCard>
    </main>
  );
}
