"use client";

import { useMemo, useState } from "react";
import {
  Bug,
  CheckCircle2,
  HelpCircle,
  Puzzle,
  Sparkles,
  XCircle,
} from "lucide-react";
import { Badge, Card, SegmentedControl, toast } from "lopes-ui";
import {
  CHALLENGES_BANK,
  type ChallengeCategory,
  type ChallengeItem,
} from "@/lib/challenges-bank";
import { usePlatform } from "@/context/PlatformContext";

const CATEGORY_META: Record<
  ChallengeCategory,
  { label: string; icon: typeof HelpCircle; badge: string }
> = {
  fixacao: { label: "Fixação", icon: HelpCircle, badge: "+10 XP" },
  complete: { label: "Complete o Código", icon: Puzzle, badge: "+15 XP" },
  erro: { label: "Caça ao Bug", icon: Bug, badge: "+20 XP" },
};

export default function DesafiosPage() {
  const { awardFocusSessionXp } = usePlatform();
  const [categoria, setCategoria] = useState<"todas" | ChallengeCategory>("todas");
  const [trilha, setTrilha] = useState<string>("todas");
  const [respostas, setRespostas] = useState<Record<string, number>>({});
  const [resolvidos, setResolvidos] = useState<Record<string, boolean>>({});

  const filtrados = useMemo(() => {
    return CHALLENGES_BANK.filter((item) => {
      if (categoria !== "todas" && item.category !== categoria) return false;
      if (trilha !== "todas" && item.track !== trilha) return false;
      return true;
    });
  }, [categoria, trilha]);

  function handleAnswer(item: ChallengeItem, idx: number) {
    setRespostas((prev) => ({ ...prev, [item.id]: idx }));
    if (idx === item.correctIndex && !resolvidos[item.id]) {
      setResolvidos((prev) => ({ ...prev, [item.id]: true }));
      awardFocusSessionXp(item.xp);
      toast.success(`Acertou! +${item.xp} XP`, {
        description: item.title,
      });
    }
  }

  const totalAcertos = Object.keys(resolvidos).length;

  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-soft-foreground mb-2">
            <Sparkles className="h-3.5 w-3.5" />
            Prática Rápida por Categoria
          </div>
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
          {totalAcertos} de {CHALLENGES_BANK.length} resolvidos nesta sessão
        </Badge>
      </div>

      {/* Filtros */}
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
            ]}
          />
        </div>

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
              { value: "web", label: "Web" },
            ]}
          />
        </div>
      </div>

      {/* Grid de Desafios */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtrados.map((item) => {
          const meta = CATEGORY_META[item.category];
          const Icon = meta.icon;
          const selected = respostas[item.id];
          const isSolved = Boolean(resolvidos[item.id]);

          return (
            <Card
              key={item.id}
              variant="default"
              radius="xl"
              className={`p-5 flex flex-col justify-between gap-4 ${
                isSolved ? "border-success-border/70" : ""
              }`}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{meta.label}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Badge variant="neutral" className="px-2 py-0.5 text-[10px] uppercase">
                      {item.track}
                    </Badge>
                    <Badge
                      variant={isSolved ? "success" : "primary"}
                      className="px-2 py-0.5 text-[10px]"
                    >
                      {isSolved ? "Concluído ✓" : meta.badge}
                    </Badge>
                  </div>
                </div>

                <div>
                  <h2 className="text-base font-bold text-foreground">{item.title}</h2>
                  <p className="mt-1 text-xs sm:text-sm text-muted-foreground">{item.prompt}</p>
                </div>

                {item.code && (
                  <pre className="overflow-x-auto rounded-xl border border-border bg-surface-muted/80 dark:bg-zinc-950 p-3.5 font-mono text-xs leading-relaxed text-foreground">
                    <code>{item.code}</code>
                  </pre>
                )}

                <div className="space-y-2">
                  {item.options.map((opt, idx) => {
                    const isSelected = selected === idx;
                    const isCorrect = idx === item.correctIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleAnswer(item, idx)}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-sm transition cursor-pointer ${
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
                      </button>
                    );
                  })}
                </div>
              </div>

              {selected !== undefined && (
                <div className="rounded-lg border border-border bg-surface-muted/60 p-3 text-xs leading-relaxed text-muted-foreground">
                  <strong className="text-foreground">Explicação: </strong>
                  {item.explanation}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </main>
  );
}
