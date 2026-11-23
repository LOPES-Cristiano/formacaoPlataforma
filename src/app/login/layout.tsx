import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Entrar ou Criar Conta",
  description:
    "Acesse sua conta na Formação Dev para sincronizar XP, exercícios concluídos, conquistas e participar do ranking.",
  path: "/login",
  noIndex: true,
});

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
