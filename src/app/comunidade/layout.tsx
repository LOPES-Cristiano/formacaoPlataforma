import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Mural de Resoluções da Comunidade",
  description:
    "Explore soluções reais enviadas por outros alunos em Java 25, JavaScript, HTML5, CSS3 e Web, compare abordagens e compartilhe seu código.",
  path: "/comunidade",
  keywords: [
    "comunidade programação",
    "resoluções de exercícios",
    "soluções Java JavaScript",
    "código da comunidade",
  ],
});

export default function ComunidadeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Comunidade", path: "/comunidade" },
        ])}
      />
      {children}
    </>
  );
}
