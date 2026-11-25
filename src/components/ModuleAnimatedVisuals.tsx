"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  Database,
  Globe,
  HardDrive,
  Monitor,
  Play,
  Power,
  RotateCcw,
  Server,
  StepForward,
} from "lucide-react";
import type { VisualDemoId } from "@/lib/module-lessons";

function InteractiveStage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-surface-muted/40">
      <div className="flex items-center justify-between border-b border-border/80 bg-surface-muted/70 px-4 py-2">
        <span className="text-xs font-bold text-foreground">{title}</span>
        <span className="rounded border border-brand-border/60 bg-brand-soft px-2 py-0.5 text-[11px] font-semibold text-brand">
          Interativo
        </span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

/* 1. INTRODUÇÃO: 3 CAMADAS (FRONTEND -> BACKEND -> BANCO) */
function IntroLayersDemo() {
  const [step, setStep] = useState(0);
  const stages = [
    {
      idx: 0,
      label: "Frontend (Cardápio)",
      sub: "Tela do App / Navegador",
      icon: Monitor,
      msg: "1. O cliente clica em 'Finalizar Pedido' na tela. O Frontend envia o pedido ao servidor.",
    },
    {
      idx: 1,
      label: "Backend (Cozinha)",
      sub: "Servidor & Regras",
      icon: Server,
      msg: "2. O Backend valida login, confere o cupom de desconto e calcula o valor oficial.",
    },
    {
      idx: 2,
      label: "Banco de Dados (Estoque)",
      sub: "Armazenamento Durável",
      icon: Database,
      msg: "3. O Banco grava o pedido em disco de forma permanente e devolve o número #1089.",
    },
  ];

  useEffect(() => {
    const id = window.setInterval(() => setStep((s) => (s + 1) % 3), 2800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <InteractiveStage title="As 3 camadas de um sistema web">
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-3">
          {stages.map((st) => {
            const Icon = st.icon;
            const active = step === st.idx;
            return (
              <motion.button
                key={st.label}
                type="button"
                onClick={() => setStep(st.idx)}
                animate={{ y: active ? -2 : 0 }}
                transition={{ duration: 0.18 }}
                className={`rounded-md border p-4 text-left transition cursor-pointer ${
                  active
                    ? "border-brand bg-brand-soft/45 shadow-xs"
                    : "border-border bg-card hover:border-brand/40"
                }`}
              >
                <Icon
                  className={`h-5 w-5 mb-2 ${active ? "text-brand" : "text-muted-foreground"}`}
                />
                <p className="text-sm font-bold text-foreground">{st.label}</p>
                <p className="text-xs text-muted-foreground">{st.sub}</p>
              </motion.button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-card px-4 py-3 text-xs sm:text-sm text-foreground">
          <span>{stages[step].msg}</span>
          <div className="relative inline-flex shrink-0">
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 rounded-md border-2 border-brand/60"
              animate={{ opacity: [0.8, 0.15, 0.8], scale: [1, 1.05, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
            <button
              type="button"
              onClick={() => setStep((s) => (s + 1) % 3)}
              className="relative rounded-md bg-brand px-3 py-1.5 text-xs font-semibold text-brand-foreground hover:opacity-90 transition cursor-pointer"
            >
              Próximo passo →
            </button>
          </div>
        </div>
      </div>
    </InteractiveStage>
  );
}

/* 2. INTRODUÇÃO: RAM VS SSD */
function IntroMemoryDemo() {
  const [ramItems, setRamItems] = useState<string[]>(["Navegador", "pontos = 15"]);
  const [ssdItems, setSsdItems] = useState<string[]>(["projeto.java", "banco_pedidos.db"]);
  const [powerNotice, setPowerNotice] = useState<string | null>(null);

  return (
    <InteractiveStage title="Memória RAM vs Armazenamento (SSD)">
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-brand">
                Memória RAM (Volátil)
              </span>
              <span className="text-[11px] text-muted-foreground">Temporária</span>
            </div>
            {ramItems.length === 0 ? (
              <p className="text-xs italic text-muted-foreground py-2">
                Vazia! Os dados temporários foram apagados sem energia.
              </p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {ramItems.map((it) => (
                  <span
                    key={it}
                    className="rounded-md border border-brand-border/60 bg-brand-soft/50 px-2.5 py-1 font-mono text-xs text-foreground"
                  >
                    {it}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-border bg-card p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <HardDrive className="h-3.5 w-3.5" /> SSD (Persistente)
              </span>
              <span className="text-[11px] text-muted-foreground">Permanente</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ssdItems.map((it) => (
                <span
                  key={it}
                  className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-foreground"
                >
                  {it}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setRamItems(["Navegador", "pontos = 15", "Editor Código"]);
              setPowerNotice("Programa aberto na RAM (rápido, mas temporário).");
            }}
            className="rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:border-brand cursor-pointer"
          >
            + Abrir na RAM
          </button>
          <button
            type="button"
            onClick={() => {
              if (!ssdItems.includes("anotacoes.txt")) {
                setSsdItems((prev) => [...prev, "anotacoes.txt"]);
              }
              setPowerNotice("Arquivo gravado no SSD com segurança.");
            }}
            className="rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:border-emerald-500 cursor-pointer"
          >
            + Salvar no SSD
          </button>
          <button
            type="button"
            onClick={() => {
              setRamItems([]);
              setPowerNotice("Energia desligada! A RAM zerou, mas o SSD preservou tudo.");
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/15 cursor-pointer"
          >
            <Power className="h-3.5 w-3.5" /> Desligar PC
          </button>
        </div>

        {powerNotice && (
          <p className="text-xs text-muted-foreground border-t border-border pt-2.5">
            {powerNotice}
          </p>
        )}
      </div>
    </InteractiveStage>
  );
}

/* 3. INTRODUÇÃO: HTTP REQUEST / RESPONSE */
function IntroHttpDemo() {
  const scenarios = [
    {
      code: 200,
      label: "200 OK",
      path: "GET /api/cursos/html",
      tone: "border-emerald-500/40 bg-emerald-500/8",
      json: `{\n  "status": 200,\n  "curso": "HTML5 & CSS3",\n  "aulas": 30\n}`,
    },
    {
      code: 404,
      label: "404 Not Found",
      path: "GET /api/cursos/inexistente",
      tone: "border-amber-500/40 bg-amber-500/8",
      json: `{\n  "status": 404,\n  "erro": "Recurso não encontrado"\n}`,
    },
    {
      code: 500,
      label: "500 Server Error",
      path: "GET /api/pagamentos",
      tone: "border-rose-500/40 bg-rose-500/8",
      json: `{\n  "status": 500,\n  "erro": "Falha interna no servidor"\n}`,
    },
  ];
  const [idx, setIdx] = useState(0);
  const current = scenarios[idx];

  return (
    <InteractiveStage title="Ciclo Requisição → Resposta HTTP">
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {scenarios.map((s, i) => (
            <button
              key={s.code}
              type="button"
              onClick={() => setIdx(i)}
              className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-bold transition cursor-pointer ${
                i === idx
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 items-stretch">
          <div className="rounded-xl border border-border bg-card p-4 space-y-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase text-brand">
              <Globe className="h-3.5 w-3.5" /> Requisição do Navegador
            </span>
            <p className="font-mono text-xs text-foreground bg-surface-muted rounded-lg px-3 py-2.5">
              {current.path}
            </p>
          </div>

          <motion.div
            key={current.code}
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            className={`rounded-xl border p-4 space-y-2 ${current.tone}`}
          >
            <span className="text-[11px] font-bold uppercase text-foreground">
              Resposta do Servidor
            </span>
            <pre className="font-mono text-xs leading-relaxed text-foreground overflow-x-auto">
              {current.json}
            </pre>
          </motion.div>
        </div>
      </div>
    </InteractiveStage>
  );
}

/* 4. INTRODUÇÃO: ALGORITMO DE DESCONTO */
function IntroAlgorithmDemo() {
  const [valor, setValor] = useState(100);
  const temDesconto = valor >= 100;
  const desconto = temDesconto ? valor * 0.1 : 0;
  const total = valor - desconto;

  return (
    <InteractiveStage title="Simulador de Algoritmo — Regra de Desconto">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3">
          <label htmlFor="algo-val" className="text-xs sm:text-sm font-medium text-foreground">
            Valor da compra:{" "}
            <strong className="font-mono text-base text-brand">R$ {valor},00</strong>
          </label>
          <input
            id="algo-val"
            type="range"
            min={50}
            max={200}
            step={10}
            value={valor}
            onChange={(e) => setValor(Number(e.target.value))}
            className="w-52 accent-brand cursor-pointer"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3 text-xs">
          <div className="rounded-xl border border-border bg-card p-3.5">
            <p className="text-muted-foreground font-mono">1. ENTRADA</p>
            <p className="mt-1 text-sm font-bold text-foreground">valor = {valor}</p>
          </div>
          <div
            className={`rounded-xl border p-3.5 ${
              temDesconto
                ? "border-emerald-500/40 bg-emerald-500/10"
                : "border-amber-500/40 bg-amber-500/10"
            }`}
          >
            <p className="font-mono text-muted-foreground">2. CONDIÇÃO (valor &gt;= 100)</p>
            <p className="mt-1 text-sm font-bold text-foreground">
              {temDesconto ? "VERDADEIRO (-10%)" : "FALSO (sem desconto)"}
            </p>
          </div>
          <div className="rounded-xl border border-brand-border/60 bg-brand-soft/35 p-3.5">
            <p className="font-mono text-brand">3. SAÍDA</p>
            <p className="mt-1 text-sm font-extrabold text-foreground">
              Total: R$ {total.toFixed(2).replace(".", ",")}
            </p>
          </div>
        </div>
      </div>
    </InteractiveStage>
  );
}

/* 5. JAVA: VARIÁVEIS E MEMÓRIA PASSO A PASSO */
function JavaVariablesDemo() {
  const [step, setStep] = useState(1);
  const codeLines = [
    `String nome = "Ana";`,
    `int idade = 22;`,
    `double preco = 49.90;`,
    `System.out.println(nome + " - R$ " + preco);`,
  ];

  const vars = [
    { name: "nome", type: "String", value: `"Ana"`, minStep: 1 },
    { name: "idade", type: "int", value: "22", minStep: 2 },
    { name: "preco", type: "double", value: "49.90", minStep: 3 },
  ].filter((v) => step >= v.minStep);

  return (
    <InteractiveStage title="Execução passo a passo — Exercicio01.java">
      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-3 font-mono text-xs space-y-1">
            {codeLines.map((line, i) => {
              const active = i + 1 === step;
              return (
                <div
                  key={line}
                  className={`flex items-center gap-3 rounded-md px-2.5 py-1.5 transition ${
                    active
                      ? "bg-brand-soft text-brand font-bold border-l-2 border-brand"
                      : "text-muted-foreground"
                  }`}
                >
                  <span className="w-4 text-right opacity-60">{i + 1}</span>
                  <span>{line}</span>
                </div>
              );
            })}
          </div>

          <div className="space-y-3">
            <div className="rounded-xl border border-border bg-card p-3.5 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand">
                Caixas na Memória RAM
              </p>
              <div className="flex flex-wrap gap-2">
                {vars.map((v) => (
                  <motion.div
                    key={v.name}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="rounded-lg border border-border bg-surface-muted px-2.5 py-1.5 font-mono text-xs"
                  >
                    <span className="text-brand">{v.type}</span>{" "}
                    <span className="text-foreground font-bold">{v.name}</span> ={" "}
                    <span className="text-emerald-600 dark:text-emerald-400">{v.value}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-3.5 font-mono text-xs">
              <p className="text-[10px] uppercase text-muted-foreground mb-1">Console (Saída)</p>
              <p className="text-emerald-600 dark:text-emerald-400 font-semibold">
                {step >= 4 ? "Ana - R$ 49.9" : "(aguardando System.out.println...)"}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setStep((s) => (s >= 4 ? 1 : s + 1))}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3.5 py-1.5 text-xs font-semibold text-brand-foreground hover:opacity-90 cursor-pointer"
          >
            <StepForward className="h-3.5 w-3.5" />
            {step >= 4 ? "Reiniciar execução" : `Executar linha ${step + 1}`}
          </button>
          <span className="text-xs text-muted-foreground">Linha atual: {step} de 4</span>
        </div>
      </div>
    </InteractiveStage>
  );
}

/* 6. JAVA: IF / ELSE IF / ELSE */
function JavaConditionalsDemo() {
  const [nota, setNota] = useState(8);
  const branch = nota >= 7 ? 0 : nota >= 5 ? 1 : 2;
  const rows = [
    { code: `if (nota >= 7) → "Aprovado"`, idx: 0 },
    { code: `else if (nota >= 5) → "Recuperação"`, idx: 1 },
    { code: `else → "Reprovado"`, idx: 2 },
  ];

  return (
    <InteractiveStage title="Fluxo de Decisão — if / else if / else">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3">
          <span className="text-xs sm:text-sm font-medium text-foreground">
            int nota = <strong className="font-mono text-base text-brand">{nota}</strong>;
          </span>
          <input
            type="range"
            min={0}
            max={10}
            value={nota}
            onChange={(e) => setNota(Number(e.target.value))}
            className="w-52 accent-brand cursor-pointer"
          />
        </div>

        <div className="space-y-2 font-mono text-xs">
          {rows.map((r) => {
            const active = branch === r.idx;
            return (
              <div
                key={r.code}
                className={`rounded-xl border px-3.5 py-2.5 transition ${
                  active
                    ? "border-emerald-500/60 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 font-bold"
                    : "border-border bg-card text-muted-foreground"
                }`}
              >
                {active ? "▶ " : "  "}
                {r.code}
              </div>
            );
          })}
        </div>
      </div>
    </InteractiveStage>
  );
}

/* 7. JAVA: FOR LOOP STEPPER */
function JavaLoopsDemo() {
  const [iVal, setIVal] = useState(1);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setIVal((prev) => {
        if (prev >= 5) {
          setPlaying(false);
          return 5;
        }
        return prev + 1;
      });
    }, 900);
    return () => window.clearInterval(id);
  }, [playing]);

  const soma = (iVal * (iVal + 1)) / 2;

  return (
    <InteractiveStage title="Execução Iterativa — Laço for (i = 1 até 5)">
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-3 font-mono text-xs">
          <div className="rounded-xl border border-border bg-card p-3.5">
            <span className="text-muted-foreground">Contador i</span>
            <p className="mt-1 text-xl font-extrabold text-brand">{iVal}</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3.5">
            <span className="text-muted-foreground">Condição i &lt;= 5</span>
            <p className="mt-1 text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
              true
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3.5">
            <span className="text-muted-foreground">soma += i</span>
            <p className="mt-1 text-xl font-extrabold text-foreground">{soma}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (iVal >= 5) setIVal(1);
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3.5 py-1.5 text-xs font-semibold text-brand-foreground hover:opacity-90 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5" /> {playing ? "Pausar" : "Rodar laço"}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setIVal((v) => (v >= 5 ? 1 : v + 1));
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:border-brand cursor-pointer"
          >
            <StepForward className="h-3.5 w-3.5" /> Próxima volta
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setIVal(1);
            }}
            aria-label="Reiniciar laço"
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </InteractiveStage>
  );
}

/* 8. HTML: TAGS RENDERIZANDO NO NAVEGADOR AO VIVO */
function HtmlStructureDemo() {
  const [step, setStep] = useState(3);
  const tags = [
    { id: 1, code: `<h1>Olá, Mundo!</h1>`, label: "Título Principal" },
    { id: 2, code: `<p>Minha primeira página HTML5.</p>`, label: "Parágrafo" },
    { id: 3, code: `<a href="#">Começar agora →</a>`, label: "Link clicável" },
  ];

  return (
    <InteractiveStage title="Código HTML → Resultado no Navegador">
      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-3.5 font-mono text-xs space-y-1.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Código HTML
            </p>
            {tags.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setStep(t.id)}
                className={`block w-full text-left rounded-md px-2.5 py-1.5 transition cursor-pointer ${
                  step >= t.id
                    ? "bg-brand-soft/60 text-brand border border-brand-border/60 font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.code}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-border bg-card p-4 space-y-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Preview Renderizado
            </p>
            {step >= 1 && (
              <motion.h3
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xl font-extrabold text-foreground"
              >
                Olá, Mundo!
              </motion.h3>
            )}
            {step >= 2 && (
              <motion.p
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-muted-foreground"
              >
                Minha primeira página HTML5.
              </motion.p>
            )}
            {step >= 3 && (
              <motion.span
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-block rounded-lg bg-brand px-3 py-1.5 text-xs font-bold text-brand-foreground"
              >
                Começar agora →
              </motion.span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {tags.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setStep(t.id)}
              className={`rounded-lg border px-2.5 py-1 font-semibold transition cursor-pointer ${
                step === t.id
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              Passo {t.id}: {t.label}
            </button>
          ))}
        </div>
      </div>
    </InteractiveStage>
  );
}

/* 9. CSS: BOX MODEL INTERATIVO */
function CssBoxModelDemo() {
  const [layer, setLayer] = useState<"margin" | "border" | "padding" | "content">("padding");
  const info = {
    margin: "margin: 24px — Espaço EXTERNO fora da borda (empurra outros elementos).",
    border: "border: 3px solid — Contorno visível ao redor do elemento.",
    padding: "padding: 20px — Respiro INTERNO entre o texto e a borda.",
    content: "content — O conteúdo real (texto, imagem ou ícone).",
  };

  return (
    <InteractiveStage title="Anatomia do Box Model (clique em cada camada)">
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {(["margin", "border", "padding", "content"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setLayer(k)}
              className={`rounded-lg border px-3 py-1 font-mono text-xs font-bold transition cursor-pointer ${
                layer === k
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {k}
            </button>
          ))}
        </div>

        <div
          className={`rounded-xl border-2 border-dashed p-5 transition ${
            layer === "margin"
              ? "border-amber-500 bg-amber-500/12"
              : "border-border bg-card"
          }`}
        >
          <span className="block font-mono text-[10px] font-bold text-amber-600 dark:text-amber-400 mb-2">
            margin
          </span>
          <div
            className={`rounded-xl border-4 p-5 transition ${
              layer === "border"
                ? "border-brand bg-brand-soft/30"
                : layer === "padding"
                  ? "border-border bg-emerald-500/12"
                  : "border-border bg-surface-muted/40"
            }`}
          >
            <span className="block font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400 mb-2">
              padding
            </span>
            <div
              className={`rounded-lg border px-4 py-3 text-center font-mono text-xs font-bold transition ${
                layer === "content"
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border bg-card text-foreground"
              }`}
            >
              Conteúdo do Botão / Card
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-foreground font-medium">{info[layer]}</p>
      </div>
    </InteractiveStage>
  );
}

export function ModuleAnimatedVisual({ demoId }: { demoId: VisualDemoId }) {
  switch (demoId) {
    case "intro-layers":
      return <IntroLayersDemo />;
    case "intro-memory":
      return <IntroMemoryDemo />;
    case "intro-http":
      return <IntroHttpDemo />;
    case "intro-algorithm":
      return <IntroAlgorithmDemo />;
    case "java-variables":
      return <JavaVariablesDemo />;
    case "java-conditionals":
      return <JavaConditionalsDemo />;
    case "java-loops":
      return <JavaLoopsDemo />;
    case "html-structure":
      return <HtmlStructureDemo />;
    case "css-boxmodel":
      return <CssBoxModelDemo />;
  }
}
