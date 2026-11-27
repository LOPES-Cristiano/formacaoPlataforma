"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Code2, Copy, MessagesSquare, Search, Send } from "lucide-react";
import { Avatar, Skeleton, toast } from "lopes-ui";
import s from "@/components/iso/IsoHome.module.css";

interface ComunidadeSolucao {
  id: number;
  trilha_slug: string;
  trilha_titulo: string;
  linguagem: string;
  exercicio_slug: string;
  exercicio_titulo: string;
  codigo_enviado: string;
  tentativas: number;
  data_conclusao: string | null;
  autor: {
    nome: string;
    github_usuario: string | null;
    avatar_url: string | null;
    xp: number;
  };
}

const FILTERS = [
  { value: "todas", label: "Todas" },
  { value: "java", label: "Java 25" },
  { value: "js", label: "JavaScript" },
  { value: "spring-boot", label: "Spring Boot" },
  { value: "react-nextjs", label: "React & Next.js" },
  { value: "html-css", label: "HTML & CSS" },
  { value: "css-avancado", label: "CSS Avançado" },
  { value: "web", label: "Web" },
  { value: "mysql", label: "MySQL" },
  { value: "postgresql", label: "PostgreSQL" },
  { value: "oracle", label: "Oracle" },
  { value: "linux-terminal", label: "Linux & Bash" },
  { value: "devops", label: "DevOps" },
  { value: "seguranca", label: "Segurança" },
];

const FILE_BY_LANG: Record<string, string> = {
  java: "Main.java",
  javascript: "solucao.js",
  js: "solucao.js",
  html: "index.html",
  sql: "consulta.sql",
  bash: "script.sh",
};

