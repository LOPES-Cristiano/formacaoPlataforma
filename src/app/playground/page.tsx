"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BookOpen, Braces, Check, ChevronDown, Coffee, Database, Globe, Lightbulb, Search, Terminal } from "lucide-react";
import Link from "next/link";
import { Confirm } from "lopes-ui";
import { CodePlayground } from "@/components/CodePlayground";
import { CHEATSHEETS } from "@/lib/cheatsheets-data";
import s from "@/components/iso/IsoHome.module.css";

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
    public record Trilha(String nome, int exercicios) {}

    public static void main(String[] args) {
        var destaque = List.of(
            new Trilha("Java 25", 90),
            new Trilha("JavaScript", 84),
            new Trilha("Bancos SQL (MySQL, PostgreSQL, Oracle)", 150),
            new Trilha("Spring Boot & React / Next.js", 48)
        );

        System.out.println("=== Formação Dev · 603 exercícios em 17 trilhas ===");
        destaque.stream()
            .sorted((a, b) -> Integer.compare(b.exercicios(), a.exercicios()))
            .forEach(t -> System.out.printf("%s -> %d exercícios%n", t.nome(), t.exercicios()));
    }
}
`,
  },
  javascript: {
    starterCode: `const trilhas = [
  { nome: "Java 25", exercicios: 90 },
  { nome: "JavaScript", exercicios: 84 },
  { nome: "Bancos SQL (MySQL, PostgreSQL e Oracle)", exercicios: 150 },
  { nome: "Web, HTML/CSS, React & Spring Boot", exercicios: 137 },
  { nome: "Linux, DevOps, Segurança, HTTP, Git, Intro & Design", exercicios: 142 },
];

