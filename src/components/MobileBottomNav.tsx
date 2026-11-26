"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Terminal, Trophy, User, Users } from "lucide-react";
import s from "@/components/iso/IsoHome.module.css";

const ITEMS = [
  { href: "/", label: "Trilhas", icon: Compass },
  { href: "/playground", label: "Código", icon: Terminal },
  { href: "/ranking", label: "Ranking", icon: Trophy },
  { href: "/comunidade", label: "Mural", icon: Users },
  { href: "/perfil", label: "Perfil", icon: User },
];

export function MobileBottomNav() {
  const pathname = usePathname() ?? "";

  // Oculta na tela de exercício (IDE mobile tem barra própria de abas)
  const isExerciseIde = /^\/trilha\/[^/]+\/[^/]+/.test(pathname);
  if (isExerciseIde) return null;

  return (
    <nav
      aria-label="Navegação inferior mobile"
      className="fixed inset-x-0 bottom-0 z-30 md:hidden"
    >
      <div
        className={`${s.root} border-t ${s.line} pb-safe`}
        style={{
          flex: "none",
          minHeight: 0,
          background: "color-mix(in oklab, var(--iso-page) 88%, transparent)",
          backdropFilter: "blur(14px) saturate(1.4)",
        }}
      >
        <div className="grid h-14 grid-cols-5">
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
              className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] transition ${
                active ? "font-bold" : s.muted
              }`}
              style={active ? { color: "var(--iso-brand-left)" } : undefined}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 h-[2px] w-8 rounded-full"
                  style={{ background: "var(--iso-brand-left)" }}
                />
              )}
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span className={`${s.mono} text-[10px] tracking-tight`}>{item.label}</span>
            </Link>
          );
        })}
        </div>
      </div>
    </nav>
  );
}
