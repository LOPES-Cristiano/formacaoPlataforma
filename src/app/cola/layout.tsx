import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Cola Dev — Guia Rápido de Sintaxe",
  description:
    "Consulte cheatsheets e exemplos prontos de Java 25, JavaScript, HTML5, CSS3, DOM, Linux/Bash, DevOps e Segurança — e teste cada snippet no Playground com 1 clique.",
  path: "/cola",
  keywords: [
    "cheatsheet programação",
    "cola dev",
    "guia rápido de sintaxe",
    "referência Java JavaScript CSS Bash",
  ],
});

export default function ColaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Cola Dev", path: "/cola" },
        ])}
      />
      {children}
    </>
  );
}
