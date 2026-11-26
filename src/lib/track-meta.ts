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
    description: "Do desacoplamento e IoC/DI até APIs REST completas: DTOs/Records, Bean Validation, @ControllerAdvice, BigDecimal, transações, concorrência, RBAC/JWT e testes.",
    language: "java",
    folder: "formacaoSpringBoot",
    exercisesDir: "exercicios",
    badge: "24 exercícios",
    prerequisites: ["java", "http-apis", "postgresql"],
  },
  {
    slug: "react-nextjs",
    title: "Frontend Moderno (React & Next.js)",
    description: "Da UI declarativa e TypeScript ao Next.js App Router: Props, imutabilidade, Hooks, pegadinhas de re-render, Context, Server vs Client Components e dashboards.",
    language: "html",
    folder: "formacaoReactNext",
    exercisesDir: "exercicios",
    badge: "24 exercícios",
    prerequisites: ["html-css", "js", "web"],
  },
  {
    slug: "java",
    title: "Java 25",
    description: "Os 8 tipos primitivos, Wrappers, Stack vs Heap, pegadinhas clássicas, condicionais, métodos, os 4 pilares de POO, laços, coleções, exceções e Java 25 moderno.",
    language: "java",
    folder: "formacaoJava",
    exercisesDir: "src/main/java/formacao/exercicios",
    badge: "90 exercícios",
  },
  {
    slug: "js",
    title: "JavaScript (Node.js)",
    description: "Os 7 primitivos, coerção e pegadinhas, curto-circuito, funções, closures, classes e 4 pilares de POO, laços, Arrays/Set/Map e async/await.",
    language: "javascript",
    folder: "formacaoJs",
    exercisesDir: "src/exercicios",
    badge: "84 exercícios",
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
    description: "Revisão prática de fundamentos (HTML semântico, especificidade, Box Model, display, unidades e position) até shorthands, CSS Nesting, :has(), 3D, @keyframes e Container Queries.",
    language: "html",
    folder: "formacaoCssAvancado",
    exercisesDir: "exercicios",
    badge: "30 exercícios",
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
    description: "Processos, portas, exit codes, variáveis de ambiente, logs JSON, Docker multi-stage, Compose, CI/CD, Kubernetes, observabilidade e SRE.",
    language: "javascript",
    folder: "formacaoDevops",
    exercisesDir: "exercicios",
    badge: "36 exercícios",
  },
  {
    slug: "seguranca",
    title: "Segurança & AppSec",
    description: "Tríade CIA, allowlist vs blocklist, encoding vs hashing, LGPD, OWASP Top 10, defesa contra SQLi/XSS/CSRF/SSRF, JWT, RBAC e forense.",
    language: "javascript",
    folder: "formacaoSeguranca",
    exercisesDir: "exercicios",
    badge: "36 exercícios",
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
