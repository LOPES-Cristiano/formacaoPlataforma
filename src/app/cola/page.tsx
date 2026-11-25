"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BookOpenCheck, Check, Copy, Play, Search } from "lucide-react";
import { toast } from "lopes-ui";
import { CHEATSHEETS } from "@/lib/cheatsheets-data";
import { MarkdownDoc } from "@/components/MarkdownDoc";
import { PageHeader } from "@/components/tech/PageHeader";
import { Pill } from "@/components/tech/Pill";

const TRACK_LABELS: Record<string, string> = {
  introducao: "Etapa 0",
  "git-github": "Git & GitHub",
  "http-apis": "HTTP & APIs",
  "spring-boot": "Spring Boot",
  "react-nextjs": "React & Next.js",
  java: "Java 25",
  js: "JavaScript",
  "html-css": "HTML & CSS",
  "css-avancado": "CSS Avançado",
  web: "Web DOM",
  mysql: "MySQL",
  postgresql: "PostgreSQL",
  oracle: "Oracle SQL",
  "linux-terminal": "Linux & Bash",
  devops: "DevOps",
  seguranca: "Segurança",
  "system-design": "System Design",
};

const FILTERS = [
  { value: "todas", label: "Todas" },
  { value: "java", label: "Java 25" },
  { value: "js", label: "JavaScript" },
  { value: "html-css", label: "HTML & CSS" },
  { value: "css-avancado", label: "CSS Avançado" },
  { value: "web", label: "Web & DOM" },
  { value: "linux-terminal", label: "Linux & Bash" },
  { value: "devops", label: "DevOps" },
  { value: "seguranca", label: "Segurança" },
  { value: "system-design", label: "System Design" },
];

export default function ColaDevPage() {
  const [filtroTrilha, setFiltroTrilha] = useState("todas");
  const [busca, setBusca] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return CHEATSHEETS.filter((item) => {
      if (filtroTrilha !== "todas" && item.track !== filtroTrilha) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q)
      );
    });
  }, [busca, filtroTrilha]);

  function handleCopy(id: string, code: string) {
    navigator.clipboard?.writeText(code).then(() => {
      setCopiedId(id);
      toast.info("Código copiado!");
      setTimeout(() => setCopiedId(null), 1800);
    });
  }

  return (
    <main className="mx-auto w-full max-w-[1280px] space-y-8 px-4 pb-24 pt-8 sm:px-6 sm:pt-12 md:pb-12 lg:px-8">
      <PageHeader
        eyebrow="Cola Dev"
        icon={BookOpenCheck}
        title={
          <>
            Sintaxe na <span className="text-gradient">ponta dos dedos</span>.
          </>
        }
        description="Esqueceu como funciona um Stream no Java, o filter no JavaScript ou o Grid no CSS? Consulte exemplos diretos, copie e abra qualquer um no Playground com 1 clique."
        stats={[
          { label: "Cartões", value: CHEATSHEETS.length },
          { label: "Exibindo", value: filtrados.length },
        ]}
      />

      {/* Barra de filtros fixa ao rolar */}
      <div className="z-20 flex sm:sticky sm:top-[4.25rem] flex-col gap-3 rounded-2xl border border-border bg-card/85 p-3 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filtrar por tecnologia"
          className="no-scrollbar scroll-fade-x flex min-w-0 flex-1 gap-1.5 overflow-x-auto"
        >
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filtroTrilha === f.value}
              onClick={() => setFiltroTrilha(f.value)}
              className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                filtroTrilha === f.value
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border bg-surface text-muted-foreground hover:border-brand/50 hover:text-foreground"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative w-full shrink-0 sm:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar (ex: printf, reduce, flexbox)..."
            aria-label="Buscar sintaxe"
            className="w-full rounded-full border border-border bg-surface py-2 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:outline-none focus:ring-3 focus:ring-brand/20"
          />
        </div>
      </div>

      {filtrados.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-border bg-surface-muted/30 p-10 text-center">
          <Search className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden="true" />
          <p className="mt-3 text-base font-bold text-foreground">Nenhum cartão encontrado</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Tente outro termo ou selecione &quot;Todas&quot; nas tecnologias acima.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)] items-stretch gap-5 md:grid-cols-2">
          {filtrados.map((item) => (
            <article
              key={item.id}
              className="gb flex h-full min-w-0 flex-col justify-between gap-4 rounded-2xl border border-border bg-card/85 p-5 backdrop-blur transition hover:shadow-[var(--shadow-floating)] sm:p-6"
            >
              <div className="min-w-0 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Pill variant="primary">{TRACK_LABELS[item.track] ?? item.track}</Pill>
                  <Pill variant="neutral">{item.category}</Pill>
                </div>
                <h2 className="text-lg font-extrabold leading-snug tracking-tight text-foreground">
                  {item.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                <div className="min-w-0 max-w-full overflow-x-auto">
                  <MarkdownDoc content={`\`\`\`\n${item.code}\n\`\`\``} />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border/70 pt-4">
                <button
                  type="button"
                  onClick={() => handleCopy(item.id, item.code)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-muted-foreground transition hover:border-brand/50 hover:text-foreground cursor-pointer"
                >
                  {copiedId === item.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copiar
                    </>
                  )}
                </button>
                <Link
                  href={`/playground?lang=${item.playgroundLang}&snippet=${encodeURIComponent(item.id)}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-3.5 py-2 text-xs font-bold text-brand-foreground transition hover:bg-brand-hover"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Testar no Playground
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
