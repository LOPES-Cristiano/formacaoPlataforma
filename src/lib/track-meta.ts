import type { ExercisePracticalContext, TrackTopic } from "./track-curriculum";
import type { ExerciseGuide } from "./exercise-guides";
import type { ExerciseConcept } from "./exercise-concepts";

export interface ExerciseSections {
  /** Seção "Objetivo" do README */
  objective: string;
  /** Seção "Conceito (Aprenda antes de codar)" quando presente no README */
  concept: string;
  /** Seção "O que fazer" do README */
  instructions: string;
  /** Seção "Dica" quando presente no README */
  hint: string;
  /** Seção "Resultado esperado" do README (com texto + bloco de código) */
  expected: string;
}

export type TrackSlug =
  | "introducao"
  | "git-github"
  | "http-apis"
  | "spring-boot"
  | "react-nextjs"
  | "java"
  | "js"
  | "html-css"
  | "css-avancado"
  | "web"
  | "linux-terminal"
  | "devops"
  | "seguranca"
  | "mysql"
  | "postgresql"
  | "oracle"
  | "system-design";

export type TrackLanguage = "java" | "javascript" | "html" | "bash" | "sql" | "interactive";

export interface TrackMeta {
  slug: TrackSlug;
  title: string;
  description: string;
  language: TrackLanguage;
  folder: string;
  exercisesDir: string;
  badge: string;
  prerequisites?: TrackSlug[];
}

export interface ExerciseSummary {
  slug: string;
  number: number;
  title: string;
  topic: TrackTopic;
  practicalContext: ExercisePracticalContext | null;
}

export interface ExerciseData {
  slug: string;
  number: number;
  title: string;
  topic: TrackTopic;
  practicalContext: ExercisePracticalContext | null;
  guide: ExerciseGuide | null;
  concepts: ExerciseConcept[];
  sections: ExerciseSections;
  readme: string;
  steps: string[];
  expectedOutput?: string;
  language?: TrackLanguage;
  fixtures?: Record<string, string>;
  starterCode: string;
  starterCss?: string;
  starterJs?: string;
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
  };
}

