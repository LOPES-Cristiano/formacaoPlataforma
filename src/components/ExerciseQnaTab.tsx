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
import { Avatar, Badge, Button, toast } from "lopes-ui";
import { usePlatform } from "@/context/PlatformContext";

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
    <div className="space-y-4">
      {/* Cabeçalho & ações */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-brand shrink-0" aria-hidden="true" />
            <h3 className="text-sm font-bold text-foreground">
              Dúvidas sobre este exercício
            </h3>
            <Badge variant="neutral" className="px-2 py-0.5 text-[10px]">
              {mergedDuvidas.length}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Pergunte, compartilhe trechos de código e ajude outros alunos em{" "}
            <span className="font-medium text-foreground">{exercicioTitulo}</span>.
          </p>
        </div>

        <Button
          variant={formOpen ? "outline" : "brand"}
          size="sm"
          leftIcon={<Plus className="h-3.5 w-3.5" />}
          onClick={() => setFormOpen((o) => !o)}
        >
          {formOpen ? "Fechar formulário" : "Nova Dúvida"}
        </Button>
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
            <div className="rounded-xl border border-brand-border bg-card p-4 space-y-3">
              <div className="space-y-1">
                <label
                  htmlFor="qna-titulo"
                  className="text-xs font-semibold text-foreground"
                >
                  Título da dúvida
                </label>
                <input
                  id="qna-titulo"
                  type="text"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  maxLength={140}
                  placeholder="Ex.: Por que meu loop imprime um número a mais?"
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="qna-pergunta"
                  className="text-xs font-semibold text-foreground"
                >
                  Explique o que tentou e o que aconteceu
                </label>
                <textarea
                  id="qna-pergunta"
                  rows={3}
                  value={pergunta}
                  onChange={(e) => setPergunta(e.target.value)}
                  maxLength={4000}
                  placeholder="Descreva sua dúvida, mensagem de erro ou comportamento inesperado..."
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25 resize-y"
                />
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setShowCodeField((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline cursor-pointer"
                >
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {showCodeField ? "Remover trecho de código" : "Anexar trecho de código (opcional)"}
                </button>

                {showCodeField && (
                  <textarea
                    rows={4}
                    value={codigoTrecho}
                    onChange={(e) => setCodigoTrecho(e.target.value)}
                    maxLength={8000}
                    placeholder="Cole aqui o trecho relevante do seu código..."
                    className="w-full rounded-lg border border-border bg-surface-muted/70 dark:bg-background px-3 py-2 font-mono text-xs text-foreground placeholder:text-muted-foreground focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25 resize-y"
                  />
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="text-[11px] text-muted-foreground">
                  {isAuthenticated
                    ? `Publicando como ${autorNome}`
                    : "Modo visitante: a dúvida será salva localmente neste navegador."}
                </span>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={resetForm}
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    variant="brand"
                    size="sm"
                    disabled={submitting}
                    leftIcon={<Send className="h-3.5 w-3.5" />}
                  >
                    {submitting ? "Publicando..." : "Publicar Dúvida"}
                  </Button>
                </div>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Filtros */}
      {mergedDuvidas.length > 0 && (
        <div className="flex items-center gap-1.5">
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
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "bg-brand text-brand-foreground"
                    : "bg-surface-muted text-muted-foreground hover:text-foreground"
                }`}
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
          <div className="h-24 animate-pulse rounded-xl bg-surface-muted" />
          <div className="h-24 animate-pulse rounded-xl bg-surface-muted" />
        </div>
      ) : filteredDuvidas.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-surface-muted/40 p-6 text-center space-y-2">
          <MessageSquare
            className="mx-auto h-6 w-6 text-muted-foreground"
            aria-hidden="true"
          />
          <p className="text-sm font-semibold text-foreground">
            {mergedDuvidas.length === 0
              ? "Nenhuma dúvida publicada ainda"
              : "Nenhuma dúvida neste filtro"}
          </p>
          <p className="text-xs text-muted-foreground max-w-md mx-auto">
            Ficou travado em alguma parte do enunciado ou em um erro no terminal? Clique em{" "}
            <strong>Nova Dúvida</strong> para registrar sua pergunta.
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
                className={`rounded-xl border bg-card p-4 space-y-3 transition ${
                  duvida.resolvida ? "border-emerald-500/35" : "border-border"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Avatar
                      src={duvida.autor_avatar ?? undefined}
                      name={duvida.autor_nome}
                      size="xs"
                    />
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-foreground leading-snug">
                        {duvida.titulo}
                      </h4>
                      <p className="text-[11px] text-muted-foreground truncate">
                        {duvida.autor_nome} · {formatDatePtBr(duvida.data_cadastro)}
                        {duvida.localOnly ? " · Local" : ""}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {duvida.resolvida && (
                      <Badge variant="success" className="px-2 py-0.5 text-[10px]">
                        Resolvida
                      </Badge>
                    )}
                    <button
                      type="button"
                      onClick={() => handleToggleResolved(duvida)}
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-muted px-2 py-1 text-[11px] font-medium text-muted-foreground hover:text-foreground transition cursor-pointer"
                      title={
                        duvida.resolvida ? "Reabrir dúvida" : "Marcar dúvida como resolvida"
                      }
                    >
                      <CheckCircle2
                        className={`h-3.5 w-3.5 ${
                          duvida.resolvida ? "text-emerald-500" : "text-muted-foreground"
                        }`}
                      />
                      <span className="hidden sm:inline">
                        {duvida.resolvida ? "Reabrir" : "Resolver"}
                      </span>
                    </button>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-foreground/90 whitespace-pre-wrap leading-relaxed">
                  {duvida.pergunta}
                </p>

                {duvida.codigo_trecho && (
                  <pre className="max-h-48 overflow-auto rounded-lg border border-border bg-surface-muted/70 dark:bg-background p-3 font-mono text-xs text-foreground">
                    <code>{duvida.codigo_trecho}</code>
                  </pre>
                )}

                <div className="flex items-center justify-between pt-2 border-t border-border/60">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedIds((prev) => ({ ...prev, [duvida.id]: !isExpanded }))
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline cursor-pointer"
                  >
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {duvida.respostas.length}{" "}
                      {duvida.respostas.length === 1 ? "resposta" : "respostas"}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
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
                          <div className="space-y-2 pl-3 border-l-2 border-brand/30">
                            {duvida.respostas.map((resp) => (
                              <div
                                key={resp.id}
                                className="rounded-lg border border-border bg-surface-muted/50 p-2.5 space-y-1"
                              >
                                <div className="flex items-center gap-2">
                                  <Avatar
                                    src={resp.autor_avatar ?? undefined}
                                    name={resp.autor_nome}
                                    size="xs"
                                  />
                                  <span className="text-xs font-semibold text-foreground">
                                    {resp.autor_nome}
                                  </span>
                                  <span className="text-[10px] text-muted-foreground">
                                    {formatDatePtBr(resp.data)}
                                  </span>
                                </div>
                                <p className="text-xs text-foreground/90 whitespace-pre-wrap leading-relaxed">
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
                            className="flex-1 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
                          />
                          <Button
                            type="button"
                            variant="brand"
                            size="sm"
                            disabled={replyingId === duvida.id || !draft.trim()}
                            onClick={() => handleAddReply(duvida)}
                            leftIcon={<Send className="h-3 w-3" />}
                          >
                            Responder
                          </Button>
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
