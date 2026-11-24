"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Briefcase,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  FolderGit2,
  Globe,
  ListChecks,
  PackageCheck,
  Send,
  X,
} from "lucide-react";
import { Badge, Button, Progress, toast } from "lopes-ui";
import {
  getProjectChecklistDraft,
  getProjectSubmission,
  saveProjectChecklistDraft,
  saveProjectSubmission,
  type MissionProject,
  type ProjectSubmission,
} from "@/lib/mission-projects";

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
        saved.checkedRequirements.length > 0 ? saved.checkedRequirements : draftChecklist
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

  const difficultyVariant =
    project.difficulty === "Iniciante"
      ? "success"
      : project.difficulty === "Intermediário"
        ? "warning"
        : "primary";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-3 sm:p-5"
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
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border bg-surface-muted/50 px-5 py-4 sm:px-6">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="primary" className="px-2 py-0.5 text-[11px]">
                    Projeto de Portfólio
                  </Badge>
                  <Badge variant={difficultyVariant} className="px-2 py-0.5 text-[11px]">
                    {project.difficulty}
                  </Badge>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    ~{project.estimatedHours}h estimadas
                  </span>
                  {existingSubmission && (
                    <Badge variant="success" className="px-2 py-0.5 text-[11px]">
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Entregue
                      </span>
                    </Badge>
                  )}
                </div>
                <h2
                  id={titleId}
                  className="text-base sm:text-lg font-bold tracking-tight text-foreground"
                >
                  {project.title}
                </h2>
                <p className="text-xs text-muted-foreground">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar modal do projeto"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:bg-surface-hover hover:text-foreground transition cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 space-y-5">
              {/* Client Briefing */}
              <section className="rounded-xl border border-brand-border/60 bg-brand-soft/30 p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand">
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Briefing do Cliente Real</span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-foreground/90">
                  {project.scenario}
                </p>
              </section>

              {/* Interactive Requirements Checklist */}
              <section className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-foreground">
                    <ListChecks className="h-4 w-4 text-brand" aria-hidden="true" />
                    <span>Requisitos Funcionais</span>
                  </div>
                  <span className="text-[11px] font-semibold tabular-nums text-muted-foreground">
                    {checkedCount}/{totalReqs} concluídos ({checklistPct}%)
                  </span>
                </div>

                <Progress
                  value={checklistPct}
                  size="sm"
                  tone={checklistPct === 100 ? "success" : "primary"}
                />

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
                          className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left text-xs sm:text-sm transition cursor-pointer ${
                            checked
                              ? "border-success-border/70 bg-success-soft/25 text-foreground"
                              : "border-border bg-surface-muted/40 text-foreground/90 hover:border-brand-border/70 hover:bg-surface-hover/50"
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${
                              checked
                                ? "border-success bg-success text-white"
                                : "border-border bg-surface"
                            }`}
                          >
                            {checked && <Check className="h-3 w-3" aria-hidden="true" />}
                          </span>
                          <span className={checked ? "line-through opacity-75" : ""}>{req}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>

              {/* Deliverables */}
              <section className="rounded-xl border border-border bg-surface-muted/40 p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <PackageCheck className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  <span>Entregáveis Esperados</span>
                </div>
                <ul className="space-y-1.5 text-xs text-foreground/90">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Submission Form */}
              <form
                id="mission-project-form"
                onSubmit={handleSubmit}
                className="space-y-4 border-t border-border pt-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs sm:text-sm font-bold text-foreground">
                    {existingSubmission ? "Atualizar Entrega do Portfólio" : "Registrar Entrega do Projeto"}
                  </h3>
                  {existingSubmission && (
                    <a
                      href={existingSubmission.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand hover:underline"
                    >
                      Abrir repositório enviado
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-400"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="space-y-1.5">
                  <label
                    htmlFor="project-repo-url"
                    className="flex items-center gap-1.5 text-xs font-semibold text-foreground"
                  >
                    <FolderGit2 className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                    URL do Repositório GitHub <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="project-repo-url"
                    type="url"
                    required
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                    placeholder="https://github.com/seu-usuario/nome-do-projeto"
                    className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand/40"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="project-demo-url"
                    className="flex items-center gap-1.5 text-xs font-semibold text-foreground"
                  >
                    <Globe className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                    URL da Demo <span className="text-[11px] font-normal text-muted-foreground">(opcional)</span>
                  </label>
                  <input
                    id="project-demo-url"
                    type="url"
                    value={demoUrl}
                    onChange={(e) => setDemoUrl(e.target.value)}
                    placeholder="https://seu-projeto.vercel.app"
                    className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand/40"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="project-resumo"
                    className="text-xs font-semibold text-foreground block"
                  >
                    Resumo técnico{" "}
                    <span className="text-[11px] font-normal text-muted-foreground">(opcional)</span>
                  </label>
                  <textarea
                    id="project-resumo"
                    rows={3}
                    value={resumo}
                    onChange={(e) => setResumo(e.target.value)}
                    placeholder="Conte brevemente quais decisões técnicas você tomou, o que aprendeu ou desafios superados..."
                    className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand/40 resize-y"
                  />
                </div>
              </form>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface-muted/40 px-5 py-3.5 sm:px-6">
              <p className="text-[11px] text-muted-foreground">
                {existingSubmission
                  ? `Última entrega em ${new Date(existingSubmission.submittedAt).toLocaleDateString("pt-BR")}`
                  : "Salvo no seu navegador e sincronizado quando autenticado."}
              </p>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" type="button" onClick={onClose}>
                  Fechar
                </Button>
                <Button
                  variant="brand"
                  size="sm"
                  type="submit"
                  form="mission-project-form"
                  disabled={submitting}
                  leftIcon={<Send className="h-3.5 w-3.5" />}
                >
                  {submitting
                    ? "Salvando..."
                    : existingSubmission
                      ? "Atualizar Entrega"
                      : "Entregar Projeto"}
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
