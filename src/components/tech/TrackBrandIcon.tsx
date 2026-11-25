"use client";

import {
  SiCss,
  SiDocker,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMysql,
  SiPostgresql,
  SiReact,
  SiSpringboot,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { GrOracle } from "react-icons/gr";
import {
  Code2,
  Compass,
  Globe,
  Network,
  ShieldCheck,
} from "lucide-react";
import type { TrackSlug } from "@/lib/track-meta";

export interface TrackBrandTheme {
  accent: string;
  label: string;
}

export const TRACK_BRAND_THEMES: Record<TrackSlug, TrackBrandTheme> = {
  introducao: { accent: "#4f46e5", label: "Indigo" },
  "git-github": { accent: "#f05032", label: "Git" },
  "http-apis": { accent: "#0284c7", label: "HTTP" },
  java: { accent: "#e76f00", label: "Java" },
  js: { accent: "#ca8a04", label: "JavaScript" },
  "html-css": { accent: "#e34f26", label: "HTML5" },
  "css-avancado": { accent: "#663399", label: "CSS" },
  web: { accent: "#0d9488", label: "Web" },
  mysql: { accent: "#00758f", label: "MySQL" },
  postgresql: { accent: "#336791", label: "PostgreSQL" },
  oracle: { accent: "#c74634", label: "Oracle" },
  "spring-boot": { accent: "#6db33f", label: "Spring Boot" },
  "react-nextjs": { accent: "#0ea5e9", label: "React" },
  "linux-terminal": { accent: "#d97706", label: "Linux" },
  devops: { accent: "#2496ed", label: "Docker" },
  seguranca: { accent: "#e11d48", label: "AppSec" },
  "system-design": { accent: "#7c3aed", label: "System Design" },
};

export function getTrackBrandTheme(slug: string): TrackBrandTheme {
  return (
    TRACK_BRAND_THEMES[slug as TrackSlug] ?? {
      accent: "#3b82f6",
      label: "Tech",
    }
  );
}

export function TrackBrandIcon({
  slug,
  className = "h-5 w-5",
}: {
  slug: string;
  className?: string;
}) {
  const { accent } = getTrackBrandTheme(slug);
  const style = { color: accent };

  switch (slug) {
    case "java":
      return <FaJava className={className} style={style} aria-hidden="true" />;
    case "js":
      return <SiJavascript className={className} style={style} aria-hidden="true" />;
    case "html-css":
      return <SiHtml5 className={className} style={style} aria-hidden="true" />;
    case "css-avancado":
      return <SiCss className={className} style={style} aria-hidden="true" />;
    case "react-nextjs":
      return <SiReact className={className} style={style} aria-hidden="true" />;
    case "spring-boot":
      return <SiSpringboot className={className} style={style} aria-hidden="true" />;
    case "git-github":
      return <SiGit className={className} style={style} aria-hidden="true" />;
    case "mysql":
      return <SiMysql className={className} style={style} aria-hidden="true" />;
    case "postgresql":
      return <SiPostgresql className={className} style={style} aria-hidden="true" />;
    case "oracle":
      return <GrOracle className={className} style={style} aria-hidden="true" />;
    case "linux-terminal":
      return <SiLinux className={className} style={style} aria-hidden="true" />;
    case "devops":
      return <SiDocker className={className} style={style} aria-hidden="true" />;
    case "seguranca":
      return <ShieldCheck className={className} style={style} aria-hidden="true" />;
    case "http-apis":
      return <Globe className={className} style={style} aria-hidden="true" />;
    case "web":
      return <Code2 className={className} style={style} aria-hidden="true" />;
    case "system-design":
      return <Network className={className} style={style} aria-hidden="true" />;
    default:
      return <Compass className={className} style={style} aria-hidden="true" />;
  }
}
