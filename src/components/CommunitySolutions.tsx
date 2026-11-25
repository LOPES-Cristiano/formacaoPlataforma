"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, ChevronUp, Copy, Users } from "lucide-react";
import { Avatar, Badge, toast } from "lopes-ui";

interface SolucaoItem {
  id: number;
  codigo_enviado: string;
  data_conclusao: string | null;
  perfil: {
    github_usuario: string | null;
    nome_completo: string | null;
    avatar_url: string | null;
  } | null;
}

export function CommunitySolutions({
  trilhaSlug,
  exercicioSlug,
  defaultOpen = false,
}: {
  trilhaSlug: string;
  exercicioSlug: string;
  defaultOpen?: boolean;
}) {
  const [solucoes, setSolucoes] = useState<SolucaoItem[]>([]);
  const [aberta, setAberta] = useState(defaultOpen);
  const [carregando, setCarregando] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  useEffect(() => {
    if (!aberta) return;
    let active = true;
    setCarregando(true);
    fetch(
      `/api/solucoes?trilha=${encodeURIComponent(trilhaSlug)}&exercicio=${encodeURIComponent(
        exercicioSlug
      )}`
    )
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
  }, [aberta, trilhaSlug, exercicioSlug]);

  function handleCopy(id: number, code: string) {
    navigator.clipboard?.writeText(code).then(() => {
      setCopiedId(id);
      toast.info("Código copiado para a área de transferência.");
      setTimeout(() => setCopiedId(null), 1800);
    });
  }

  return (
    <div className="rounded-xl border border-border bg-card shadow-[var(--shadow-card)] overflow-hidden">
      <button
        type="button"
        aria-expanded={aberta}
        onClick={() => setAberta(!aberta)}
        className="flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-semibold text-foreground hover:bg-surface-hover transition cursor-pointer"
      >
        <span className="inline-flex items-center gap-2">
          <Users className="h-4 w-4 text-brand" aria-hidden="true" />
          <span>Resoluções da Comunidade</span>
          {solucoes.length > 0 && (
            <Badge variant="neutral" className="px-2 py-0.5 text-[10px]">
              {solucoes.length}
            </Badge>
          )}
        </span>
        {aberta ? (
          <ChevronUp className="h-4 w-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        )}
      </button>

      <AnimatePresence initial={false}>
        {aberta && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="border-t border-border p-4 space-y-3">
              {carregando ? (
                <div className="space-y-2">
                  <div className="h-20 animate-pulse rounded-lg bg-surface-muted" />
                  <div className="h-20 animate-pulse rounded-lg bg-surface-muted" />
                </div>
              ) : solucoes.length === 0 ? (
                <p className="text-xs text-muted-foreground py-2">
                  Nenhuma resolução compartilhada ainda neste exercício. Conclua e salve seu
                  código para ser o primeiro!
                </p>
              ) : (
                solucoes.map((s) => {
                  const nome =
                    s.perfil?.nome_completo ?? s.perfil?.github_usuario ?? "Aluno Formação Dev";
                  return (
                    <div
                      key={s.id}
                      className="rounded-lg border border-border bg-surface p-3 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <Avatar
                            src={s.perfil?.avatar_url ?? undefined}
                            name={nome}
                            size="xs"
                          />
                          <span className="truncate text-xs font-semibold text-foreground">
                            {nome}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(s.id, s.codigo_enviado)}
                          className="inline-flex items-center gap-1 rounded-md border border-border bg-surface-muted px-2 py-1 text-[11px] font-medium text-muted-foreground hover:text-foreground transition cursor-pointer"
                        >
                          {copiedId === s.id ? (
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
                      <pre className="max-h-56 overflow-auto rounded-lg border border-border bg-surface-muted/70 dark:bg-background p-3 font-mono text-xs text-foreground">
                        <code>{s.codigo_enviado}</code>
                      </pre>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
