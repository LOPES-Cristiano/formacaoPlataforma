export type TrackSlug = "java" | "js" | "html-css" | "web";

export interface TrackMeta {
  slug: TrackSlug;
  title: string;
  description: string;
  language: "java" | "javascript" | "html";
  folder: string;
  exercisesDir: string;
  badge: string;
}

export interface ExerciseData {
  slug: string;
  number: number;
  title: string;
  readme: string;
  steps: string[];
  expectedOutput?: string;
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
];
