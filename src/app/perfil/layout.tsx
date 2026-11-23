import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Meu Painel & Conquistas",
  description:
    "Acompanhe seu XP, progresso por trilha, medalhas desbloqueadas, exercícios salvos e anotações pessoais na Formação Dev.",
  path: "/perfil",
  noIndex: true,
});

export default function PerfilLayout({ children }: { children: React.ReactNode }) {
  return children;
}
