import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Ranking & Pódio de Alunos",
  description:
    "Acompanhe o pódio dos alunos com mais XP acumulado, exercícios resolvidos e patentes de evolução na Formação Dev.",
  path: "/ranking",
  keywords: ["ranking programação", "pódio alunos", "gamificação programação", "XP"],
});

export default function RankingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Ranking", path: "/ranking" },
        ])}
      />
      {children}
    </>
  );
}
