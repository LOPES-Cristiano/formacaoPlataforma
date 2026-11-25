"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Braces, Coffee, Database, Globe, Lightbulb, Terminal } from "lucide-react";
import Link from "next/link";
import { CodePlayground } from "@/components/CodePlayground";
import { CHEATSHEETS } from "@/lib/cheatsheets-data";

type SandboxMode = "java" | "javascript" | "html" | "bash" | "sql";

const MODES: Array<{ value: SandboxMode; label: string; icon: typeof Terminal }> = [
  { value: "java", label: "Java 25", icon: Coffee },
  { value: "javascript", label: "JavaScript", icon: Braces },
  { value: "html", label: "HTML / CSS / JS", icon: Globe },
  { value: "sql", label: "SQL", icon: Database },
  { value: "bash", label: "Bash / Linux", icon: Terminal },
];

const TEMPLATES: Record<
  SandboxMode,
  { starterCode: string; starterCss?: string; starterJs?: string }
> = {
  java: {
    starterCode: `import java.util.List;

public class Main {
    public record Dev(String nome, String trilha, int xp) {}

    public static void main(String[] args) {
        var devs = List.of(
            new Dev("Ana", "Java 25", 320),
            new Dev("Carlos", "Web Completo", 450),
            new Dev("Marina", "JavaScript", 280)
        );

        System.out.println("=== Top Devs no Sandbox Java 25 ===");
        devs.stream()
            .sorted((a, b) -> Integer.compare(b.xp(), a.xp()))
            .forEach(d -> System.out.printf("%s (%s) -> %d XP%n", d.nome(), d.trilha(), d.xp()));
    }
}
`,
  },
  javascript: {
    starterCode: `const linguagens = [
  { nome: "Java 25", exercicios: 50 },
  { nome: "JavaScript", exercicios: 50 },
  { nome: "HTML5 & CSS3", exercicios: 15 },
  { nome: "Web Completo", exercicios: 25 },
];

const total = linguagens.reduce((soma, item) => soma + item.exercicios, 0);
console.log("Total de desafios na Formação Dev:", total);

for (const item of linguagens) {
  console.log(\`- \${item.nome}: \${item.exercicios} exercícios\`);
}
`,
  },
  html: {
    starterCode: `<main class="card">
  <span class="tag">Sandbox Web ao Vivo</span>
  <h1>Olá, Formação Dev!</h1>
  <p>Edite o HTML, CSS e JavaScript nas abas acima e veja o resultado em tempo real.</p>
  <button id="btn">Clique para testar (+1)</button>
  <p id="contador">Cliques: 0</p>
</main>`,
    starterCss: `body {
  font-family: system-ui, -apple-system, sans-serif;
  background: #f8fafc;
  color: #0f172a;
  display: grid;
  place-items: center;
  min-height: 90vh;
  margin: 0;
}

.card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 24px;
  max-width: 380px;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.06);
}

.tag {
  display: inline-block;
  font-size: 12px;
  font-weight: 600;
  color: #4f46e5;
  background: #eef2ff;
  padding: 4px 10px;
  border-radius: 999px;
}

button {
  background: #4f46e5;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 10px 16px;
  font-weight: 600;
  cursor: pointer;
}

button:hover {
  background: #4338ca;
}`,
    starterJs: `let cliques = 0;
const btn = document.getElementById("btn");
const contador = document.getElementById("contador");

btn?.addEventListener("click", () => {
  cliques++;
  contador.textContent = "Cliques: " + cliques;
});`,
  },
  bash: {
    starterCode: `# Playground Linux / Bash (Terminal Virtual no Navegador)
echo "=== Ambiente Linux Virtual ==="
pwd
whoami

mkdir -p projeto/logs
echo "INFO servidor iniciado" > projeto/logs/app.log
echo "ERROR falha ao conectar no banco" >> projeto/logs/app.log
echo "INFO healthcheck ok" >> projeto/logs/app.log

echo "--- Erros encontrados ---"
grep "ERROR" projeto/logs/app.log
`,
  },
  sql: {
    starterCode: `-- Playground SQL (MySQL / PostgreSQL / Oracle)
-- Tabelas prontas: clientes, produtos, pedidos, itens_pedido, departamentos, funcionarios

SELECT c.nome, c.cidade, COUNT(p.id) AS total_pedidos, SUM(p.total) AS valor_gasto
FROM clientes c
INNER JOIN pedidos p ON p.cliente_id = c.id
WHERE p.status = 'PAGO'
GROUP BY c.nome, c.cidade
ORDER BY valor_gasto DESC;
`,
  },
};