export const TRACKS: TrackMeta[] = [
  {
    slug: "introducao",
    title: "Etapa 0 — Introdução à Tecnologia",
    description: "Do zero absoluto sem código: como computadores, internet, HTTP e lógica de programação funcionam.",
    language: "interactive",
    folder: "formacaoIntroducao",
    exercisesDir: "exercicios",
    badge: "12 aulas interativas",
  },
  {
    slug: "git-github",
    title: "Git & GitHub",
    description: "Versionamento, commits, branches, merge, resolução de conflitos simulada, PRs, stash, revert e releases.",
    language: "interactive",
    folder: "formacaoGitGithub",
    exercisesDir: "exercicios",
    badge: "8 laboratórios",
    prerequisites: ["introducao"],
  },
  {
    slug: "http-apis",
    title: "HTTP, REST & APIs",
    description: "Requisições GET/POST/PUT/DELETE, status codes, headers, query/path params, JWT, CORS, paginação e OpenAPI.",
    language: "interactive",
    folder: "formacaoHttpApis",
    exercisesDir: "exercicios",
    badge: "8 laboratórios",
    prerequisites: ["introducao"],
  },
  {
    slug: "spring-boot",
    title: "Backend Java & Spring Boot",
    description: "IoC/DI, Controllers REST, DTOs/Records, Bean Validation, exceções globais, transações, JWT/RBAC e testes.",
    language: "java",
    folder: "formacaoSpringBoot",
    exercisesDir: "exercicios",
    badge: "10 projetos",
    prerequisites: ["java", "http-apis", "postgresql"],
  },
  {
    slug: "react-nextjs",
    title: "Frontend Moderno (React & Next.js)",
    description: "TypeScript, componentes, props/state, hooks, formulários, Context, App Router, Server vs Client Components e dashboard.",
    language: "html",
    folder: "formacaoReactNext",
    exercisesDir: "exercicios",
    badge: "10 projetos",
    prerequisites: ["html-css", "js", "web"],
  },
  {
    slug: "java",
    title: "Java 25",
    description: "Lógica, tipos primitivos, listas, métodos, POO, Streams, Records e APIs modernas.",
    language: "java",
    folder: "formacaoJava",
    exercisesDir: "src/main/java/formacao/exercicios",
    badge: "60 exercícios",
  },
  {
    slug: "js",
    title: "JavaScript (Node.js)",
    description: "Lógica, funções, arrays, objetos, async/await, closures e manipulação avançada de dados.",
    language: "javascript",
    folder: "formacaoJs",
    exercisesDir: "src/exercicios",
    badge: "60 exercícios",
  },
  {
    slug: "html-css",
    title: "HTML5 & CSS3",
    description: "Semântica, Box Model, Flexbox, CSS Grid, variáveis, animações, acessibilidade e layouts modernos.",
    language: "html",
    folder: "formacaoHtmlCss",
    exercisesDir: "exercicios",
    badge: "30 exercícios",
  },
  {
    slug: "css-avancado",
    title: "CSS Avançado, UI & Animações",
    description: "Shorthands multi-valor (margin, border-radius, box-shadow), CSS Nesting, :has(), transformações 3D, @keyframes, Scroll Animations e Container Queries.",
    language: "html",
    folder: "formacaoCssAvancado",
    exercisesDir: "exercicios",
    badge: "24 exercícios",
    prerequisites: ["html-css"],
  },
  {
    slug: "web",
    title: "Web Completo",
    description: "DOM, eventos, formulários, localStorage, Fetch API, Drag & Drop, SPA e mini-apps reais.",
    language: "html",
    folder: "formacaoWeb",
    exercisesDir: "exercicios",
    badge: "35 exercícios",
  },
  {
    slug: "mysql",
    title: "MySQL (SQL & Modelagem)",
    description: "Consultas SELECT, filtros, JOINs, agregações, índices, views, triggers, procedures e tuning no MySQL.",
    language: "sql",
    folder: "formacaoMysql",
    exercisesDir: "exercicios",
    badge: "50 exercícios",
  },
  {
    slug: "postgresql",
    title: "PostgreSQL (SQL Avançado)",
    description: "Tipos avançados, JSONB, CTEs, Window Functions, Full-Text Search, transações MVCC e performance.",
    language: "sql",
    folder: "formacaoPostgresql",
    exercisesDir: "exercicios",
    badge: "50 exercícios",
  },
  {
    slug: "oracle",
    title: "Oracle SQL & PL/SQL",
    description: "DUAL, NVL/DECODE, funções analíticas, sequences, blocos PL/SQL, cursores, packages e triggers.",
    language: "sql",
    folder: "formacaoOracle",
    exercisesDir: "exercicios",
    badge: "50 exercícios",
  },
  {
    slug: "linux-terminal",
    title: "Linux & Terminal (Bash)",
    description: "Linha de comando, arquivos, pipes, grep/sed/awk, permissões, processos, backups e shell scripting.",
    language: "bash",
    folder: "formacaoLinuxTerminal",
    exercisesDir: "exercicios",
    badge: "30 exercícios",
  },
  {
    slug: "devops",
    title: "DevOps & Infraestrutura",
    description: "Variáveis de ambiente, logs, Docker multi-stage, Compose, CI/CD, Kubernetes, IaC, SLOs e deploy.",
    language: "javascript",
    folder: "formacaoDevops",
    exercisesDir: "exercicios",
    badge: "30 exercícios",
  },
  {
    slug: "seguranca",
    title: "Segurança & AppSec",
    description: "LGPD, OWASP Top 10, defesa contra SQLi/XSS/CSRF, criptografia, JWT, RBAC, forense e hardening.",
    language: "javascript",
    folder: "formacaoSeguranca",
    exercisesDir: "exercicios",
    badge: "30 exercícios",
  },
  {
    slug: "system-design",
    title: "System Design & Escala",
    description: "Arquitetura visual passo-a-passo: Load Balancing, Cache, CDN, Sharding, Filas, Rate Limiting e Sistemas Completos.",
    language: "javascript",
    folder: "formacaoSystemDesign",
    exercisesDir: "exercicios",
    badge: "12 aulas interativas",
  },
];
