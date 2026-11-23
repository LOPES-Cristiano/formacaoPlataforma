"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Users, ChevronDown, ChevronUp } from "lucide-react";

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
}: {
  trilhaSlug: string;
  exercicioSlug: string;
}) {
  const [solucoes, setSolucoes] = useState<SolucaoItem[]>([]);
  const [aberta, setAberta] = useState(false);
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    if (!aberta) return;
    setCarregando(true);
    fetch(`/api/solucoes?trilha=${encodeURIComponent(trilhaSlug)}&exercicio=${encodeURIComponent(exercicioSlug)}`)
      .then((r) => r.json())
      .then((d) => setSolucoes(d.solucoes ?? []))
      .catch(() => setSolucoes([]))
      .finally(() => setCarregando(false));
  }, [aberta, trilhaSlug, exercicioSlug]);

  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900/50">
      <button
        type="button"
        onClick={() => setAberta(!aberta)}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-zinc-200 hover:bg-zinc-900 transition cursor-pointer"
      >
        <span className="inline-flex items-center gap-2">
          <Users className="h-4 w-4 text-indigo-400" />
          Resoluções da comunidade
        </span>
        {aberta ? (
          <ChevronUp className="h-4 w-4 text-zinc-400" />
        ) : (
          <ChevronDown className="h-4 w-4 text-zinc-400" />
        )}
      </button>

      <AnimatePresence initial={false}>
        {aberta && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="border-t border-zinc-800 p-4 space-y-3">
              {carregando ? (
                <p className="text-xs text-zinc-400">Carregando resoluções...</p>
              ) : solucoes.length === 0 ? (
                <p className="text-xs text-zinc-400">
                  Nenhuma resolução compartilhada ainda. Seja o primeiro a concluir!
                </p>
              ) : (
                solucoes.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-md border border-zinc-800 bg-zinc-950 p-3 space-y-2"
                  >
                    <div className="flex items-center gap-2 text-xs text-zinc-300">
                      {s.perfil?.avatar_url && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={s.perfil.avatar_url}
                          alt={s.perfil.nome_completo ?? "Aluno"}
                          className="h-5 w-5 rounded-full"
                        />
                      )}
                      <span className="font-medium">
                        {s.perfil?.nome_completo ?? s.perfil?.github_usuario ?? "Aluno"}
                      </span>
                    </div>
                    <pre className="overflow-x-auto rounded bg-zinc-900 p-2.5 text-xs text-zinc-200">
                      <code>{s.codigo_enviado}</code>
                    </pre>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
