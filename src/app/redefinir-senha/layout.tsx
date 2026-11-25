import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Redefinir senha",
  description: "Crie uma nova senha para acessar sua conta na Formação Dev.",
  path: "/redefinir-senha",
  noIndex: true,
});

export default function RedefinirSenhaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
