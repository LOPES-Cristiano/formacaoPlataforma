"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Bug,
  CheckCircle2,
  Eye,
  HelpCircle,
  Puzzle,
  Sparkles,
  Target,
  XCircle,
  Zap,
} from "lucide-react";
import { toast } from "lopes-ui";
import {
  CHALLENGES_BANK,
  type ChallengeCategory,
  type ChallengeDifficulty,
  type ChallengeItem,
} from "@/lib/challenges-bank";
import { usePlatform } from "@/context/PlatformContext";
import { InlineCodeChallengeCard } from "@/components/InlineCodeChallengeCard";
import { SmartReviewWidget } from "@/components/SmartReviewWidget";
import { PageHeader } from "@/components/tech/PageHeader";
import { Pill } from "@/components/tech/Pill";

const CATEGORY_META: Record<ChallengeCategory, { label: string; icon: typeof HelpCircle }> = {
  fixacao: { label: "Fixação", icon: HelpCircle },
  complete: { label: "Complete o código", icon: Puzzle },
  erro: { label: "Caça ao bug", icon: Bug },
  previsao: { label: "Previsão de saída", icon: Eye },
};

const DIFFICULTY_META: Record<
  ChallengeDifficulty,
  { label: string; variant: "success" | "info" | "warning" | "primary" }
> = {
  facil: { label: "Fácil", variant: "success" },
  medio: { label: "Médio", variant: "info" },
  dificil: { label: "Difícil", variant: "warning" },
  especialista: { label: "Especialista", variant: "primary" },
};

const TRACK_OPTIONS = [
  { value: "todas", label: "Todas as trilhas" },
  { value: "java", label: "Java 25" },
  { value: "js", label: "JavaScript" },
  { value: "html-css", label: "HTML & CSS" },
  { value: "css-avancado", label: "CSS Avançado" },
  { value: "web", label: "Web" },
  { value: "mysql", label: "MySQL" },
  { value: "postgresql", label: "PostgreSQL" },
  { value: "oracle", label: "Oracle" },
  { value: "linux-terminal", label: "Linux" },
  { value: "devops", label: "DevOps" },
  { value: "seguranca", label: "Segurança" },
  { value: "system-design", label: "System Design" },
];

const DIFFICULTY_OPTIONS = [
  { value: "todas", label: "Todas as dificuldades" },
  { value: "facil", label: "Fácil" },
  { value: "medio", label: "Médio" },
  { value: "dificil", label: "Difícil" },
  { value: "especialista", label: "Especialista" },
];

const SELECT =
  "rounded-xl border border-border bg-surface px-3 py-2 text-sm font-medium text-foreground transition focus:border-brand focus:outline-none focus:ring-3 focus:ring-brand/20 cursor-pointer";

const OPTION_LETTERS = ["A", "B", "C", "D", "E"];

