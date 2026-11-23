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
  | "java"
  | "js"
  | "html-css"
  | "web"
  | "linux-terminal"
  | "devops"
  | "seguranca";

export type TrackLanguage = "java" | "javascript" | "html" | "bash";

export interface TrackMeta {
  slug: TrackSlug;
  title: string;
  description: string;
  language: TrackLanguage;
  folder: string;
  exercisesDir: string;
  badge: string;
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
    slug: "java",
    title: "Java 25",
    description: "Lógica, tipos primitivos, listas, métodos e Orientação a Objetos.",
    language: "java",
    folder: "formacaoJava",
    exercisesDir: "src/main/java/formacao/exercicios",
    badge: "50 exercícios",
  },
  {
    slug: "js",
    title: "JavaScript (Node.js)",
    description: "Lógica, funções, arrays, objetos e manipulação de dados.",
    language: "javascript",
    folder: "formacaoJs",
    exercisesDir: "src/exercicios",
    badge: "50 exercícios",
  },
  {
    slug: "html-css",
    title: "HTML5 & CSS3",
    description: "Semântica, Box Model, Flexbox, CSS Grid e responsividade.",
    language: "html",
    folder: "formacaoHtmlCss",
    exercisesDir: "exercicios",
    badge: "15 exercícios",
  },
  {
    slug: "web",
    title: "Web Completo",
    description: "DOM, eventos, formulários, localStorage, fetch API e mini-apps.",
    language: "html",
    folder: "formacaoWeb",
    exercisesDir: "exercicios",
    badge: "25 exercícios",
  },
  {
    slug: "linux-terminal",
    title: "Linux & Terminal (Bash)",
    description: "Linha de comando, arquivos, pipes, grep/sed/awk, permissões e shell scripting.",
    language: "bash",
    folder: "formacaoLinuxTerminal",
    exercisesDir: "exercicios",
    badge: "20 exercícios",
  },
  {
    slug: "devops",
    title: "DevOps & Infraestrutura",
    description: "Variáveis de ambiente, logs, Dockerfile, Compose, CI/CD, healthcheck e deploy.",
    language: "javascript",
    folder: "formacaoDevops",
    exercisesDir: "exercicios",
    badge: "15 exercícios",
  },
  {
    slug: "seguranca",
    title: "Segurança & AppSec",
    description: "Dados expostos, LGPD, defesa contra payloads (OWASP), cripto, JWT, forense e hardening.",
    language: "javascript",
    folder: "formacaoSeguranca",
    exercisesDir: "exercicios",
    badge: "20 exercícios",
  },
];
