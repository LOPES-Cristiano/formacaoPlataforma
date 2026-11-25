"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Play, Search } from "lucide-react";
import { Badge, Button, Card, SegmentedControl, State } from "lopes-ui";
import { CHEATSHEETS } from "@/lib/cheatsheets-data";
import { MarkdownDoc } from "@/components/MarkdownDoc";

export default function ColaDevPage() {
  const [filtroTrilha, setFiltroTrilha] = useState("todas");
  const [busca, setBusca] = useState("");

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

  return (
    <main className="mx-auto w-full w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Cola Dev — Guia Rápido de Sintaxe
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-muted-foreground max-w-2xl">
          Esqueceu como funciona um `Stream` no Java 25, `filter` no JavaScript ou `Grid` no CSS?
          Consulte exemplos diretos e abra qualquer um no Playground com 1 clique.
        </p>
      </div>

      {/* Controles de Filtro & Busca */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="overflow-x-auto">
          <SegmentedControl
            size="sm"
            value={filtroTrilha}
            onChange={setFiltroTrilha}
            data={[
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
            ]}
          />
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar sintaxe (ex: printf, reduce, flexbox)..."
            className="w-full rounded-lg border border-border bg-surface pl-9 pr-3 py-2 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand/40"
          />
        </div>
      </div>

      {/* Cards de Sintaxe */}
      {filtrados.length === 0 ? (
        <Card variant="default" radius="xl" className="p-6">
          <State
            kind="empty"
            preset="search"
            title="Nenhum cartão encontrado"
            description="Tente buscar por outro termo ou selecione 'Todas' nas trilhas acima."
          />
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtrados.map((item) => (
            <Card
              key={item.id}
              variant="default"
              radius="xl"
              className="flex flex-col justify-between p-5 gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="primary" className="px-2.5 py-0.5 text-[11px] uppercase">
                    {({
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
                    }[item.track] ?? item.track)}
                  </Badge>
                  <Badge variant="neutral" className="px-2 py-0.5 text-[11px]">
                    {item.category}
                  </Badge>
                </div>

                <h2 className="text-base font-bold text-foreground">{item.title}</h2>
                <p className="text-xs sm:text-sm text-muted-foreground">{item.summary}</p>
                <MarkdownDoc content={`\`\`\`\n${item.code}\n\`\`\``} />
              </div>

              <div className="pt-2 border-t border-border flex justify-end">
                <Link
                  href={`/playground?lang=${item.playgroundLang}&snippet=${encodeURIComponent(
                    item.id
                  )}`}
                >
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={<Play className="h-3.5 w-3.5 text-brand" />}
                  >
                    Testar no Playground
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </main>
  );
}
