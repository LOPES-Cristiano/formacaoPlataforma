"use client";

import Link from "next/link";
import {
  ArrowRight,
  Braces,
  Briefcase,
  CheckCircle2,
  Coffee,
  Database,
  Globe,
  Layout,
  Map as MapIcon,
  Play,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { Button } from "lopes-ui";
import { usePlatform } from "@/context/PlatformContext";
import { PageHeader } from "@/components/tech/PageHeader";
import { Pill } from "@/components/tech/Pill";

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

function plain(text: string): string {
  return text.replace(/`/g, "");
}

function shortTitle(title: string): string {
  return title.replace(/^Etapa \d+\s—\s/, "");
}

export default function RoadmapPage() {
  const { getTrackCompletedCount } = usePlatform();

  const progress = STAGES.map((stage) => {
    const done = getTrackCompletedCount(stage.slug);
    const pct = Math.min(100, Math.round((done / stage.total) * 100));
    return { done, pct, isDone: pct === 100, isStarted: done > 0 && pct < 100 };
  });

  // Etapa atual: a primeira em andamento; senao a primeira nao concluida.
  const startedIdx = progress.findIndex((p) => p.isStarted);
  const currentIdx = startedIdx >= 0 ? startedIdx : progress.findIndex((p) => !p.isDone);

  const totalExercises = STAGES.reduce((acc, s) => acc + s.total, 0);
  const totalHours = STAGES.reduce((acc, s) => acc + (parseInt(s.hours.replace(/\D/g, ""), 10) || 0), 0);
  const doneStages = progress.filter((p) => p.isDone).length;

  return (
    <main className="mx-auto w-full max-w-[1280px] space-y-14 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <PageHeader
        eyebrow="Mapa de estudos"
        icon={MapIcon}
        title={
          <>
            Do zero ao <span className="text-gradient">full-stack</span>, passo a passo.
          </>
        }
        description="Uma sequência planejada, do HTML e CSS até backend, bancos de dados, DevOps e arquitetura. 100% prática, direto no navegador."
        stats={[
          { label: "Etapas", value: STAGES.length },
          { label: "Exercícios", value: totalExercises },
          { label: "Horas práticas", value: `~${totalHours}h` },
          { label: "Concluídas", value: `${doneStages}/${STAGES.length}` },
        ]}
        actions={
          <Link href="/diagnostico">
            <Button variant="outline" size="lg">
              Não sei meu nível
            </Button>
          </Link>
        }
      />

      <ol className="relative grid gap-x-24 gap-y-6 lg:grid-cols-2 lg:items-start">
        {/* Espinha central (desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-1/2 top-6 hidden w-px -translate-x-1/2 bg-gradient-to-b from-brand/60 via-border to-border lg:block"
        />

        {STAGES.map((stage, i) => {
          const p = progress[i];
          const Icon = stage.icon;
          const isCurrent = i === currentIdx;
          const isRight = i % 2 === 1;

          return (
            <li
              key={stage.slug}
              className={`relative ${isRight ? "lg:mt-24" : ""}`}
            >
              {/* No da linha do tempo */}
              <span
                aria-hidden="true"
                className={`absolute top-8 hidden h-9 w-9 items-center justify-center rounded-full border-2 font-mono text-xs font-bold lg:flex ${
                  isRight ? "-left-[4.1rem]" : "-right-[4.1rem]"
                } ${
                  p.isDone
                    ? "border-emerald-500 bg-emerald-500 text-white"
                    : isCurrent
                    ? "border-brand bg-card text-brand ring-4 ring-brand/20"
                    : "border-border bg-card text-muted-foreground"
                }`}
              >
                {p.isDone ? <CheckCircle2 className="h-4 w-4" /> : String(stage.step).padStart(2, "0")}
              </span>

              <article
                className={`gb group relative space-y-5 rounded-2xl border bg-card/85 p-6 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-floating)] ${
                  isCurrent ? "border-brand/50 shadow-[0_0_0_4px_color-mix(in_oklab,var(--brand)_10%,transparent)]" : "border-border"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand ring-1 ring-brand/20 transition group-hover:scale-105">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {isCurrent && !p.isDone && (
                      <Pill variant="primary">{p.isStarted ? "Você está aqui" : "Próxima etapa"}</Pill>
                    )}
                    {p.isDone && <Pill variant="success">Concluída</Pill>}
                    <Pill variant="neutral">{stage.hours}</Pill>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Etapa {String(stage.step).padStart(2, "0")}
                  </p>
                  <h2 className="text-xl font-extrabold leading-tight tracking-tight text-foreground">
                    {shortTitle(stage.title)}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">{plain(stage.summary)}</p>
                </div>

                <ul className="flex flex-wrap gap-1.5">
                  {stage.skills.map((sk) => (
                    <li
                      key={sk}
                      className="rounded-full border border-border bg-surface-muted/60 px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                    >
                      {sk}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-3 border-t border-border/70 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  {p.done > 0 ? (
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground tabular-nums">
                          {p.done}/{stage.total} exercícios
                        </span>
                        <span className="font-bold tabular-nums text-foreground">{p.pct}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
                        <div
                          className={`h-full rounded-full ${p.isDone ? "bg-emerald-500" : "bg-brand"}`}
                          style={{ width: `${p.pct}%` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {stage.total} exercícios
                    </span>
                  )}

                  <Link href={`/trilha/${stage.slug}`} className="shrink-0">
                    <Button
                      variant={isCurrent && !p.isDone ? "brand" : "outline"}
                      size="sm"
                      leftIcon={isCurrent && !p.isDone ? <Play className="h-3.5 w-3.5" /> : undefined}
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                    >
                      {p.isDone ? "Revisar" : p.isStarted ? "Continuar" : "Abrir trilha"}
                    </Button>
                  </Link>
                </div>
              </article>
            </li>
          );
        })}
      </ol>

      {/* Etapa final: mercado de trabalho */}
      <section className="gb relative overflow-hidden rounded-3xl border border-border bg-card/85 p-6 backdrop-blur sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/15 blur-3xl"
        />
        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-7">
            <Pill variant="primary">
              <Briefcase className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Etapa final · Mercado de trabalho (~16h)
            </Pill>
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Prepare-se para equipes reais, portfólio e entrevistas.
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Una prática técnica com a rotina de engenharia: Scrum e Kanban, leitura de
              documentação, inglês técnico, uso consciente de IA, GitHub profissional e simulações de
              entrevista.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/lab">
                <Button variant="brand" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Abrir Laboratório Profissional
                </Button>
              </Link>
              <Link href="/diagnostico">
                <Button variant="outline" size="lg">
                  Fazer diagnóstico
                </Button>
              </Link>
            </div>
          </div>

          <ul className="flex flex-wrap gap-2 lg:col-span-5">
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
              <li
                key={topic}
                className="rounded-full border border-border bg-surface-muted/60 px-3 py-1.5 text-xs font-medium text-foreground/90"
              >
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
