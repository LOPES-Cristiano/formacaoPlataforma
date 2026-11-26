"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, ChevronUp, Copy, Users } from "lucide-react";
import { Avatar, toast } from "lopes-ui";
import s from "@/components/iso/IsoHome.module.css";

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
    <div className={`${s.root} ${s.card} !min-h-0 !flex-none overflow-hidden`}>
      <button
        type="button"
        aria-expanded={aberta}
        onClick={() => setAberta(!aberta)}
        className="flex w-full cursor-pointer items-center justify-between px-4 py-3.5 text-left text-sm font-bold transition hover:opacity-90"
      >
        <span className="inline-flex items-center gap-2">
          <Users className="h-4 w-4 shrink-0" style={{ color: "var(--iso-brand-left)" }} aria-hidden="true" />
          <span>Resoluções da Comunidade</span>
          {solucoes.length > 0 && (
            <span className={s.pillBrand}>{solucoes.length}</span>
          )}
        </span>
        {aberta ? (
          <ChevronUp className={`h-4 w-4 ${s.muted}`} aria-hidden="true" />
        ) : (
          <ChevronDown className={`h-4 w-4 ${s.muted}`} aria-hidden="true" />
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
            <div className={`space-y-3 border-t ${s.line} p-4`}>
              {carregando ? (
                <div className="space-y-2">
                  <div className={`${s.stage} h-20 animate-pulse`} />
                  <div className={`${s.stage} h-20 animate-pulse`} />
                </div>
              ) : solucoes.length === 0 ? (
                <div className={`${s.note} px-3.5 py-3`}>
                  <p className={`${s.muted} text-xs leading-relaxed`}>
                    Nenhuma resolução compartilhada ainda neste exercício. Conclua e salve seu
                    código para ser o primeiro!
                  </p>
                </div>
              ) : (
                solucoes.map((sol) => {
                  const nome =
                    sol.perfil?.nome_completo ?? sol.perfil?.github_usuario ?? "Aluno Formação Dev";
                  const copied = copiedId === sol.id;
                  return (
                    <div key={sol.id} className={`${s.item} space-y-2.5`}>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2">
                          <Avatar
                            src={sol.perfil?.avatar_url ?? undefined}
                            name={nome}
                            size="xs"
                          />
                          <span className="truncate text-xs font-bold">
                            {nome}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(sol.id, sol.codigo_enviado)}
                          className={`${s.opt} ${copied ? s.optOk : ""} inline-flex cursor-pointer items-center gap-1.5 !px-2.5 !py-1 !text-[11px]`}
                        >
                          {copied ? (
                            <>
                              <Check className="h-3 w-3" style={{ color: "var(--iso-ok-left)" }} aria-hidden="true" />
                              <span>Copiado</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" aria-hidden="true" />
                              <span>Copiar</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className={`${s.mono} ${s.code} !max-h-56`}>
                        <code>{sol.codigo_enviado}</code>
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
