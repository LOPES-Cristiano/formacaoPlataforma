import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Mapa de Estudos Full-Stack",
  description:
    "Sequência recomendada passo a passo do zero até engenharia backend e AppSec: HTML5 & CSS3, JavaScript, Web DOM, Java 25, Linux/Bash, DevOps e Segurança.",
  path: "/roadmap",
  keywords: [
    "roadmap programação",
    "mapa de estudos full-stack",
    "ordem para aprender programação",
    "trilha desenvolvedor",
  ],
});

export default function RoadmapLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Mapa de Estudos", path: "/roadmap" },
        ])}
      />
      {children}
    </>
  );
}
