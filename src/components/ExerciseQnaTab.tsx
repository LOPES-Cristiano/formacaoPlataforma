"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  HelpCircle,
  MessageSquare,
  Plus,
  Send,
} from "lucide-react";
import { Avatar, toast } from "lopes-ui";
import { usePlatform } from "@/context/PlatformContext";
import s from "@/components/iso/IsoHome.module.css";

interface DuvidaResposta {
  id: string;
  autor_nome: string;
  autor_avatar: string | null;
  texto: string;
  data: string;
}

interface DuvidaThread {
  id: string;
  usuario_id?: string;
  trilha_slug: string;
  exercicio_slug: string;
  autor_nome: string;
  autor_avatar: string | null;
  titulo: string;
  pergunta: string;
  codigo_trecho: string | null;
  respostas: DuvidaResposta[];
  resolvida: boolean;
  data_cadastro: string;
  localOnly?: boolean;
}

const LOCAL_DUVIDAS_KEY = "formacao_local_duvidas_v1";

function readLocalDuvidas(): DuvidaThread[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_DUVIDAS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as DuvidaThread[]) : [];
  } catch {
    return [];
  }
}

function writeLocalDuvidas(items: DuvidaThread[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCAL_DUVIDAS_KEY, JSON.stringify(items.slice(0, 120)));
  } catch {
    // ignore storage quota errors
  }
}

