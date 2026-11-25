"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Code2, Copy, MessagesSquare, Search, Send } from "lucide-react";
import { Avatar, Button, Skeleton, toast } from "lopes-ui";
import { PageHeader } from "@/components/tech/PageHeader";
import { Pill } from "@/components/tech/Pill";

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
  { value: "html-css", label: "HTML & CSS" },
  { value: "web", label: "Web" },
];

const FILE_BY_LANG: Record<string, string> = {
  java: "Main.java",
  javascript: "solucao.js",
  js: "solucao.js",
  html: "index.html",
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
      (s) =>
        s.exercicio_titulo.toLowerCase().includes(q) ||
        s.autor.nome.toLowerCase().includes(q) ||
        s.exercicio_slug.toLowerCase().includes(q)
    );
  }, [busca, solucoes]);

  const autores = useMemo(() => new Set(solucoes.map((s) => s.autor.nome)).size, [solucoes]);

  function handleCopy(id: number, rawCode: string) {
    const formatted = cleanDisplayCode(rawCode);
    navigator.clipboard?.writeText(formatted).then(() => {
      setCopiedId(id);
      toast.info("Código copiado!");
      setTimeout(() => setCopiedId(null), 1800);
    });
  }

  return (
    <main className="mx-auto w-full max-w-[1280px] space-y-10 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <PageHeader
        eyebrow="Mural da comunidade"
        icon={MessagesSquare}
        title={
          <>
            Veja como outros devs <span className="text-gradient">resolveram</span>.
          </>
        }
        description="Compare abordagens, aprenda com soluções reais e publique a sua depois de concluir um exercício."
        stats={[
          { label: "Soluções publicadas", value: carregando ? "—" : solucoes.length },
          { label: "Autores", value: carregando ? "—" : autores },
        ]}
        actions={
          <Link href="/trilha/java/ex01">
            <Button variant="brand" size="lg" leftIcon={<Send className="h-4 w-4" />}>
              Publicar minha solução
            </Button>
          </Link>
        }
      />

      {/* Barra unica de filtros */}
      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card/70 p-3 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filtrar por trilha"
          className="no-scrollbar flex gap-1.5 overflow-x-auto"
        >
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={trilha === f.value}
              onClick={() => setTrilha(f.value)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                trilha === f.value
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border bg-surface text-muted-foreground hover:border-brand/50 hover:text-foreground"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar exercício ou aluno..."
            aria-label="Buscar por exercício ou aluno"
            className="w-full rounded-full border border-border bg-surface py-2 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:outline-none focus:ring-3 focus:ring-brand/20"
          />
        </div>
      </div>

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
                className="gb group flex min-w-0 flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-card/85 p-5 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-floating)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Avatar src={sol.autor.avatar_url ?? undefined} name={sol.autor.nome} size="sm" />
                    <div className="min-w-0 leading-tight">
                      <p className="truncate text-sm font-bold text-foreground">{sol.autor.nome}</p>
                      <p className="text-[11px] tabular-nums text-muted-foreground">
                        {sol.autor.xp} XP
                      </p>
                    </div>
                  </div>
                  <Pill variant="neutral" className="max-w-[45%] truncate">
                    {sol.trilha_titulo}
                  </Pill>
                </div>

                <Link
                  href={`/trilha/${sol.trilha_slug}/${sol.exercicio_slug}`}
                  className="inline-flex items-center gap-1.5 text-base font-extrabold leading-snug tracking-tight text-foreground transition hover:text-brand"
                >
                  <span className="line-clamp-2">{sol.exercicio_titulo}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>

                <div className="overflow-hidden rounded-xl border border-border bg-surface-muted/60 dark:bg-background">
                  <div className="flex items-center justify-between border-b border-border bg-surface-muted/70 px-3 py-1.5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                      <Code2 className="h-3 w-3" aria-hidden="true" />
                      {fileName}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(sol.id, sol.codigo_enviado)}
                      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold text-muted-foreground transition hover:bg-surface-hover hover:text-foreground cursor-pointer"
                    >
                      {copiedId === sol.id ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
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
                  <pre className="thin-scrollbar max-h-60 overflow-auto p-3.5 font-mono text-xs leading-relaxed text-foreground">
                    <code>{displayCode}</code>
                  </pre>
                </div>

                {sol.tentativas > 0 && (
                  <p className="text-[11px] text-muted-foreground">
                    Resolvido em {sol.tentativas} {sol.tentativas === 1 ? "tentativa" : "tentativas"}
                  </p>
                )}
              </article>
            );
          })}

          {/* Cartao de convite: preenche o mural e explica como participar */}
          <div className="flex flex-col justify-between gap-5 self-start rounded-2xl border-2 border-dashed border-border bg-surface-muted/30 p-6">
            <div className="space-y-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand ring-1 ring-brand/20">
                <Send className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="text-lg font-extrabold tracking-tight text-foreground">
                {filtradas.length === 0
                  ? "Nenhuma solução por aqui ainda"
                  : "Sua solução pode ser a próxima"}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {filtradas.length === 0
                  ? "Seja o primeiro: conclua um exercício logado e ele aparece aqui automaticamente."
                  : "Conclua qualquer exercício estando logado e sua resolução entra no mural para outros alunos."}
              </p>
            </div>
            <Link href="/trilha/java/ex01">
              <Button variant="outline" fullWidth rightIcon={<ArrowUpRight className="h-4 w-4" />}>
                Praticar agora
              </Button>
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
