"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Code2, LogIn, LogOut, Sparkles, Compass } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface PerfilResumo {
  github_usuario: string | null;
  nome_completo: string | null;
  avatar_url: string | null;
  xp: number;
}

const NAV_LINKS = [
  { href: "/", label: "Trilhas" },
  { href: "/trilha/java", label: "Java" },
  { href: "/trilha/js", label: "JavaScript" },
  { href: "/trilha/html-css", label: "HTML & CSS" },
  { href: "/trilha/web", label: "Web" },
];

export function Header() {
  const supabase = createClient();
  const pathname = usePathname();
  const [perfil, setPerfil] = useState<PerfilResumo | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregarUsuario() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const { data } = await supabase
          .from("perfil")
          .select("github_usuario, nome_completo, avatar_url, xp")
          .eq("id", user.id)
          .maybeSingle();

        setPerfil(
          data ?? {
            github_usuario: user.user_metadata?.user_name ?? null,
            nome_completo: user.user_metadata?.full_name ?? user.email ?? "Aluno",
            avatar_url: user.user_metadata?.avatar_url ?? null,
            xp: 0,
          }
        );
      } else {
        setPerfil(null);
      }
      setCarregando(false);
    }

    carregarUsuario();
  }, [supabase]);

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.reload();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="flex items-center gap-2 font-semibold text-zinc-100 hover:text-white transition"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600/20 border border-indigo-500/30 text-indigo-400">
              <Code2 className="h-4 w-4" />
            </span>
            <span>Formação Dev</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? "bg-indigo-500/15 text-indigo-300 border border-indigo-500/30"
                      : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200 border border-transparent"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {carregando ? (
            <div className="h-8 w-28 animate-pulse rounded-lg bg-zinc-800" />
          ) : perfil ? (
            <>
              <div className="flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{perfil.xp} XP</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-zinc-200">
                {perfil.avatar_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={perfil.avatar_url}
                    alt={perfil.nome_completo ?? "Avatar"}
                    className="h-7 w-7 rounded-full border border-zinc-700"
                  />
                ) : (
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-800 text-xs font-semibold text-zinc-300">
                    <Compass className="h-3.5 w-3.5" />
                  </span>
                )}
                <span className="hidden sm:inline max-w-[140px] truncate">
                  {perfil.nome_completo ?? perfil.github_usuario ?? "Aluno"}
                </span>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                title="Sair"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 px-2.5 py-1.5 text-xs text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200 transition cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Sair</span>
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-500 transition"
            >
              <LogIn className="h-3.5 w-3.5" />
              Entrar para salvar XP
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