function formatDatePtBr(iso: string): string {
  try {
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function ExerciseQnaTab({
  trilhaSlug,
  exercicioSlug,
  exercicioTitulo,
}: {
  trilhaSlug: string;
  exercicioSlug: string;
  exercicioTitulo: string;
}) {
  const { isAuthenticated, perfil } = usePlatform();

  const [remoteDuvidas, setRemoteDuvidas] = useState<DuvidaThread[]>([]);
  const [localDuvidas, setLocalDuvidas] = useState<DuvidaThread[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"todas" | "abertas" | "resolvidas">("todas");

  // Formulário de nova dúvida
  const [formOpen, setFormOpen] = useState(false);
  const [titulo, setTitulo] = useState("");
  const [pergunta, setPergunta] = useState("");
  const [showCodeField, setShowCodeField] = useState(false);
  const [codigoTrecho, setCodigoTrecho] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Estado por thread (expansão e rascunho de resposta)
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [replyingId, setReplyingId] = useState<string | null>(null);

  const autorNome = useMemo(() => {
    if (perfil?.nome_completo) return perfil.nome_completo;
    if (perfil?.github_usuario) return perfil.github_usuario;
    if (typeof window !== "undefined") {
      try {
        const guest = window.localStorage.getItem("formacao_guest_name_v1");
        if (guest?.trim()) return guest.trim();
      } catch {
        // ignore
      }
    }
    return "Visitante";
  }, [perfil]);

  const autorAvatar = perfil?.avatar_url ?? null;

  const loadDuvidas = useCallback(async () => {
    setLoading(true);
    setLocalDuvidas(readLocalDuvidas());
    try {
      const res = await fetch(
        `/api/duvidas?trilha=${encodeURIComponent(trilhaSlug)}&exercicio=${encodeURIComponent(
          exercicioSlug
        )}`
      );
      if (res.ok) {
        const data = (await res.json()) as { duvidas?: DuvidaThread[] };
        setRemoteDuvidas(Array.isArray(data.duvidas) ? data.duvidas : []);
      } else {
        setRemoteDuvidas([]);
      }
    } catch {
      setRemoteDuvidas([]);
    } finally {
      setLoading(false);
    }
  }, [trilhaSlug, exercicioSlug]);

  useEffect(() => {
    loadDuvidas();
  }, [loadDuvidas]);

  const mergedDuvidas = useMemo(() => {
    const byId = new Map<string, DuvidaThread>();
    for (const item of remoteDuvidas) {
      byId.set(item.id, item);
    }
    for (const item of localDuvidas) {
      if (item.trilha_slug !== trilhaSlug || item.exercicio_slug !== exercicioSlug) {
        continue;
      }
      if (!byId.has(item.id)) {
        byId.set(item.id, item);
      }
    }
    return Array.from(byId.values()).sort((a, b) =>
      (b.data_cadastro ?? "").localeCompare(a.data_cadastro ?? "")
    );
  }, [remoteDuvidas, localDuvidas, trilhaSlug, exercicioSlug]);

  const filteredDuvidas = useMemo(() => {
    if (filter === "abertas") return mergedDuvidas.filter((d) => !d.resolvida);
    if (filter === "resolvidas") return mergedDuvidas.filter((d) => d.resolvida);
    return mergedDuvidas;
  }, [mergedDuvidas, filter]);

  function saveToLocalStorage(updater: (prev: DuvidaThread[]) => DuvidaThread[]) {
    setLocalDuvidas((prev) => {
      const next = updater(prev);
      writeLocalDuvidas(next);
      return next;
    });
  }

  async function handleCreateQuestion(e: React.FormEvent) {
    e.preventDefault();
    const cleanTitulo = titulo.trim();
    const cleanPergunta = pergunta.trim();
    const cleanCodigo = codigoTrecho.trim() || null;

    if (cleanTitulo.length < 4) {
      toast.error("Escreva um título resumindo sua dúvida (mínimo 4 caracteres).");
      return;
    }
    if (cleanPergunta.length < 8) {
      toast.error("Descreva sua dúvida com um pouco mais de detalhes.");
      return;
    }

    setSubmitting(true);
    try {
      if (isAuthenticated) {
        const res = await fetch("/api/duvidas", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            acao: "criar",
            trilha_slug: trilhaSlug,
            exercicio_slug: exercicioSlug,
            titulo: cleanTitulo,
            pergunta: cleanPergunta,
            codigo_trecho: cleanCodigo,
          }),
        });

        if (res.ok) {
          const data = (await res.json()) as { duvida?: DuvidaThread };
          if (data.duvida) {
            setRemoteDuvidas((prev) => [data.duvida!, ...prev]);
            setExpandedIds((prev) => ({ ...prev, [data.duvida!.id]: true }));
            resetForm();
            toast.success("Dúvida publicada para a comunidade!");
            return;
          }
        }
      }

      // Fallback local para visitantes ou quando a tabela ainda não foi migrada
      const localItem: DuvidaThread = {
        id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        trilha_slug: trilhaSlug,
        exercicio_slug: exercicioSlug,
        autor_nome: autorNome,
        autor_avatar: autorAvatar,
        titulo: cleanTitulo,
        pergunta: cleanPergunta,
        codigo_trecho: cleanCodigo,
        respostas: [],
        resolvida: false,
        data_cadastro: new Date().toISOString(),
        localOnly: true,
      };
      saveToLocalStorage((prev) => [localItem, ...prev]);
      setExpandedIds((prev) => ({ ...prev, [localItem.id]: true }));
      resetForm();
      toast.success("Dúvida salva localmente neste navegador!");
    } catch {
      const localItem: DuvidaThread = {
        id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        trilha_slug: trilhaSlug,
        exercicio_slug: exercicioSlug,
        autor_nome: autorNome,
        autor_avatar: autorAvatar,
        titulo: cleanTitulo,
        pergunta: cleanPergunta,
        codigo_trecho: cleanCodigo,
        respostas: [],
        resolvida: false,
        data_cadastro: new Date().toISOString(),
        localOnly: true,
      };
      saveToLocalStorage((prev) => [localItem, ...prev]);
      setExpandedIds((prev) => ({ ...prev, [localItem.id]: true }));
      resetForm();
      toast.success("Dúvida salva localmente!");
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setTitulo("");
    setPergunta("");
    setCodigoTrecho("");
    setShowCodeField(false);
    setFormOpen(false);
  }

  async function handleAddReply(duvida: DuvidaThread) {
    const texto = (replyDrafts[duvida.id] ?? "").trim();
    if (texto.length < 2) {
      toast.error("Digite uma resposta antes de enviar.");
      return;
    }

    setReplyingId(duvida.id);
    const localReply: DuvidaResposta = {
      id: `resp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      autor_nome: autorNome,
      autor_avatar: autorAvatar,
      texto,
      data: new Date().toISOString(),
    };

    try {
      if (isAuthenticated && !duvida.localOnly) {
        const res = await fetch("/api/duvidas", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            acao: "responder",
            id: duvida.id,
            texto,
          }),
        });
        if (res.ok) {
          const data = (await res.json()) as { duvida?: DuvidaThread };
          if (data.duvida) {
            setRemoteDuvidas((prev) =>
              prev.map((item) => (item.id === duvida.id ? data.duvida! : item))
            );
            setReplyDrafts((prev) => ({ ...prev, [duvida.id]: "" }));
            toast.success("Resposta adicionada!");
            return;
          }
        }
      }

      // Fallback local
      if (duvida.localOnly) {
        saveToLocalStorage((prev) =>
          prev.map((item) =>
            item.id === duvida.id
              ? { ...item, respostas: [...item.respostas, localReply] }
              : item
          )
        );
      } else {
        setRemoteDuvidas((prev) =>
          prev.map((item) =>
            item.id === duvida.id
              ? { ...item, respostas: [...item.respostas, localReply] }
              : item
          )
        );
      }
      setReplyDrafts((prev) => ({ ...prev, [duvida.id]: "" }));
      toast.success("Resposta registrada localmente!");
    } catch {
      toast.error("Não foi possível enviar sua resposta agora.");
    } finally {
      setReplyingId(null);
    }
  }

  async function handleToggleResolved(duvida: DuvidaThread) {
    const nextResolved = !duvida.resolvida;

    if (isAuthenticated && !duvida.localOnly) {
      try {
        const res = await fetch("/api/duvidas", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            acao: "resolver",
            id: duvida.id,
            resolvida: nextResolved,
          }),
        });
        if (res.ok) {
          const data = (await res.json()) as { duvida?: DuvidaThread };
          if (data.duvida) {
            setRemoteDuvidas((prev) =>
              prev.map((item) => (item.id === duvida.id ? data.duvida! : item))
            );
            toast.info(
              nextResolved ? "Dúvida marcada como resolvida!" : "Dúvida reaberta."
            );
            return;
          }
        }
      } catch {
        // fallback below
      }
    }

    if (duvida.localOnly) {
      saveToLocalStorage((prev) =>
        prev.map((item) =>
          item.id === duvida.id ? { ...item, resolvida: nextResolved } : item
        )
      );
    } else {
      setRemoteDuvidas((prev) =>
        prev.map((item) =>
          item.id === duvida.id ? { ...item, resolvida: nextResolved } : item
        )
      );
    }
    toast.info(nextResolved ? "Dúvida marcada como resolvida!" : "Dúvida reaberta.");
  }

  return (
    <div className={`${s.root} !min-h-0 !flex-none !bg-transparent space-y-4`}>
      {/* Cabeçalho & ações */}
      <div className={`${s.card} flex flex-wrap items-center justify-between gap-3 p-4`}>
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <HelpCircle className="h-4 w-4 shrink-0" style={{ color: "var(--iso-brand-left)" }} aria-hidden="true" />
            <h3 className="text-sm font-extrabold tracking-tight">
              Dúvidas sobre este exercício
            </h3>
            <span className={s.pillBrand}>{mergedDuvidas.length}</span>
          </div>
          <p className={`${s.muted} text-xs leading-relaxed`}>
            Pergunte, compartilhe trechos de código e ajude outros alunos em{" "}
            <strong className="font-semibold" style={{ color: "var(--iso-text)" }}>
              {exercicioTitulo}
            </strong>
            .
          </p>
        </div>

        <button
          type="button"
          onClick={() => setFormOpen((o) => !o)}
          className={`${formOpen ? s.btn : s.btnBrand} cursor-pointer !px-3 !py-1.5 !text-xs`}
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{formOpen ? "Fechar formulário" : "Nova Dúvida"}</span>
        </button>
      </div>

      {/* Formulário de criação */}
      <AnimatePresence initial={false}>
        {formOpen && (
          <motion.form
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onSubmit={handleCreateQuestion}
            className="overflow-hidden"
          >
            <div className={`${s.card} space-y-3 p-4`}>
              <div className="space-y-1">
                <label htmlFor="qna-titulo" className="block text-xs font-bold">
                  Título da dúvida
                </label>
                <input
                  id="qna-titulo"
                  type="text"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  maxLength={140}
                  placeholder="Ex.: Por que meu loop imprime um número a mais?"
                  className={`w-full rounded-lg border ${s.line} bg-background px-3 py-2 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none`}
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="qna-pergunta" className="block text-xs font-bold">
                  Explique o que tentou e o que aconteceu
                </label>
                <textarea
                  id="qna-pergunta"
                  rows={3}
                  value={pergunta}
                  onChange={(e) => setPergunta(e.target.value)}
                  maxLength={4000}
                  placeholder="Descreva sua dúvida, mensagem de erro ou comportamento inesperado..."
                  className={`w-full resize-y rounded-lg border ${s.line} bg-background px-3 py-2 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none`}
                />
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setShowCodeField((v) => !v)}
                  className={`${s.opt} ${showCodeField ? s.optOn : ""} inline-flex cursor-pointer items-center gap-1.5 !px-2.5 !py-1 !text-xs`}
                >
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {showCodeField ? "Remover trecho de código" : "Anexar trecho de código (opcional)"}
                  </span>
                </button>

                {showCodeField && (
                  <textarea
                    rows={4}
                    value={codigoTrecho}
                    onChange={(e) => setCodigoTrecho(e.target.value)}
                    maxLength={8000}
                    placeholder="Cole aqui o trecho relevante do seu código..."
                    className={`${s.mono} w-full resize-y rounded-lg border ${s.line} bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none`}
                  />
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className={`${s.muted} text-[11px]`}>
                  {isAuthenticated
                    ? `Publicando como ${autorNome}`
                    : "Modo visitante: a dúvida será salva localmente neste navegador."}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={resetForm}
                    className={`${s.btn} cursor-pointer !px-3 !py-1.5 !text-xs`}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className={`${s.btnBrand} cursor-pointer !px-3.5 !py-1.5 !text-xs`}
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{submitting ? "Publicando..." : "Publicar Dúvida"}</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Filtros */}
      {mergedDuvidas.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "todas", label: "Todas" },
              { id: "abertas", label: "Abertas" },
              { id: "resolvidas", label: "Resolvidas" },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`${s.opt} ${active ? s.optOn : ""} cursor-pointer !px-2.5 !py-1 !text-xs`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Lista de dúvidas */}
      {loading ? (
        <div className="space-y-2.5">
          <div className={`${s.stage} h-24 animate-pulse`} />
          <div className={`${s.stage} h-24 animate-pulse`} />
        </div>
      ) : filteredDuvidas.length === 0 ? (
        <div className={`${s.stage} space-y-2 p-6 text-center`}>
          <MessageSquare
            className={`mx-auto h-6 w-6 ${s.muted}`}
            aria-hidden="true"
          />
          <p className="text-sm font-bold">
            {mergedDuvidas.length === 0
              ? "Nenhuma dúvida publicada ainda"
              : "Nenhuma dúvida neste filtro"}
          </p>
          <p className={`${s.muted} mx-auto max-w-md text-xs leading-relaxed`}>
            Ficou travado em alguma parte do enunciado ou em um erro no terminal? Clique em{" "}
            <strong style={{ color: "var(--iso-text)" }}>Nova Dúvida</strong> para registrar sua pergunta.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredDuvidas.map((duvida) => {
            const isExpanded = Boolean(expandedIds[duvida.id]);
            const draft = replyDrafts[duvida.id] ?? "";
            return (
              <article
                key={duvida.id}
                className={`${s.card} space-y-3 p-4 transition`}
                style={
                  duvida.resolvida
                    ? { borderColor: "color-mix(in oklab, var(--iso-ok-left) 42%, var(--iso-line))" }
                    : undefined
                }
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Avatar
                      src={duvida.autor_avatar ?? undefined}
                      name={duvida.autor_nome}
                      size="xs"
                    />
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold leading-snug">
                        {duvida.titulo}
                      </h4>
                      <p className={`${s.mono} ${s.muted} truncate text-[11px]`}>
                        {duvida.autor_nome} · {formatDatePtBr(duvida.data_cadastro)}
                        {duvida.localOnly ? " · Local" : ""}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {duvida.resolvida && (
                      <span
                        className={s.pill}
                        style={{
                          color: "var(--iso-ok-left)",
                          borderColor: "color-mix(in oklab, var(--iso-ok-left) 40%, var(--iso-line))",
                        }}
                      >
                        Resolvida ✓
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleToggleResolved(duvida)}
                      className={`${s.opt} ${duvida.resolvida ? s.optOk : ""} inline-flex cursor-pointer items-center gap-1 !px-2.5 !py-1 !text-[11px]`}
                      title={
                        duvida.resolvida ? "Reabrir dúvida" : "Marcar dúvida como resolvida"
                      }
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5"
                        style={{
                          color: duvida.resolvida ? "var(--iso-ok-left)" : "var(--iso-text-muted)",
                        }}
                        aria-hidden="true"
                      />
                      <span className="hidden sm:inline">
                        {duvida.resolvida ? "Reabrir" : "Resolver"}
                      </span>
                    </button>
                  </div>
                </div>

                <p className="whitespace-pre-wrap text-xs leading-relaxed sm:text-sm">
                  {duvida.pergunta}
                </p>

                {duvida.codigo_trecho && (
                  <pre className={`${s.mono} ${s.code} !max-h-48`}>
                    <code>{duvida.codigo_trecho}</code>
                  </pre>
                )}

                <div className={`flex items-center justify-between border-t ${s.line} pt-2`}>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedIds((prev) => ({ ...prev, [duvida.id]: !isExpanded }))
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold transition hover:opacity-85"
                    style={{ color: "var(--iso-brand-left)" }}
                  >
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {duvida.respostas.length}{" "}
                      {duvida.respostas.length === 1 ? "resposta" : "respostas"}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-2.5 pt-2">
                        {duvida.respostas.length > 0 && (
                          <div
                            className="space-y-2 border-l-2 pl-3"
                            style={{ borderColor: "color-mix(in oklab, var(--brand) 38%, var(--iso-line))" }}
                          >
                            {duvida.respostas.map((resp) => (
                              <div key={resp.id} className={`${s.item} space-y-1 !p-2.5`}>
                                <div className="flex items-center gap-2">
                                  <Avatar
                                    src={resp.autor_avatar ?? undefined}
                                    name={resp.autor_nome}
                                    size="xs"
                                  />
                                  <span className="text-xs font-bold">
                                    {resp.autor_nome}
                                  </span>
                                  <span className={`${s.mono} ${s.muted} text-[10px]`}>
                                    {formatDatePtBr(resp.data)}
                                  </span>
                                </div>
                                <p className="whitespace-pre-wrap text-xs leading-relaxed">
                                  {resp.texto}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={draft}
                            onChange={(e) =>
                              setReplyDrafts((prev) => ({
                                ...prev,
                                [duvida.id]: e.target.value,
                              }))
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                handleAddReply(duvida);
                              }
                            }}
                            placeholder="Escreva uma resposta ou dica..."
                            className={`min-w-0 flex-1 rounded-lg border ${s.line} bg-background px-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none`}
                          />
                          <button
                            type="button"
                            disabled={replyingId === duvida.id || !draft.trim()}
                            onClick={() => handleAddReply(duvida)}
                            className={`${s.btnBrand} cursor-pointer !px-3 !py-1.5 !text-xs`}
                          >
                            <Send className="h-3 w-3" aria-hidden="true" />
                            <span>Responder</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
