import type { TrackSlug } from "@/lib/track-meta";

export type CareerPathId =
  | "todas"
  | "full-stack"
  | "front-end"
  | "back-end"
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
    subtitle: "Explore livremente todas as 7 tecnologias da formação completa.",
    targetRole: "Formação Completa",
    estimatedHours: 140,
    badge: "7 trilhas",
    trackSlugs: [
      "java",
      "js",
      "html-css",
      "web",
      "linux-terminal",
      "devops",
      "seguranca",
    ],
  },
  {
    id: "full-stack",
    title: "Desenvolvedor Full-Stack",
    subtitle:
      "Do front-end responsivo ao back-end em Java, Linux e deploy em produção.",
    targetRole: "Engenheiro Full-Stack Jr/Pleno",
    estimatedHours: 120,
    badge: "Mais popular",
    trackSlugs: ["html-css", "js", "web", "java", "linux-terminal", "devops"],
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
      "Base sólida em Java 25, linha de comando Linux, containers e segurança de APIs.",
    targetRole: "Engenheiro Back-End Java",
    estimatedHours: 85,
    badge: "4 trilhas",
    trackSlugs: ["java", "linux-terminal", "devops", "seguranca"],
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
