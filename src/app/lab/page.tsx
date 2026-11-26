import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { ProLabClient } from "@/components/ProLabClient";
import s from "@/components/iso/IsoHome.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Laboratório Profissional — Demandas Reais Simuladas",
  description:
    "Pratique como em uma equipe real de engenharia: resolva tickets de Bugfix, Feature, Segurança e Performance com critérios de aceite e testes automatizados.",
  path: "/lab",
});

export default function LabPage() {
  return (
    <div className={s.root}>
      <main className="mx-auto flex w-full max-w-[1480px] flex-1 flex-col px-4 py-5 pb-20 sm:px-6 md:pb-8 lg:px-8">
        <ProLabClient />
      </main>
    </div>
  );
}