function PlaygroundContent() {
  const searchParams = useSearchParams();
  const snippetId = searchParams.get("snippet");
  const langParam = searchParams.get("lang");

  const matchedSnippet = useMemo(
    () => (snippetId ? CHEATSHEETS.find((c) => c.id === snippetId) : undefined),
    [snippetId]
  );

  const snippetLang =
    matchedSnippet && matchedSnippet.playgroundLang !== "sql"
      ? matchedSnippet.playgroundLang
      : undefined;

  const initialMode: SandboxMode =
    snippetLang ??
    (langParam === "java" ||
    langParam === "javascript" ||
    langParam === "html" ||
    langParam === "bash"
      ? langParam
      : "java");

  const [modo, setModo] = useState<SandboxMode>(initialMode);

  const activeTemplate = useMemo(() => {
    if (matchedSnippet && matchedSnippet.playgroundLang === modo) {
      return {
        starterCode: matchedSnippet.runnableCode ?? matchedSnippet.code,
        starterCss: modo === "html" ? "" : undefined,
        starterJs: modo === "html" ? "" : undefined,
      };
    }
    return TEMPLATES[modo];
  }, [matchedSnippet, modo]);

  return (
    <main className="mx-auto flex w-full flex-1 flex-col px-4 sm:px-6 lg:px-8 py-4 gap-3 lg:h-[calc(100dvh-4rem)] lg:overflow-hidden">
      <div className="flex shrink-0 flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand ring-1 ring-brand/20">
            <Terminal className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-xl font-black tracking-tight text-foreground sm:text-2xl">
              Playground livre
            </h1>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Teste ideias, algoritmos e layouts sem instalar nada.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Linguagem do playground"
            className="no-scrollbar flex gap-1 overflow-x-auto rounded-2xl border border-border bg-card/80 p-1 backdrop-blur"
          >
            {MODES.map((m) => {
              const Icon = m.icon;
              const active = modo === m.value;
              return (
                <button
                  key={m.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setModo(m.value)}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? "bg-brand text-brand-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-surface-hover hover:text-foreground"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {m.label}
                </button>
              );
            })}
          </div>

          <Link
            href="/cola"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card/80 px-3 py-2 text-xs font-semibold text-muted-foreground transition hover:border-brand/50 hover:text-foreground"
          >
            <Lightbulb className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            Cola Dev
          </Link>
        </div>
      </div>

      <div className="flex flex-1 flex-col min-h-[520px] lg:min-h-0">
        <CodePlayground
          key={`${modo}:${matchedSnippet?.id ?? "default"}`}
          language={modo}
          starterCode={activeTemplate.starterCode}
          starterCss={activeTemplate.starterCss}
          starterJs={activeTemplate.starterJs}
        />
      </div>
    </main>
  );
}

export default function PlaygroundLivrePage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto flex w-full flex-1 flex-col px-4 sm:px-6 lg:px-8 py-5 sm:py-6 gap-4">
          <div>
            <h1 className="flex items-center gap-2 text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              <Terminal className="h-5 w-5 text-brand" aria-hidden="true" />
              Playground Livre
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Experimente ideias, algoritmos e layouts em Java 25, Node.js, HTML/CSS/JS ou Bash.
            </p>
          </div>
          <div className="h-[540px] animate-pulse rounded-xl bg-surface-muted" />
        </main>
      }
    >
      <PlaygroundContent />
    </Suspense>
  );
}
