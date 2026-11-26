import type { TrackSlug } from "@/lib/track-meta";

export type CareerPathId =
  | "todas"
  | "full-stack"
  | "front-end"
  | "back-end"
  | "dados-sql"
  | "devsecops";

export interface CareerPath {
  id: CareerPathId;
  title: string;
  subtitle: string;
  targetRole: string;
  estimatedHours: number;
  badge: string;
  trackSlugs: TrackSlug[];
}

export const CAREER_PATHS: CareerPath[] = [
  {
    id: "todas",
    title: "Todas as Trilhas",
    subtitle: "Explore livremente todas as 17 tecnologias e etapas da formação completa.",
    targetRole: "Formação Completa",
    estimatedHours: 376,
    badge: "17 trilhas",
    trackSlugs: [
      "introducao",
      "git-github",
      "http-apis",
      "java",
      "js",
      "html-css",
      "css-avancado",
      "web",
      "postgresql",
      "mysql",
      "oracle",
      "spring-boot",
      "react-nextjs",
      "linux-terminal",
      "devops",
      "seguranca",
      "system-design",
    ],
  },
  {
    id: "full-stack",
    title: "Desenvolvedor Full-Stack",
    subtitle:
      "Da Etapa 0 ao Full-Stack profissional: Git, HTTP/APIs, React & Next.js, Java & Spring Boot, PostgreSQL (núcleo SQL), DevOps e System Design.",
    targetRole: "Engenheiro Full-Stack Jr/Pleno",
    estimatedHours: 295,
    badge: "Mais popular",
    trackSlugs: [
      "introducao",
      "html-css",
      "css-avancado",
      "js",
      "web",
      "git-github",
      "http-apis",
      "postgresql",
      "java",
      "spring-boot",
      "react-nextjs",
      "devops",
      "system-design",
    ],
  },
  {
    id: "front-end",
    title: "Desenvolvedor Front-End",
    subtitle:
      "Domine HTML5, CSS3, JavaScript, Git, consumo de APIs REST e especialização em TypeScript, React & Next.js.",
    targetRole: "Dev Front-End",
    estimatedHours: 153,
    badge: "7 trilhas",
    trackSlugs: ["html-css", "css-avancado", "js", "web", "git-github", "http-apis", "react-nextjs"],
  },
  {
    id: "back-end",
    title: "Engenheiro Back-End Java",
    subtitle:
      "Base sólida em Java 25, Git, HTTP/APIs, PostgreSQL (núcleo SQL), Spring Boot, Linux, DevOps, AppSec e System Design.",
    targetRole: "Engenheiro Back-End Java",
    estimatedHours: 210,
    badge: "9 trilhas",
    trackSlugs: ["java", "git-github", "http-apis", "postgresql", "spring-boot", "linux-terminal", "devops", "seguranca", "system-design"],
  },
  {
    id: "dados-sql",
    title: "Engenharia de Dados & SQL",
    subtitle:
      "Modelagem relacional, consultas analíticas, tuning, JSONB e PL/SQL em MySQL, PostgreSQL e Oracle.",
    targetRole: "Engenheiro de Dados & SQL",
    estimatedHours: 90,
    badge: "4 trilhas",
    trackSlugs: ["mysql", "postgresql", "oracle", "linux-terminal"],
  },
  {
    id: "devsecops",
    title: "DevOps & AppSec",
    subtitle:
      "Automação em Bash, pipelines CI/CD, Docker, hardening e defesa contra OWASP.",
    targetRole: "Engenheiro DevSecOps",
    estimatedHours: 100,
    badge: "4 trilhas",
    trackSlugs: ["linux-terminal", "devops", "seguranca", "js"],
  },
];

const CAREER_STORAGE_KEY = "formacao_selected_career_v1";

const VALID_CAREER_IDS = new Set<CareerPathId>(
  CAREER_PATHS.map((career) => career.id)
);

export function getCareerById(id: CareerPathId): CareerPath {
  return CAREER_PATHS.find((career) => career.id === id) ?? CAREER_PATHS[0];
}

export function getSavedCareer(): CareerPathId {
  if (typeof window === "undefined") return "todas";
  try {
    const raw = window.localStorage.getItem(CAREER_STORAGE_KEY);
    if (raw && VALID_CAREER_IDS.has(raw as CareerPathId)) {
      return raw as CareerPathId;
    }
    return "todas";
  } catch {
    return "todas";
  }
}

export function saveCareer(id: CareerPathId): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CAREER_STORAGE_KEY, id);
  } catch {
    // ignore storage quota or privacy-mode errors
  }
}
