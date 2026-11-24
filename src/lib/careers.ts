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
    subtitle: "Explore livremente todas as 11 tecnologias da formação completa.",
    targetRole: "Formação Completa",
    estimatedHours: 232,
    badge: "11 trilhas",
    trackSlugs: [
      "java",
      "js",
      "html-css",
      "web",
      "mysql",
      "postgresql",
      "oracle",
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
      "Do front-end responsivo ao back-end em Java, bancos SQL (PostgreSQL e MySQL), Linux, deploy e System Design.",
    targetRole: "Engenheiro Full-Stack Jr/Pleno",
    estimatedHours: 172,
    badge: "Mais popular",
    trackSlugs: [
      "html-css",
      "js",
      "web",
      "java",
      "postgresql",
      "mysql",
      "linux-terminal",
      "devops",
      "system-design",
    ],
  },
  {
    id: "front-end",
    title: "Desenvolvedor Front-End",
    subtitle:
      "Domine semântica HTML5, layouts modernos com CSS, JavaScript e mini-apps Web.",
    targetRole: "Dev Front-End",
    estimatedHours: 55,
    badge: "3 trilhas",
    trackSlugs: ["html-css", "js", "web"],
  },
  {
    id: "back-end",
    title: "Engenheiro Back-End Java",
    subtitle:
      "Base sólida em Java 25, bancos relacionais (PostgreSQL e MySQL), Linux, containers, AppSec e System Design.",
    targetRole: "Engenheiro Back-End Java",
    estimatedHours: 147,
    badge: "7 trilhas",
    trackSlugs: ["java", "postgresql", "mysql", "linux-terminal", "devops", "seguranca", "system-design"],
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
    estimatedHours: 75,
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
