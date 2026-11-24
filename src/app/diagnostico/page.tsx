import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { DiagnosticClient } from "@/components/DiagnosticClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Avaliação Diagnóstica — Descubra onde começar",
  description:
    "Faça uma avaliação diagnóstica gratuita de 2 minutos para identificar seu nível atual, dispensar conteúdos já dominados e receber sua trilha recomendada na Formação Dev.",
  path: "/diagnostico",
});

export default function DiagnosticoPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 pb-20 md:pb-10">
      <DiagnosticClient />
    </main>
  );
}
