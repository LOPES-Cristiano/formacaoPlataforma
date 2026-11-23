"use client";

import { usePathname } from "next/navigation";
import { Footer } from "lopes-ui";

export function SiteFooter() {
  const pathname = usePathname();

  // Oculta na IDE de exercício e na tela de login para manter foco total
  const isExerciseIde = /^\/trilha\/[^/]+\/[^/]+/.test(pathname);
  if (isExerciseIde || pathname === "/login") return null;

  return (
    <div className="pb-14 md:pb-0">
      <Footer
        brand="Formação Dev"
        tagline="Plataforma prática e gratuita para aprender Java 25, JavaScript, HTML5, CSS3 e desenvolvimento Web moderno na prática."
        columns={[
          {
            title: "Trilhas",
            links: [
              { label: "Java 25 (50 exercícios)", href: "/trilha/java" },
              { label: "JavaScript Node.js", href: "/trilha/js" },
              { label: "HTML5 & CSS3", href: "/trilha/html-css" },
              { label: "Web Completo", href: "/trilha/web" },
            ],
          },
          {
            title: "Plataforma",
            links: [
              { label: "Desafios Rápidos", href: "/desafios" },
              { label: "Mapa de Estudos", href: "/roadmap" },
              { label: "Cola Dev (Guia Rápido)", href: "/cola" },
              { label: "Playground Livre", href: "/playground" },
              { label: "Ranking & XP", href: "/ranking" },
              { label: "Mural da Comunidade", href: "/comunidade" },
              { label: "Meu Painel & Conquistas", href: "/perfil" },
            ],
          },
        ]}
      />
    </div>
  );
}
