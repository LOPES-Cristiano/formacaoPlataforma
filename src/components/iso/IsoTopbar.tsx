"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  ChevronRight,
  Code2,
  Compass,
  Puzzle,
  Target,
  Terminal,
  Trophy,
  User,
  Zap,
} from "lucide-react";
import { ThemeToggle } from "lopes-ui";
import { usePlatform } from "@/context/PlatformContext";
import { getLevelInfo } from "@/lib/gamification";
import s from "./IsoHome.module.css";

export interface Crumb {
  label: string;
  href?: string;
}

const NAV = [
  { href: "/", label: "Trilhas", icon: Compass, match: (p: string) => p === "/" || p.startsWith("/trilha") },
  { href: "/diagnostico", label: "Diagnóstico", icon: Target, match: (p: string) => p.startsWith("/diagnostico") },
  { href: "/desafios", label: "Desafios", icon: Puzzle, match: (p: string) => p.startsWith("/desafios") },
  { href: "/lab", label: "Lab Pro", icon: Briefcase, match: (p: string) => p.startsWith("/lab") },
  { href: "/playground", label: "Playground", icon: Terminal, match: (p: string) => p.startsWith("/playground") },
  { href: "/ranking", label: "Ranking", icon: Trophy, match: (p: string) => p.startsWith("/ranking") },
];

/**
 * O `Header` global já renderiza a topbar isométrica em todas as rotas.
 * Por padrão retorna `null` para evitar barra duplicada; renderiza apenas se `standalone` for `true`.
 */
export function IsoTopbar({
  crumbs = [],
  standalone = false,
}: {
  crumbs?: Crumb[];
  standalone?: boolean;
}) {
  const pathname = usePathname() ?? "/";
  const { xp } = usePlatform();

  if (!standalone) return null;

  const level = getLevelInfo(xp);

  return (
    <header className={s.topbar}>
      <Link href="/" className={s.brand} aria-label="Formação Dev, início">
        <span className={s.brandMark} aria-hidden="true">
          <Code2 className="h-4 w-4" />
        </span>
        <span className="hidden text-sm font-bold tracking-tight sm:inline">Formação Dev</span>
      </Link>

      {crumbs.length > 0 ? (
        <nav aria-label="Breadcrumbs" className={s.crumbs}>
          <ol className="m-0 flex min-w-0 flex-1 list-none items-center overflow-hidden p-0">
            {crumbs.map((c, i) => {
              const last = i === crumbs.length - 1;
              return (
                <li key={`${c.label}-${i}`} className={`${s.crumb} ${last ? s.crumbLast : ""}`}>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-40" aria-hidden="true" />
                  <Link
                    href={c.href ?? (last ? pathname : "/")}
                    aria-current={last ? "page" : undefined}
                    className={`${s.crumbLink} ${last ? "min-w-0 truncate" : "underline-offset-4 hover:underline"}`}
                  >
                    {c.label}
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>
      ) : (
        <span className="flex-1" />
      )}

      <nav aria-label="Navegação principal" className={s.topnav}>
        {NAV.map((n) => {
          const on = n.match(pathname);
          return (
            <Link
              key={n.href}
              href={n.href}
              className={`${s.topnavItem} ${on ? s.topnavOn : ""}`}
              aria-current={on ? "page" : undefined}
            >
              <n.icon className="h-3.5 w-3.5" aria-hidden="true" />
              {n.label}
            </Link>
          );
        })}
      </nav>

      <div className="flex shrink-0 items-center gap-2">
        <span className={s.xpChip} title={level.title}>
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="tabular-nums">Nv {level.level}</span>
          <span className={`${s.muted} tabular-nums`}>{xp} XP</span>
        </span>
        <ThemeToggle />
        <Link href="/perfil" className={s.iconBtn} aria-label="Meu perfil">
          <User className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
