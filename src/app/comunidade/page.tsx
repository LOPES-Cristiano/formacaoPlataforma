"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Search, Users } from "lucide-react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  SegmentedControl,
  Skeleton,
  State,
  toast,
} from "lopes-ui";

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

  function handleCopy(id: number, rawCode: string) {
    const formatted = cleanDisplayCode(rawCode);
    navigator.clipboard?.writeText(formatted).then(() => {
      setCopiedId(id);
      toast.info("Código copiado!");
      setTimeout(() => setCopiedId(null), 1800);
    });
  }

  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      <div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-soft-foreground mb-2">
          <Users className="h-3.5 w-3.5" />
          Aprendizado Colaborativo
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Mural de Resoluções da Comunidade
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
          Veja como outros alunos resolveram os exercícios, compare abordagens e compartilhe as suas.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="overflow-x-auto">
          <SegmentedControl
            size="sm"
            value={trilha}
            onChange={setTrilha}
            data={[
              { value: "todas", label: "Todas" },
              { value: "java", label: "Java 25" },
              { value: "js", label: "JavaScript" },
              { value: "html-css", label: "HTML & CSS" },
              { value: "web", label: "Web" },
            ]}
          />
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por exercício ou aluno..."
            className="w-full rounded-lg border border-border bg-surface pl-9 pr-3 py-2 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand/40"
          />
        </div>
      </div>

      {/* Solutions Feed */}
      {carregando ? (
        <div className="grid gap-4 md:grid-cols-2">
          <Skeleton className="h-64 rounded-xl" />
          <Skeleton className="h-64 rounded-xl" />
          <Skeleton className="h-64 rounded-xl" />
          <Skeleton className="h-64 rounded-xl" />
        </div>
      ) : filtradas.length === 0 ? (
        <Card variant="default" radius="xl" className="p-6">
          <State
            kind="empty"
            title="Nenhuma resolução publicada para este filtro"
            description="Abra qualquer exercício, clique em 'Concluir' no editor estando logado e sua solução aparecerá aqui!"
            actions={[
              {
                label: "Praticar agora",
                href: "/trilha/java/ex01",
                variant: "primary",
              },
            ]}
          />
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtradas.map((sol) => {
            const displayCode = cleanDisplayCode(sol.codigo_enviado);
            return (
              <Card
                key={sol.id}
                variant="default"
                radius="xl"
                className="flex flex-col justify-between overflow-hidden p-4 sm:p-5 gap-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Avatar
                        src={sol.autor.avatar_url ?? undefined}
                        name={sol.autor.nome}
                        size="sm"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs sm:text-sm font-semibold text-foreground">
                          {sol.autor.nome}
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          {sol.autor.xp} XP
                        </p>
                      </div>
                    </div>
                    <Badge variant="neutral" className="shrink-0 px-2.5 py-0.5 text-[11px]">
                      {sol.trilha_titulo}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <Link
                      href={`/trilha/${sol.trilha_slug}/${sol.exercicio_slug}`}
                      className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-brand hover:underline truncate"
                    >
                      <span className="truncate">{sol.exercicio_titulo}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleCopy(sol.id, sol.codigo_enviado)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border bg-surface-muted px-2 py-1 text-[11px] font-medium text-muted-foreground hover:text-foreground transition cursor-pointer"
                    >
                      {copiedId === sol.id ? (
                        <>
                          <Check className="h-3 w-3 text-success" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <pre className="max-h-56 overflow-auto rounded-lg border border-border bg-surface-muted/70 dark:bg-zinc-950 p-3 font-mono text-xs leading-relaxed text-foreground">
                  <code>{displayCode}</code>
                </pre>
              </Card>
            );
          })}
        </div>
      )}
    </main>
  );
}
