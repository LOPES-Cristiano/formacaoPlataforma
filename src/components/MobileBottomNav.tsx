"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Terminal, Trophy, User, Users } from "lucide-react";

const ITEMS = [
  { href: "/", label: "Trilhas", icon: Compass },
  { href: "/playground", label: "Código", icon: Terminal },
  { href: "/ranking", label: "Ranking", icon: Trophy },
  { href: "/comunidade", label: "Mural", icon: Users },
  { href: "/perfil", label: "Perfil", icon: User },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  // Oculta na tela de exercício (IDE mobile tem barra própria de abas)
  const isExerciseIde = /^\/trilha\/[^/]+\/[^/]+/.test(pathname);
  if (isExerciseIde) return null;

  return (
    <nav
      aria-label="Navegação inferior mobile"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface/95 backdrop-blur-md pb-safe md:hidden"
    >
      <div className="grid grid-cols-5 h-14">
        {ITEMS.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/" || pathname.startsWith("/trilha")
              : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition ${
                active ? "text-brand font-semibold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 h-0.5 w-8 rounded-full bg-brand"
                />
              )}
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
