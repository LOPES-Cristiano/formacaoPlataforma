import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { DiagnosticClient } from "@/components/DiagnosticClient";
import s from "@/components/iso/IsoHome.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Avaliação Diagnóstica — Descubra onde começar",
  description:
    "Faça uma avaliação diagnóstica gratuita de 2 minutos para identificar seu nível atual, dispensar conteúdos já dominados e receber sua trilha recomendada na Formação Dev.",
  path: "/diagnostico",
});

export default function DiagnosticoPage() {
  return (
    <div className={s.root}>
      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 py-6 pb-24 sm:px-6 md:pb-12 lg:px-8 lg:py-8">
        <DiagnosticClient />
      </main>
    </div>
  );
}