/** Renderiza trechos entre crases como codigo inline. */
function InlineMd({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("`") && part.endsWith("`") && part.length > 2 ? (
          <code
            key={i}
            className="rounded-md border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground"
          >
            {part.slice(1, -1)}
          </code>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export default function DesafiosPage() {
  const { solvedChallenges, markChallengeSolved } = usePlatform();
  const [categoria, setCategoria] = useState<"todas" | ChallengeCategory>("todas");
  const [dificuldade, setDificuldade] = useState<"todas" | ChallengeDifficulty>("todas");
  const [trilha, setTrilha] = useState<string>("todas");
  const [respostas, setRespostas] = useState<Record<string, number>>({});

  const filtrados = useMemo(() => {
    return CHALLENGES_BANK.filter((item) => {
      if (categoria !== "todas" && item.category !== categoria) return false;
      if (dificuldade !== "todas" && item.difficulty !== dificuldade) return false;
      if (trilha !== "todas" && item.track !== trilha) return false;
      return true;
    });
  }, [categoria, dificuldade, trilha]);

  const countByCategory = useMemo(() => {
    const map: Record<string, number> = { todas: CHALLENGES_BANK.length };
    for (const item of CHALLENGES_BANK) map[item.category] = (map[item.category] ?? 0) + 1;
    return map;
  }, []);

  function handleAnswer(item: ChallengeItem, idx: number) {
    setRespostas((prev) => ({ ...prev, [item.id]: idx }));
    if (idx === item.correctIndex) {
      const newlySolved = markChallengeSolved(item.id, idx, item.xp);
      if (newlySolved) {
        toast.success(`Acertou! +${item.xp} XP`, { description: item.title });
      }
    }
  }

  function handleResetAnswer(itemId: string) {
    setRespostas((prev) => {
      if (!(itemId in prev)) return prev;
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  }

  const totalAcertos = CHALLENGES_BANK.filter((item) => solvedChallenges[item.id] !== undefined).length;
  const xpGanho = CHALLENGES_BANK.filter((item) => solvedChallenges[item.id] !== undefined).reduce(
    (sum, item) => sum + item.xp,
    0
  );
  const filtroAtivo = categoria !== "todas" || dificuldade !== "todas" || trilha !== "todas";

  const categoryChips: Array<{ value: "todas" | ChallengeCategory; label: string }> = [
    { value: "todas", label: "Todos" },
    { value: "fixacao", label: "Fixação" },
    { value: "complete", label: "Complete o código" },
    { value: "erro", label: "Caça ao bug" },
    { value: "previsao", label: "Previsão de saída" },
  ];

  return (
    <main className="mx-auto w-full max-w-[1280px] space-y-8 px-4 pb-24 pt-8 sm:px-6 sm:pt-12 md:pb-12 lg:px-8">
      <PageHeader
        eyebrow="Desafios rápidos"
        icon={Zap}
        title={
          <>
            Treine o raciocínio em <span className="text-gradient">poucos minutos</span>.
          </>
        }
        description="Fixação, complete o código, caça ao bug e previsão de saída. Perguntas curtas para fazer antes ou depois de programar."
        stats={[
          { label: "Resolvidos", value: `${totalAcertos}/${CHALLENGES_BANK.length}` },
          { label: "XP em desafios", value: xpGanho },
        ]}
      />

      {/* Reforço Inteligente (Revisão de 3 min) */}
      <SmartReviewWidget />

      {/* Filtros em uma unica barra */}
      <div className="space-y-3 rounded-2xl border border-border bg-card/70 p-3 backdrop-blur sm:p-4">
        <div
          role="group"
          aria-label="Filtrar por tipo de desafio"
          className="no-scrollbar scroll-fade-x flex gap-1.5 overflow-x-auto"
        >
          {categoryChips.map((chip) => (
            <button
              key={chip.value}
              type="button"
              aria-pressed={categoria === chip.value}
              onClick={() => setCategoria(chip.value)}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                categoria === chip.value
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border bg-surface text-muted-foreground hover:border-brand/50 hover:text-foreground"
              }`}
            >
              {chip.label}
              <span className="font-mono text-[10px] opacity-75">{countByCategory[chip.value] ?? 0}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label className="sr-only" htmlFor="filtro-dificuldade">
            Dificuldade
          </label>
          <select
            id="filtro-dificuldade"
            value={dificuldade}
            onChange={(e) => setDificuldade(e.target.value as "todas" | ChallengeDifficulty)}
            className={SELECT}
          >
            {DIFFICULTY_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>

          <label className="sr-only" htmlFor="filtro-trilha">
            Trilha
          </label>
          <select
            id="filtro-trilha"
            value={trilha}
            onChange={(e) => setTrilha(e.target.value)}
            className={SELECT}
          >
            {TRACK_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>

          {filtroAtivo && (
            <button
              type="button"
              onClick={() => {
                setCategoria("todas");
                setDificuldade("todas");
                setTrilha("todas");
              }}
              className="text-xs font-semibold text-brand hover:underline cursor-pointer"
            >
              Limpar filtros
            </button>
          )}

          <span className="ml-auto text-xs text-muted-foreground" aria-live="polite">
            <strong className="text-foreground tabular-nums">{filtrados.length}</strong>{" "}
            {filtrados.length === 1 ? "desafio" : "desafios"}
          </span>
        </div>
      </div>

      {/* Grid de Desafios */}
      {filtrados.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-border bg-surface-muted/30 p-10 text-center">
          <Target className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden="true" />
          <p className="mt-3 text-base font-bold text-foreground">Nenhum desafio com esses filtros</p>
          <p className="mt-1 text-sm text-muted-foreground">Tente outra combinação de tipo, dificuldade ou trilha.</p>
        </div>
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)] items-stretch gap-5 md:grid-cols-2">
          {filtrados.map((item) => {
            const selected = respostas[item.id] ?? solvedChallenges[item.id];
            const isSolved = solvedChallenges[item.id] !== undefined;

            if (item.category === "complete") {
              return (
                <InlineCodeChallengeCard
                  key={item.id}
                  item={item}
                  selected={selected}
                  isSolved={isSolved}
                  onAnswer={handleAnswer}
                  onReset={handleResetAnswer}
                />
              );
            }

            const meta = CATEGORY_META[item.category];
            const diffMeta = DIFFICULTY_META[item.difficulty];
            const Icon = meta.icon;

            return (
              <article
                key={item.id}
                className={`gb flex h-full min-w-0 flex-col justify-between gap-5 rounded-2xl border bg-card/85 p-6 backdrop-blur transition hover:shadow-[var(--shadow-floating)] ${
                  isSolved ? "border-emerald-500/40" : "border-border"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-bold text-brand">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft ring-1 ring-brand/20">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      {meta.label}
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Pill variant={diffMeta.variant}>{diffMeta.label}</Pill>
                      <Pill variant="neutral" className="uppercase">
                        {item.track}
                      </Pill>
                      <Pill variant={isSolved ? "success" : "primary"}>
                        {isSolved ? (
                          <>
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            Concluído
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-3 w-3" aria-hidden="true" />+{item.xp} XP
                          </>
                        )}
                      </Pill>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="text-lg font-extrabold leading-snug tracking-tight text-foreground">
                      <InlineMd text={item.title} />
                    </h2>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      <InlineMd text={item.prompt} />
                    </p>
                  </div>

                  {item.code && (
                    <pre className="thin-scrollbar overflow-x-auto rounded-xl border border-border bg-surface-muted/70 p-4 font-mono text-xs leading-relaxed text-foreground dark:bg-background">
                      <code>{item.code}</code>
                    </pre>
                  )}

                  <div className="space-y-2">
                    {item.options.map((opt, idx) => {
                      const isSelected = selected === idx;
                      const isCorrect = idx === item.correctIndex;
                      const revealCorrect = selected !== undefined && !isSelected && isCorrect;
                      return (
                        <motion.button
                          key={opt}
                          type="button"
                          whileTap={{ scale: 0.99 }}
                          animate={
                            isSelected
                              ? isCorrect
                                ? { scale: [1, 1.015, 1] }
                                : { x: [0, -4, 4, -2, 0] }
                              : { x: 0, scale: 1 }
                          }
                          transition={{ duration: 0.25 }}
                          onClick={() => handleAnswer(item, idx)}
                          className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition-colors cursor-pointer ${
                            isSelected
                              ? isCorrect
                                ? "border-emerald-500 bg-emerald-500/10 font-medium text-foreground"
                                : "border-rose-500 bg-rose-500/10 font-medium text-foreground"
                              : revealCorrect
                                ? "border-emerald-500/60 border-dashed bg-emerald-500/5 text-foreground"
                                : "border-border bg-surface text-foreground hover:border-brand/40 hover:bg-surface-hover"
                          }`}
                        >
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border font-mono text-[11px] font-bold ${
                              isSelected
                                ? isCorrect
                                  ? "border-emerald-500 bg-emerald-500 text-white"
                                  : "border-rose-500 bg-rose-500 text-white"
                                : "border-border bg-surface-muted text-muted-foreground"
                            }`}
                          >
                            {OPTION_LETTERS[idx] ?? idx + 1}
                          </span>
                          <span className="flex-1 leading-snug">
                            <InlineMd text={opt} />
                          </span>
                          {revealCorrect && (
                            <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                              Correta
                            </span>
                          )}
                          {isSelected &&
                            (isCorrect ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                            ) : (
                              <XCircle className="h-4 w-4 shrink-0 text-rose-500" aria-hidden="true" />
                            ))}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {selected !== undefined && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="rounded-xl border border-border bg-surface-muted/60 p-3.5 text-sm leading-relaxed text-muted-foreground"
                    >
                      <strong className="text-foreground">Explicação: </strong>
                      <InlineMd text={item.explanation} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