const total = trilhas.reduce((soma, item) => soma + item.exercicios, 0);
console.log(\`Formação Dev: \${total} exercícios em 17 trilhas\`);

for (const item of trilhas) {
  console.log(\`- \${item.nome}: \${item.exercicios} exercícios\`);
}
`,
  },
  html: {
    starterCode: `<main class="card">
  <span class="tag">Sandbox Web · 603 exercícios em 17 trilhas</span>
  <h1>Olá, Formação Dev!</h1>
  <p>Edite o HTML, CSS e JavaScript nas abas acima (Java 25: 90 · JavaScript: 84) e veja o resultado ao vivo.</p>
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
  max-width: 400px;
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
echo "=== Formação Dev · 603 exercícios em 17 trilhas ==="
pwd
whoami

mkdir -p projeto/logs
echo "INFO trilha Java 25 carregada (90 exercicios)" > projeto/logs/app.log
echo "INFO trilha JavaScript carregada (84 exercicios)" >> projeto/logs/app.log
echo "ERROR falha simulada ao conectar no banco" >> projeto/logs/app.log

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

const URL_CODE_OPTION = "__url_code__";

function parseLangParam(raw: string | null): SandboxMode | undefined {
  if (!raw) return undefined;
  const norm = raw.toLowerCase().trim();
  if (norm === "java") return "java";
  if (norm === "javascript" || norm === "js") return "javascript";
  if (norm === "html" || norm === "html-css" || norm === "web") return "html";
  if (norm === "sql" || norm === "mysql" || norm === "postgresql" || norm === "oracle") {
    return "sql";
  }
  if (norm === "bash" || norm === "sh" || norm === "linux" || norm === "linux-terminal") {
    return "bash";
  }
  return undefined;
}

function PlaygroundContent() {
  const searchParams = useSearchParams();
  const snippetId = searchParams.get("snippet");
  const langParam = searchParams.get("lang");
  const codeParam = searchParams.get("code");

  const matchedSnippet = useMemo(
    () => (snippetId ? CHEATSHEETS.find((c) => c.id === snippetId) : undefined),
    [snippetId],
  );

  const initialMode: SandboxMode =
    parseLangParam(langParam) ?? matchedSnippet?.playgroundLang ?? "java";

  const initialTemplateId =
    codeParam !== null && codeParam.length > 0
      ? URL_CODE_OPTION
      : matchedSnippet && matchedSnippet.playgroundLang === initialMode
        ? matchedSnippet.id
        : "";

  const querySignature = `${langParam ?? ""}|${snippetId ?? ""}|${codeParam ?? ""}`;
  const [lastSignature, setLastSignature] = useState(querySignature);
  const [modo, setModo] = useState<SandboxMode>(initialMode);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(initialTemplateId);

  if (lastSignature !== querySignature) {
    setLastSignature(querySignature);
    setModo(initialMode);
    setSelectedTemplateId(initialTemplateId);
  }

  const modeExamples = useMemo(
    () => CHEATSHEETS.filter((c) => c.playgroundLang === modo),
    [modo],
  );

  const activeTemplate = useMemo(() => {
    if (selectedTemplateId === URL_CODE_OPTION && codeParam !== null) {
      return {
        starterCode: codeParam,
        starterCss: modo === "html" ? "" : undefined,
        starterJs: modo === "html" ? "" : undefined,
      };
    }

    if (selectedTemplateId) {
      const picked = CHEATSHEETS.find(
        (c) => c.id === selectedTemplateId && c.playgroundLang === modo,
      );
      if (picked) {
        return {
          starterCode: picked.runnableCode ?? picked.code,
          starterCss: modo === "html" ? (picked.runnableCss ?? "") : undefined,
          starterJs: modo === "html" ? (picked.runnableJs ?? "") : undefined,
        };
      }
    }

    return TEMPLATES[modo];
  }, [codeParam, modo, selectedTemplateId]);

  function handleSelectMode(nextMode: SandboxMode) {
    setModo(nextMode);
    setSelectedTemplateId("");
  }

  const currentModeMeta = MODES.find((m) => m.value === modo) ?? MODES[0];

  const [popoverOpen, setPopoverOpen] = useState(false);
  const [templateQuery, setTemplateQuery] = useState("");

  const activeTemplateLabel = useMemo(() => {
    if (selectedTemplateId === URL_CODE_OPTION && codeParam !== null) {
      return "Código recebido via URL";
    }
    if (selectedTemplateId) {
      const picked = modeExamples.find((ex) => ex.id === selectedTemplateId);
      if (picked) return picked.title;
    }
    return `Template inicial (${currentModeMeta.label})`;
  }, [codeParam, currentModeMeta.label, modeExamples, selectedTemplateId]);

  const groupedFilteredExamples = useMemo(() => {
    const q = templateQuery.trim().toLowerCase();
    const list = q
      ? modeExamples.filter(
          (ex) =>
            ex.title.toLowerCase().includes(q) ||
            ex.summary.toLowerCase().includes(q) ||
            (ex.category ?? "").toLowerCase().includes(q),
        )
      : modeExamples;

    const groups = new Map<string, typeof modeExamples>();
    for (const ex of list) {
      const cat = ex.category || "Exemplos";
      const arr = groups.get(cat);
      if (arr) arr.push(ex);
      else groups.set(cat, [ex]);
    }
    return Array.from(groups.entries());
  }, [modeExamples, templateQuery]);

  function pickTemplate(id: string) {
    setSelectedTemplateId(id);
    setPopoverOpen(false);
    setTemplateQuery("");
  }

  return (
    <div className={`${s.root} lg:h-[calc(100dvh-3.5rem)] lg:overflow-hidden`}>
      <main className="mx-auto flex w-full flex-1 flex-col gap-3 px-4 py-3 pb-24 sm:px-6 md:pb-4 lg:min-h-0 lg:overflow-hidden lg:px-8">
        {/* Barra de controle superior estilo estúdio isométrico */}
        <section
          aria-label="Controles do estúdio Playground"
          className={`${s.card} flex shrink-0 flex-col gap-2.5 px-3.5 py-2.5 xl:flex-row xl:items-center xl:justify-between`}
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className={s.pillBrand}>
              <Terminal className="h-3 w-3" aria-hidden="true" />
              Estúdio Sandbox
            </span>
            <h1 className="text-base font-black tracking-tight sm:text-lg">
              Playground Livre
            </h1>
            <span className={`${s.mono} ${s.muted} hidden text-xs md:inline`}>
              · 609 exercícios em 17 trilhas
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* 5 modos com .topnavItem / .topnavOn */}
            <div
              role="group"
              aria-label="Linguagem do playground"
              className={`no-scrollbar flex w-full items-center gap-1 overflow-x-auto rounded-xl border ${s.line} p-1 xl:w-auto`}
              style={{ background: "var(--iso-stage)" }}
            >
              {MODES.map((m) => {
                const Icon = m.icon;
                const active = modo === m.value;
                return (
                  <button
                    key={m.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSelectMode(m.value)}
                    className={`${s.topnavItem} ${
                      active ? s.topnavOn : ""
                    } shrink-0 whitespace-nowrap cursor-pointer`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Popconfirm / Popover da Lopes UI para templates e exemplos */}
            <Confirm
              mode="popover"
              open={popoverOpen}
              onOpenChange={(nextOpen) => {
                setPopoverOpen(nextOpen);
                if (!nextOpen) setTemplateQuery("");
              }}
              side="bottom"
              align="end"
              tone="primary"
              icon={BookOpen}
              title={`Exemplos · ${currentModeMeta.label}`}
              showCancel={false}
              confirmLabel="Fechar"
              onConfirm={() => setPopoverOpen(false)}
              className="!w-[min(92vw,420px)]"
              description={
                <div className="mt-2 space-y-2.5">
                  <div className="relative flex items-center">
                    <Search className={`pointer-events-none absolute left-2.5 h-3.5 w-3.5 ${s.muted}`} aria-hidden="true" />
                    <input
                      type="search"
                      value={templateQuery}
                      onChange={(e) => setTemplateQuery(e.target.value)}
                      placeholder={`Buscar exemplo em ${currentModeMeta.label}...`}
                      className="w-full rounded-lg border border-border bg-card py-1.5 pl-8 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:outline-2 focus:outline-brand"
                    />
                  </div>

                  <div className="thin-scrollbar max-h-[300px] overflow-y-auto pr-1 space-y-2.5">
                    <div>
                      <p className={`${s.mono} ${s.muted} px-1.5 pb-1 text-[10px] font-bold uppercase tracking-[0.12em]`}>
                        Padrão
                      </p>
                      <button
                        type="button"
                        onClick={() => pickTemplate("")}
                        className={`${s.navItem} ${selectedTemplateId === "" ? s.navItemOn : ""} w-full justify-between text-left cursor-pointer`}
                      >
                        <span className="font-semibold">Template inicial ({currentModeMeta.label})</span>
                        {selectedTemplateId === "" && <Check className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />}
                      </button>

                      {codeParam !== null && codeParam.length > 0 && modo === initialMode && (
                        <button
                          type="button"
                          onClick={() => pickTemplate(URL_CODE_OPTION)}
                          className={`${s.navItem} ${selectedTemplateId === URL_CODE_OPTION ? s.navItemOn : ""} mt-0.5 w-full justify-between text-left cursor-pointer`}
                        >
                          <span className="font-semibold">Código recebido via URL</span>
                          {selectedTemplateId === URL_CODE_OPTION && (
                            <Check className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
                          )}
                        </button>
                      )}
                    </div>

                    {groupedFilteredExamples.length === 0 ? (
                      <p className={`${s.muted} px-2 py-3 text-center text-xs`}>
                        Nenhum exemplo encontrado para &ldquo;{templateQuery}&rdquo;.
                      </p>
                    ) : (
                      groupedFilteredExamples.map(([category, items]) => (
                        <div key={category}>
                          <p className={`${s.mono} ${s.muted} px-1.5 pb-1 text-[10px] font-bold uppercase tracking-[0.12em]`}>
                            {category}
                          </p>
                          <div className="space-y-0.5">
                            {items.map((ex) => {
                              const active = selectedTemplateId === ex.id;
                              return (
                                <button
                                  key={ex.id}
                                  type="button"
                                  onClick={() => pickTemplate(ex.id)}
                                  className={`${s.navItem} ${active ? s.navItemOn : ""} w-full items-start justify-between gap-2 text-left cursor-pointer`}
                                >
                                  <span className="min-w-0 flex-1">
                                    <span className="block text-xs font-semibold leading-snug text-foreground">
                                      {ex.title}
                                    </span>
                                    <span className={`${s.muted} block text-[11px] leading-snug`}>
                                      {ex.summary}
                                    </span>
                                  </span>
                                  {active && <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              }
            >
              <button
                type="button"
                aria-expanded={popoverOpen}
                className={`${s.btn} !px-3 !py-1.5 !text-xs w-full sm:w-auto sm:max-w-[260px] cursor-pointer`}
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--iso-brand-left)" }} aria-hidden="true" />
                <span className="truncate">{activeTemplateLabel}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 opacity-60 transition-transform ${
                    popoverOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </Confirm>

            {/* Link para /cola */}
            <Link
              href="/cola"
              className={`${s.btn} !px-3 !py-1.5 !text-xs`}
            >
              <Lightbulb
                className="h-3.5 w-3.5"
                style={{ color: "var(--iso-brand-left)" }}
                aria-hidden="true"
              />
              <span>Cola Dev</span>
            </Link>
          </div>
        </section>

        {/* Área do Editor / Sandbox */}
        <div className="flex min-h-[520px] flex-1 flex-col lg:min-h-0">
          <CodePlayground
            key={`${modo}:${selectedTemplateId || "default"}:${
              selectedTemplateId === URL_CODE_OPTION ? (codeParam ?? "").slice(0, 32) : ""
            }`}
            language={modo}
            starterCode={activeTemplate.starterCode}
            starterCss={activeTemplate.starterCss}
            starterJs={activeTemplate.starterJs}
          />
        </div>
      </main>
    </div>
  );
}

export default function PlaygroundLivrePage() {
  return (
    <Suspense
      fallback={
        <div className={`${s.root} lg:h-[calc(100dvh-3.5rem)] lg:overflow-hidden`}>
          <main className="mx-auto flex w-full flex-1 flex-col gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <div className={`${s.card} flex items-center gap-2.5 px-3.5 py-2.5`}>
              <span className={s.pillBrand}>
                <Terminal className="h-3 w-3" aria-hidden="true" />
                Estúdio Sandbox
              </span>
              <h1 className="text-base font-black tracking-tight sm:text-lg">
                Playground Livre
              </h1>
            </div>
            <div className={`${s.stage} h-[540px] flex-1 animate-pulse`} />
          </main>
        </div>
      }
    >
      <PlaygroundContent />
    </Suspense>
  );
}
