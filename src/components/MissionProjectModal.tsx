"use client";

import { useEffect, useId, useState, type CSSProperties, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  Briefcase,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  FolderGit2,
  Globe,
  ListChecks,
  Loader2,
  PackageCheck,
  Send,
  X,
} from "lucide-react";
import { toast } from "lopes-ui";
import {
  getProjectChecklistDraft,
  getProjectSubmission,
  saveProjectChecklistDraft,
  saveProjectSubmission,
  type MissionProject,
  type ProjectSubmission,
} from "@/lib/mission-projects";
import s from "@/components/iso/IsoHome.module.css";

export interface MissionProjectModalProps {
  project: MissionProject;
  isOpen: boolean;
  onClose: () => void;
  onSubmitted?: (submission: ProjectSubmission) => void;
}

function isValidHttpsUrl(value: string): boolean {
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:";
  } catch {
    return false;
  }
}

export function MissionProjectModal({
  project,
  isOpen,
  onClose,
  onSubmitted,
}: MissionProjectModalProps) {
  const titleId = useId();
  const [checkedRequirements, setCheckedRequirements] = useState<number[]>([]);
  const [repoUrl, setRepoUrl] = useState("");
  const [demoUrl, setDemoUrl] = useState("");
  const [resumo, setResumo] = useState("");
  const [existingSubmission, setExistingSubmission] = useState<ProjectSubmission | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const saved = getProjectSubmission(project.trackSlug);
    const draftChecklist = getProjectChecklistDraft(project.trackSlug);
    setExistingSubmission(saved);
    if (saved) {
      setRepoUrl(saved.repoUrl);
      setDemoUrl(saved.demoUrl ?? "");
      setResumo(saved.resumo ?? "");
      setCheckedRequirements(
        saved.checkedRequirements.length > 0 ? saved.checkedRequirements : draftChecklist,
      );
    } else {
      setRepoUrl("");
      setDemoUrl("");
      setResumo("");
      setCheckedRequirements(draftChecklist);
    }
    setErrorMsg(null);
  }, [isOpen, project.trackSlug]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  function toggleRequirement(index: number) {
    setCheckedRequirements((prev) => {
      const next = prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index].sort((a, b) => a - b);
      saveProjectChecklistDraft(project.trackSlug, next);
      return next;
    });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedRepo = repoUrl.trim();
    const trimmedDemo = demoUrl.trim();
    const trimmedResumo = resumo.trim();

    if (!trimmedRepo) {
      setErrorMsg("Informe a URL do seu repositório GitHub para registrar a entrega.");
      return;
    }

    if (!isValidHttpsUrl(trimmedRepo)) {
      setErrorMsg("A URL do repositório deve ser um endereço válido começando com https://");
      return;
    }

    if (trimmedDemo && !isValidHttpsUrl(trimmedDemo)) {
      setErrorMsg("A URL da demo (quando preenchida) deve começar com https://");
      return;
    }

    setSubmitting(true);
    try {
      const submission: ProjectSubmission = {
        trackSlug: project.trackSlug,
        missaoId: project.id,
        titulo: project.title,
        repoUrl: trimmedRepo,
        demoUrl: trimmedDemo || undefined,
        resumo: trimmedResumo || undefined,
        checkedRequirements,
        submittedAt: new Date().toISOString(),
      };

      const saved = await saveProjectSubmission(submission);
      setExistingSubmission(saved);
      onSubmitted?.(saved);
      toast.success("Projeto de portfólio entregue com sucesso!");
    } catch {
      setErrorMsg("Não foi possível salvar sua entrega agora. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  }

  const totalReqs = project.requirements.length;
  const checkedCount = checkedRequirements.filter((i) => i >= 0 && i < totalReqs).length;
  const checklistPct = totalReqs > 0 ? Math.round((checkedCount / totalReqs) * 100) : 0;
  const checklistLit = totalReqs > 0 ? Math.round((checkedCount / totalReqs) * 12) : 0;

  const difficultyColor =
    project.difficulty === "Iniciante"
      ? "var(--iso-ok-left)"
      : project.difficulty === "Intermediário"
        ? "var(--iso-warn-left)"
        : "var(--iso-brand-left)";

  const inputStyle: CSSProperties = {
    background: "var(--iso-paper)",
    borderColor: "var(--iso-line)",
    color: "var(--iso-text)",
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-xs sm:p-5"
          onClick={onClose}
          role="presentation"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onClick={(e) => e.stopPropagation()}
            className={`${s.root} !min-h-0 !flex-none w-full max-w-2xl overflow-hidden rounded-2xl shadow-2xl`}
            style={{ background: "transparent" }}
          >
            <div
              className={`${s.card} flex max-h-[90dvh] w-full flex-col overflow-hidden`}
              style={{
                ["--acc" as string]:
                  checklistPct === 100 ? "var(--iso-ok-left)" : "var(--iso-brand-left)",
              }}
            >
              {/* Header */}
              <div
                className={`flex shrink-0 items-start justify-between gap-4 border-b ${s.line} px-5 py-4 sm:px-6`}
                style={{ background: "var(--iso-stage)" }}
              >
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className={s.pillBrand}>Projeto de Portfólio</span>
                    <span className={s.pill} style={{ color: difficultyColor }}>
                      {project.difficulty}
                    </span>
                    <span
                      className={`${s.mono} ${s.muted} inline-flex items-center gap-1 text-[11px] font-semibold`}
                    >
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      ~{project.estimatedHours}h estimadas
                    </span>
                    {existingSubmission && (
                      <span
                        className={s.pill}
                        style={{
                          color: "var(--iso-ok-left)",
                          borderColor:
                            "color-mix(in oklab, var(--iso-ok-left) 40%, var(--iso-line))",
                          background:
                            "color-mix(in oklab, var(--iso-ok-left) 10%, var(--iso-paper))",
                        }}
                      >
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Entregue
                      </span>
                    )}
                  </div>
                  <h2
                    id={titleId}
                    className="text-base font-extrabold tracking-tight sm:text-lg"
                  >
                    {project.title}
                  </h2>
                  <p className={`text-xs ${s.muted}`}>{project.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar modal do projeto"
                  className={`${s.iconBtn} shrink-0 cursor-pointer`}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="thin-scrollbar flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
                {/* Briefing do Cliente Real */}
                <section className={`${s.note} space-y-1.5 px-4 py-3.5`}>
                  <div
                    className={`${s.mono} flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.12em]`}
                    style={{ color: "var(--iso-brand-left)" }}
                  >
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Briefing do Cliente Real</span>
                  </div>
                  <p className="text-xs leading-relaxed sm:text-sm">{project.scenario}</p>
                </section>

                {/* Checklist Interativo de Requisitos */}
                <section className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`${s.mono} flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.1em]`}
                    >
                      <ListChecks
                        className="h-4 w-4"
                        style={{ color: "var(--iso-brand-left)" }}
                        aria-hidden="true"
                      />
                      <span>Requisitos Funcionais</span>
                    </div>
                    <span className={`${s.mono} ${s.muted} text-[11px] font-bold tabular-nums`}>
                      {checkedCount}/{totalReqs} concluídos ({checklistPct}%)
                    </span>
                  </div>

                  <div className={s.meter} aria-hidden="true">
                    {Array.from({ length: 12 }).map((_, k) => (
                      <span key={k} data-on={k < checklistLit ? "" : undefined} />
                    ))}
                  </div>

                  <ul className="space-y-2">
                    {project.requirements.map((req, idx) => {
                      const checked = checkedRequirements.includes(idx);
                      return (
                        <li key={idx}>
                          <button
                            type="button"
                            onClick={() => toggleRequirement(idx)}
                            role="checkbox"
                            aria-checked={checked}
                            className={`${s.opt} ${s.optBlock} ${
                              checked ? s.optOk : ""
                            } !flex items-start gap-3 !p-3 text-xs sm:text-sm cursor-pointer`}
                          >
                            <span
                              className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition"
                              style={
                                checked
                                  ? {
                                      borderColor: "var(--iso-ok-left)",
                                      background: "var(--iso-ok-left)",
                                      color: "#fff",
                                    }
                                  : {
                                      borderColor: "var(--iso-line)",
                                      background: "var(--iso-stage)",
                                    }
                              }
                            >
                              {checked && <Check className="h-3 w-3" aria-hidden="true" />}
                            </span>
                            <span className={checked ? "line-through opacity-75" : ""}>
                              {req}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </section>

                {/* Entregáveis Esperados */}
                <section className={`${s.item} space-y-2`}>
                  <div
                    className={`${s.mono} ${s.muted} flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.12em]`}
                  >
                    <PackageCheck
                      className="h-3.5 w-3.5"
                      style={{ color: "var(--iso-brand-left)" }}
                      aria-hidden="true"
                    />
                    <span>Entregáveis Esperados</span>
                  </div>
                  <ul className="space-y-1.5 text-xs">
                    {project.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ background: "var(--iso-brand-left)" }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Formulário de Entrega */}
                <form
                  id="mission-project-form"
                  onSubmit={handleSubmit}
                  className={`space-y-4 border-t ${s.line} pt-4`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xs font-extrabold tracking-tight sm:text-sm">
                      {existingSubmission
                        ? "Atualizar Entrega do Portfólio"
                        : "Registrar Entrega do Projeto"}
                    </h3>
                    {existingSubmission && (
                      <a
                        href={existingSubmission.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${s.mono} inline-flex items-center gap-1 text-[11px] font-bold hover:underline`}
                        style={{ color: "var(--iso-brand-left)" }}
                      >
                        Abrir repositório enviado
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  {errorMsg && (
                    <div role="alert" className={s.bad}>
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label
                      htmlFor="project-repo-url"
                      className="flex items-center gap-1.5 text-xs font-semibold"
                    >
                      <FolderGit2
                        className="h-3.5 w-3.5"
                        style={{ color: "var(--iso-brand-left)" }}
                        aria-hidden="true"
                      />
                      URL do Repositório GitHub{" "}
                      <span style={{ color: "#d2453d" }}>*</span>
                    </label>
                    <input
                      id="project-repo-url"
                      type="url"
                      required
                      value={repoUrl}
                      onChange={(e) => setRepoUrl(e.target.value)}
                      placeholder="https://github.com/seu-usuario/nome-do-projeto"
                      style={inputStyle}
                      className={`${s.mono} w-full rounded-lg border px-3 py-2 text-xs transition focus:outline-2 focus:outline-brand sm:text-sm`}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="project-demo-url"
                      className="flex items-center gap-1.5 text-xs font-semibold"
                    >
                      <Globe className={`h-3.5 w-3.5 ${s.muted}`} aria-hidden="true" />
                      URL da Demo{" "}
                      <span className={`text-[11px] font-normal ${s.muted}`}>(opcional)</span>
                    </label>
                    <input
                      id="project-demo-url"
                      type="url"
                      value={demoUrl}
                      onChange={(e) => setDemoUrl(e.target.value)}
                      placeholder="https://seu-projeto.vercel.app"
                      style={inputStyle}
                      className={`${s.mono} w-full rounded-lg border px-3 py-2 text-xs transition focus:outline-2 focus:outline-brand sm:text-sm`}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="project-resumo"
                      className="block text-xs font-semibold"
                    >
                      Resumo técnico{" "}
                      <span className={`text-[11px] font-normal ${s.muted}`}>(opcional)</span>
                    </label>
                    <textarea
                      id="project-resumo"
                      rows={3}
                      value={resumo}
                      onChange={(e) => setResumo(e.target.value)}
                      placeholder="Conte brevemente quais decisões técnicas você tomou, o que aprendeu ou desafios superados..."
                      style={inputStyle}
                      className="w-full resize-y rounded-lg border px-3 py-2 text-xs transition focus:outline-2 focus:outline-brand sm:text-sm"
                    />
                  </div>
                </form>
              </div>

              {/* Footer */}
              <div
                className={`flex shrink-0 flex-wrap items-center justify-between gap-3 border-t ${s.line} px-5 py-3.5 sm:px-6`}
                style={{ background: "var(--iso-stage)" }}
              >
                <p className={`text-[11px] ${s.muted}`}>
                  {existingSubmission
                    ? `Última entrega em ${new Date(
                        existingSubmission.submittedAt,
                      ).toLocaleDateString("pt-BR")}`
                    : "Salvo no seu navegador e sincronizado quando autenticado."}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className={`${s.btn} !px-3.5 !py-1.5 !text-xs cursor-pointer`}
                  >
                    Fechar
                  </button>
                  <button
                    type="submit"
                    form="mission-project-form"
                    disabled={submitting}
                    className={`${s.btnBrand} !px-4 !py-1.5 !text-xs cursor-pointer`}
                  >
                    {submitting ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {submitting
                        ? "Salvando..."
                        : existingSubmission
                          ? "Atualizar Entrega"
                          : "Entregar Projeto"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
