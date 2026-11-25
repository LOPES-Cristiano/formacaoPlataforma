import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { ProLabClient } from "@/components/ProLabClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Laboratório Profissional — Demandas Reais Simuladas",
  description:
    "Pratique como em uma equipe real de engenharia: resolva tickets de Bugfix, Feature, Segurança e Performance com critérios de aceite e testes automatizados.",
  path: "/lab",
});

export default function LabPage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 pb-20 md:pb-8">
      <ProLabClient />
    </main>
  );
}
