"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Bug,
  CheckCircle2,
  Eye,
  HelpCircle,
  Puzzle,
  XCircle,
} from "lucide-react";
import { Badge, SegmentedControl, toast } from "lopes-ui";
import {
  CHALLENGES_BANK,
  type ChallengeCategory,
  type ChallengeDifficulty,
  type ChallengeItem,
} from "@/lib/challenges-bank";
import { usePlatform } from "@/context/PlatformContext";
import { SpotlightCard } from "@/components/tech/SpotlightCard";
import { InlineCodeChallengeCard } from "@/components/InlineCodeChallengeCard";
import { SmartReviewWidget } from "@/components/SmartReviewWidget";

const CATEGORY_META: Record<
  ChallengeCategory,
  { label: string; icon: typeof HelpCircle }
> = {
  fixacao: { label: "Fixação", icon: HelpCircle },
  complete: { label: "Complete o Código", icon: Puzzle },
  erro: { label: "Caça ao Bug", icon: Bug },
  previsao: { label: "Previsão de Saída", icon: Eye },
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

  function handleAnswer(item: ChallengeItem, idx: number) {
    setRespostas((prev) => ({ ...prev, [item.id]: idx }));
    if (idx === item.correctIndex) {
      const newlySolved = markChallengeSolved(item.id, idx, item.xp);
      if (newlySolved) {
        toast.success(`Acertou! +${item.xp} XP`, {
          description: item.title,
        });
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

  const totalAcertos = CHALLENGES_BANK.filter(
    (item) => solvedChallenges[item.id] !== undefined
  ).length;

  return (
    <main className="mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-20 md:pb-8 space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Desafios Rápidos
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-muted-foreground max-w-2xl">
            Separe seus estudos entre <strong>Fixação</strong>,{" "}
            <strong>Complete o Código</strong> e <strong>Caça ao Bug</strong> para treinar
            raciocínio rápido antes ou depois de escrever código.
          </p>
        </div>

        <Badge variant="primary" className="self-start sm:self-auto px-3 py-1.5 text-xs">
          {totalAcertos} de {CHALLENGES_BANK.length} resolvidos
        </Badge>
      </div>

      {/* Reforço Inteligente (Revisão de 3 min) */}
      <SmartReviewWidget />

      {/* Filtros */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="overflow-x-auto">
            <SegmentedControl
              size="sm"
              value={categoria}
              onChange={(v) => setCategoria(v as "todas" | ChallengeCategory)}
              data={[
                { value: "todas", label: `Todos (${CHALLENGES_BANK.length})` },
                { value: "fixacao", label: "Fixação" },
                { value: "complete", label: "Complete o Código" },
                { value: "erro", label: "Caça ao Bug" },
                { value: "previsao", label: "Previsão de Saída" },
              ]}
            />
          </div>

          <div className="overflow-x-auto">
            <SegmentedControl
              size="sm"
              value={dificuldade}
              onChange={(v) => setDificuldade(v as "todas" | ChallengeDifficulty)}
              data={[
                { value: "todas", label: "Todas Dificuldades" },
                { value: "facil", label: "Fácil" },
                { value: "medio", label: "Médio" },
                { value: "dificil", label: "Difícil" },
                { value: "especialista", label: "Especialista" },
              ]}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="overflow-x-auto">
            <SegmentedControl
              size="sm"
              value={trilha}
              onChange={setTrilha}
              data={[
                { value: "todas", label: "Todas Trilhas" },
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
              ]}
            />
          </div>
          <span className="text-xs text-muted-foreground">
            Exibindo <strong>{filtrados.length}</strong>{" "}
            {filtrados.length === 1 ? "desafio" : "desafios"}
          </span>
        </div>
      </div>

      {/* Grid de Desafios */}
      <div className="grid gap-4 md:grid-cols-2">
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
            <SpotlightCard
              key={item.id}
              className={`scroll-reveal-card rounded-2xl p-5 ${
                isSolved ? "border-success-border/70" : ""
              }`}
            >
              <div className="flex h-full flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{meta.label}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge variant={diffMeta.variant} className="px-2 py-0.5 text-[10px]">
                        {diffMeta.label}
                      </Badge>
                      <Badge variant="neutral" className="px-2 py-0.5 text-[10px] uppercase">
                        {item.track}
                      </Badge>
                      <Badge
                        variant={isSolved ? "success" : "primary"}
                        className="px-2 py-0.5 text-[10px]"
                      >
                        {isSolved ? "Concluído ✓" : `+${item.xp} XP`}
                      </Badge>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-base font-bold text-foreground">{item.title}</h2>
                    <p className="mt-1 text-xs sm:text-sm text-muted-foreground">{item.prompt}</p>
                  </div>

                  {item.code && (
                    <pre className="overflow-x-auto rounded-xl border border-border bg-surface-muted/80 dark:bg-background p-3.5 font-mono text-xs leading-relaxed text-foreground">
                      <code>{item.code}</code>
                    </pre>
                  )}

                  <div className="space-y-2">
                    {item.options.map((opt, idx) => {
                      const isSelected = selected === idx;
                      const isCorrect = idx === item.correctIndex;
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
                          className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                            isSelected
                              ? isCorrect
                                ? "border-success bg-success-soft text-success-soft-foreground font-medium"
                                : "border-danger bg-danger-soft text-danger-soft-foreground font-medium"
                              : "border-border bg-surface hover:bg-surface-hover text-foreground"
                          }`}
                        >
                          <span className="leading-snug">{opt}</span>
                          {isSelected &&
                            (isCorrect ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                            ) : (
                              <XCircle className="h-4 w-4 shrink-0 text-danger" />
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
                      className="rounded-lg border border-border bg-surface-muted/60 p-3 text-xs leading-relaxed text-muted-foreground"
                    >
                      <strong className="text-foreground">Explicação: </strong>
                      {item.explanation}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </main>
  );
}
