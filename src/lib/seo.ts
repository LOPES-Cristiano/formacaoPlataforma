import type { Metadata } from "next";
import type { ExerciseData, ExerciseSummary, TrackMeta } from "./track-meta";
import { TRACKS } from "./track-meta";

export const SITE_NAME = "Formação Dev";
export const SITE_SHORT_NAME = "Formação Dev";
export const SITE_LOCALE = "pt_BR";
export const SITE_LANGUAGE = "pt-BR";
export const SITE_CREATOR = "Cristiano Lopes";
export const TOTAL_EXERCISES_LABEL = "195+";

export const DEFAULT_TITLE = "Formação Dev — Trilhas Práticas de Programação";
export const DEFAULT_DESCRIPTION =
  "Aprenda Java 25, JavaScript, HTML5, CSS3, Web, Linux/Bash, DevOps e Segurança na prática com 195+ exercícios interativos no navegador, quizzes, XP e soluções da comunidade.";

export const DEFAULT_KEYWORDS = [
  "aprender programação",
  "curso de programação grátis",
  "exercícios de programação",
  "Java 25",
  "JavaScript",
  "Node.js",
  "HTML5 e CSS3",
  "desenvolvimento web",
  "Linux e Bash",
  "DevOps",
  "Segurança AppSec",
  "OWASP",
  "playground de código online",
  "trilhas de programação",
  "Formação Dev",
];

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function getSiteUrl(): string {
  const fromEnv =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL;

  if (fromEnv && fromEnv.trim().length > 0) {
    return normalizeUrl(fromEnv);
  }

  return "https://formacaodev.com.br";
}

export function absoluteUrl(pathname: string): string {
  const base = getSiteUrl();
  if (!pathname || pathname === "/") return base;
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${base}${clean}`;
}

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
  type?: "website" | "article";
  ogImage?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  noIndex = false,
  type = "website",
  ogImage,
}: PageMetadataInput): Metadata {
  const canonical = path.startsWith("/") ? path : `/${path}`;
  const ogImgUrl = ogImage ?? "/opengraph-image";
  const twImgUrl = ogImage ?? "/twitter-image";

  return {
    title,
    description,
    keywords: keywords ? [...keywords, SITE_NAME] : undefined,
    alternates: {
      canonical,
    },
    openGraph: {
      type,
      locale: SITE_LOCALE,
      url: canonical,
      siteName: SITE_NAME,
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [
        {
          url: ogImgUrl,
          width: 1200,
          height: 630,
          alt: `${title} — ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [twImgUrl],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
          index: true,
          follow: true,
        },
  };
}

export function extractPlainTextFromMarkdown(markdown: string, maxLength = 160): string {
  const cleaned = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^#{1,6}\s+.*$/gm, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^[-*]\s+/gm, "")
    .replace(/^\d+\.\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();

  if (cleaned.length <= maxLength) return cleaned;
  return `${cleaned.slice(0, maxLength - 1).trimEnd()}…`;
}

export function buildOrganizationJsonLd() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: SITE_NAME,
    url,
    description: DEFAULT_DESCRIPTION,
    logo: absoluteUrl("/apple-icon"),
    sameAs: ["https://github.com/LOPES-Cristiano/formacaoPlataforma"],
  };
}

export function buildWebSiteJsonLd() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: "Formação Dev Plataforma",
    url,
    inLanguage: SITE_LANGUAGE,
    description: DEFAULT_DESCRIPTION,
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildTracksItemListJsonLd(tracks: TrackMeta[] = TRACKS) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Trilhas Práticas de Programação — Formação Dev",
    description: DEFAULT_DESCRIPTION,
    numberOfItems: tracks.length,
    itemListElement: tracks.map((track, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      url: absoluteUrl(`/trilha/${track.slug}`),
      item: {
        "@type": "Course",
        name: `Trilha ${track.title}`,
        description: track.description,
        url: absoluteUrl(`/trilha/${track.slug}`),
        inLanguage: SITE_LANGUAGE,
        isAccessibleForFree: true,
        provider: {
          "@type": "EducationalOrganization",
          name: SITE_NAME,
          url: getSiteUrl(),
        },
      },
    })),
  };
}

export function buildCourseJsonLd(track: TrackMeta, exercises: ExerciseSummary[]) {
  const url = absoluteUrl(`/trilha/${track.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `Trilha ${track.title}`,
    description: `${track.description} (${track.badge} práticos com execução no navegador).`,
    url,
    inLanguage: SITE_LANGUAGE,
    isAccessibleForFree: true,
    educationalLevel: "Beginner to Intermediate",
    provider: {
      "@type": "EducationalOrganization",
      name: SITE_NAME,
      url: getSiteUrl(),
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "BRL",
      availability: "https://schema.org/InStock",
      category: "Free",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: `PT${Math.max(6, Math.round(exercises.length * 0.5))}H`,
    },
    numberOfCredits: exercises.length,
  };
}

export function buildLearningResourceJsonLd(track: TrackMeta, detail: ExerciseData) {
  const url = absoluteUrl(`/trilha/${track.slug}/${detail.slug}`);
  const rawPurpose = detail.practicalContext?.purpose
    ? extractPlainTextFromMarkdown(detail.practicalContext.purpose, 160)
    : "";
  const description =
    rawPurpose ||
    extractPlainTextFromMarkdown(detail.readme, 160) ||
    `Exercício prático ${detail.number} da trilha ${track.title} na ${SITE_NAME}.`;

  return {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: `${detail.title} — ${track.title}`,
    description,
    url,
    inLanguage: SITE_LANGUAGE,
    isAccessibleForFree: true,
    learningResourceType: "Practice exercise",
    educationalUse: "practice",
    teaches: detail.topic.title,
    isPartOf: {
      "@type": "Course",
      name: `Trilha ${track.title}`,
      url: absoluteUrl(`/trilha/${track.slug}`),
    },
    provider: {
      "@type": "EducationalOrganization",
      name: SITE_NAME,
      url: getSiteUrl(),
    },
  };
}

export function buildPlaygroundAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `Playground Livre — ${SITE_NAME}`,
    url: absoluteUrl("/playground"),
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    inLanguage: SITE_LANGUAGE,
    isAccessibleForFree: true,
    description:
      "Editor de código online gratuito para testar Java 25, JavaScript (Node.js), HTML5/CSS3/JS e Bash/Linux diretamente no navegador.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "BRL",
    },
  };
}
