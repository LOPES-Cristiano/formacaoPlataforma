import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Formação Dev — Trilhas Práticas",
  description: "Plataforma guiada para iniciantes em Java, JavaScript, HTML/CSS e Web.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
