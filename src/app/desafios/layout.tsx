import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Desafios Rápidos de Programação",
  description:
    "Treine lógica e sintaxe com desafios rápidos de Fixação, Complete o Código e Caça ao Bug em Java 25, JavaScript, HTML/CSS, Web, Linux, DevOps e Segurança.",
  path: "/desafios",
  keywords: [
    "desafios de programação",
    "quiz de programação",
    "caça ao bug",
    "exercícios rápidos de código",
  ],
});

export default function DesafiosLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Desafios Rápidos", path: "/desafios" },
        ])}
      />
      {children}
    </>
  );
}