function cleanDisplayCode(raw: string): string {
  if (!raw.includes("<!-- FORMACAO_CSS -->")) return raw;
  const [html, rest] = raw.split("<!-- FORMACAO_CSS -->");
  const [css, js] = (rest ?? "").split("<!-- FORMACAO_JS -->");
  return [
    html?.trim() ? `<!-- index.html -->\n${html.trim()}` : "",
    css?.trim() ? `/* style.css */\n${css.trim()}` : "",
    js?.trim() ? `// script.js\n${js.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}

export default function ComunidadePage() {
  const [trilha, setTrilha] = useState("todas");
  const [busca, setBusca] = useState("");
  const [solucoes, setSolucoes] = useState<ComunidadeSolucao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    setCarregando(true);
    fetch(`/api/comunidade?trilha=${encodeURIComponent(trilha)}`)
      .then((r) => r.json())
      .then((d) => {
        if (active) setSolucoes(d.solucoes ?? []);
      })
      .catch(() => {
        if (active) setSolucoes([]);
      })
      .finally(() => {
        if (active) setCarregando(false);
      });
    return () => {
      active = false;
    };
  }, [trilha]);

  const filtradas = useMemo(() => {
    const q = busca.trim().toLowerCase();
    if (!q) return solucoes;
    return solucoes.filter(
      (sol) =>
        sol.exercicio_titulo.toLowerCase().includes(q) ||
        sol.autor.nome.toLowerCase().includes(q) ||
        sol.exercicio_slug.toLowerCase().includes(q),
    );
  }, [busca, solucoes]);

  const autores = useMemo(() => new Set(solucoes.map((sol) => sol.autor.nome)).size, [solucoes]);

  function handleCopy(id: number, rawCode: string) {
    const formatted = cleanDisplayCode(rawCode);
    navigator.clipboard?.writeText(formatted).then(() => {
      setCopiedId(id);
      toast.info("Código copiado!");
      setTimeout(() => setCopiedId(null), 1800);
    });
  }

  return (
    <div className={s.root}>
      <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-8 px-4 py-6 pb-24 sm:px-6 sm:py-10 md:pb-12 lg:px-8">
        {/* Cabeçalho Isométrico + Métricas */}
        <header className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="min-w-0 space-y-4">
            <span className={s.pillBrand}>
              <MessagesSquare className="h-3.5 w-3.5" aria-hidden="true" />
              Mural da comunidade
            </span>
            <h1 className="text-2xl font-black leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
              Veja como outros devs{" "}
              <span style={{ color: "var(--iso-brand-left)" }}>resolveram</span>.
            </h1>
            <p className={`${s.muted} max-w-2xl text-sm leading-relaxed sm:text-base`}>
              Compare abordagens, estude resoluções reais aprovadas nos testes automáticos e
              publique a sua depois de concluir um exercício.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <dl className={`${s.card} grid w-full grid-cols-2 divide-x ${s.line} overflow-hidden sm:w-auto`}>
              <div className="min-w-0 px-4 py-2.5">
                <dt className={`${s.mono} ${s.muted} truncate text-[10px] font-bold uppercase tracking-[0.12em]`}>
                  Soluções
                </dt>
                <dd
                  className={`${s.mono} mt-0.5 text-xl font-extrabold tabular-nums`}
                  style={{ color: "var(--iso-brand-left)" }}
                >
                  {carregando ? "—" : solucoes.length}
                </dd>
              </div>
              <div className="min-w-0 px-4 py-2.5">
                <dt className={`${s.mono} ${s.muted} truncate text-[10px] font-bold uppercase tracking-[0.12em]`}>
                  Autores
                </dt>
                <dd className={`${s.mono} mt-0.5 text-xl font-extrabold tabular-nums`}>
                  {carregando ? "—" : autores}
                </dd>
              </div>
            </dl>

            <Link href="/trilha/java/ex01" className={`${s.btnBrand} w-full sm:w-auto`}>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Publicar minha solução</span>
            </Link>
          </div>
        </header>

        {/* Barra de filtros por trilha + busca */}
        <div className={`${s.card} flex flex-col gap-3 p-3 sm:p-4 lg:flex-row lg:items-center lg:justify-between`}>
          <div
            role="group"
            aria-label="Filtrar por trilha"
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5"
          >
            {FILTERS.map((f) => {
              const active = trilha === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTrilha(f.value)}
                  className={`${active ? s.pillBrand : s.pill} shrink-0 cursor-pointer transition`}
                  style={
                    active
                      ? {
                          background: "var(--brand)",
                          borderColor: "var(--brand)",
                          color: "var(--brand-foreground, #fff)",
                        }
                      : undefined
                  }
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full shrink-0 lg:w-72">
            <Search
              className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${s.muted}`}
              aria-hidden="true"
            />
            <input
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar exercício ou aluno..."
              aria-label="Buscar por exercício ou aluno"
              className={`w-full rounded-xl border ${s.line} bg-transparent py-2 pl-10 pr-3.5 text-sm focus:outline-none`}
              style={{ background: "var(--iso-stage)" }}
            />
          </div>
        </div>

        {/* Grade de soluções */}
        {carregando ? (
          <div className="grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-2 xl:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-72 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filtradas.map((sol) => {
              const displayCode = cleanDisplayCode(sol.codigo_enviado);
              const fileName = FILE_BY_LANG[sol.linguagem.toLowerCase()] ?? "solucao.txt";
              return (
                <article
                  key={sol.id}
                  className={`${s.trackCard} flex min-w-0 flex-col gap-4 overflow-hidden p-5`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex min-w-0 flex-1 items-center gap-2.5">
                      <Avatar
                        src={sol.autor.avatar_url ?? undefined}
                        name={sol.autor.nome}
                        size="sm"
                      />
                      <div className="min-w-0 leading-tight">
                        <p className="truncate text-sm font-bold">{sol.autor.nome}</p>
                        <p className={`${s.mono} ${s.muted} text-[11px] tabular-nums`}>
                          {sol.autor.xp} XP
                        </p>
                      </div>
                    </div>
                    <span className={`${s.pillBrand} max-w-full shrink-0 sm:max-w-[46%]`}>
                      <span className="truncate">{sol.trilha_titulo}</span>
                    </span>
                  </div>

                  <Link
                    href={`/trilha/${sol.trilha_slug}/${sol.exercicio_slug}`}
                    className="inline-flex items-center gap-1.5 text-base font-extrabold leading-snug tracking-tight transition hover:opacity-80"
                  >
                    <span className="line-clamp-2">{sol.exercicio_titulo}</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0"
                      style={{ color: "var(--iso-brand-left)" }}
                      aria-hidden="true"
                    />
                  </Link>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 px-0.5">
                      <span className={`${s.mono} ${s.muted} inline-flex items-center gap-1.5 text-[11px]`}>
                        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {fileName}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(sol.id, sol.codigo_enviado)}
                        className={`${s.btn} cursor-pointer !px-2.5 !py-1 !text-[11px]`}
                      >
                        {copiedId === sol.id ? (
                          <>
                            <Check
                              className="h-3 w-3"
                              style={{ color: "var(--iso-ok-left)" }}
                              aria-hidden="true"
                            />
                            Copiado
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            Copiar
                          </>
                        )}
                      </button>
                    </div>

                    <pre
                      className={`${s.code} ${s.mono} thin-scrollbar`}
                      style={{ maxHeight: 240 }}
                    >
                      <code>{displayCode}</code>
                    </pre>
                  </div>

                  {sol.tentativas > 0 && (
                    <p className={`${s.mono} ${s.muted} mt-auto text-[11px]`}>
                      Resolvido em {sol.tentativas}{" "}
                      {sol.tentativas === 1 ? "tentativa" : "tentativas"}
                    </p>
                  )}
                </article>
              );
            })}

            {/* Cartão de convite para participar */}
            <div
              className={`${s.stage} flex flex-col justify-between gap-5 self-start p-6`}
            >
              <div className="space-y-3">
                <span className={s.pillBrand}>
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  Compartilhe código
                </span>
                <h2 className="text-lg font-extrabold tracking-tight">
                  {filtradas.length === 0
                    ? "Nenhuma solução por aqui ainda"
                    : "Sua solução pode ser a próxima"}
                </h2>
                <p className={`${s.muted} text-sm leading-relaxed`}>
                  {filtradas.length === 0
                    ? "Seja o primeiro: conclua um exercício logado e publique sua abordagem para ajudar outros devs."
                    : "Conclua qualquer exercício estando logado e publique sua resolução no mural da comunidade."}
                </p>
              </div>
              <Link href="/trilha/java/ex01" className={`${s.btn} w-full`}>
                Praticar agora
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
