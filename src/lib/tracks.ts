import fs from "node:fs";
import path from "node:path";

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

function getRepoRoot(): string {
  return path.join(process.cwd(), "trilhas");
}

export function getTrack(slug: string): TrackMeta | undefined {
  return TRACKS.find((t) => t.slug === slug);
}

export function getTrackExercises(slug: string): { slug: string; title: string }[] {
  const track = getTrack(slug);
  if (!track) return [];

  const baseDir = path.join(getRepoRoot(), track.folder, track.exercisesDir);
  if (!fs.existsSync(baseDir)) return [];

  return fs
    .readdirSync(baseDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name.startsWith("ex"))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((d) => {
      const readmePath = path.join(baseDir, d.name, "README.md");
      let title = d.name.toUpperCase();
      if (fs.existsSync(readmePath)) {
        const firstLine = fs.readFileSync(readmePath, "utf-8").split("\n")[0] ?? "";
        title = firstLine.replace(/^#\s*/, "").trim() || title;
      }
      return { slug: d.name, title };
    });
}

export function getExerciseDetail(trackSlug: string, exSlug: string): ExerciseData | null {
  const track = getTrack(trackSlug);
  if (!track) return null;

  const exDir = path.join(getRepoRoot(), track.folder, track.exercisesDir, exSlug);
  if (!fs.existsSync(exDir)) return null;

  const readmePath = path.join(exDir, "README.md");
  const readme = fs.existsSync(readmePath) ? fs.readFileSync(readmePath, "utf-8") : "";
  const firstLine = readme.split("\n")[0] ?? exSlug;
  const title = firstLine.replace(/^#\s*/, "").trim();
  const num = Number.parseInt(exSlug.replace(/\D/g, ""), 10) || 1;
  const padded = String(num).padStart(2, "0");

  let starterCode = "";
  let starterCss: string | undefined;
  let starterJs: string | undefined;

  if (track.slug === "java") {
    const file = path.join(exDir, `Exercicio${padded}.java`);
    starterCode = fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "";
  } else if (track.slug === "js") {
    const file = path.join(exDir, `exercicio${padded}.js`);
    starterCode = fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "";
  } else {
    const htmlFile = path.join(exDir, "index.html");
    const cssFile = path.join(exDir, "style.css");
    const jsFile = path.join(exDir, "script.js");
    starterCode = fs.existsSync(htmlFile) ? fs.readFileSync(htmlFile, "utf-8") : "";
    starterCss = fs.existsSync(cssFile) ? fs.readFileSync(cssFile, "utf-8") : undefined;
    starterJs = fs.existsSync(jsFile) ? fs.readFileSync(jsFile, "utf-8") : undefined;
  }

  return {
    slug: exSlug,
    number: num,
    title,
    readme,
    starterCode,
    starterCss,
    starterJs,
    quiz: {
      question: `Sobre o ${title}: qual é a melhor prática antes de enviar sua resolução?`,
      options: [
        "Alterar os arquivos originais do exercício diretamente",
        "Copiar os arquivos para resolucao/<seu-nome>/, testar e validar a saída",
        "Apagar o README.md do exercício",
      ],
      correctIndex: 1,
    },
  };
}
