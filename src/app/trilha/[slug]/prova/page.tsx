"use client";

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Code2,
  ExternalLink,
  FileCheck2,
  Play,
  RotateCcw,
  ShieldCheck,
  Trophy,
  XCircle,
} from "lucide-react";
import { Badge, Button, Progress, toast } from "lopes-ui";
import { TRACKS, type TrackSlug } from "@/lib/track-meta";
import type { ChallengeItem } from "@/lib/challenges-bank";
import {
  EXAM_DURATION_SECONDS,
  EXAM_MIN_PASS_PCT,
  TRACK_HOURS,
  buildProficiencyExam,
  generateCertificateCode,
  getLocalCertificates,
  saveLocalCertificate,
  type CertificateRecord,
} from "@/lib/certificates";
import { TRACK_TOTALS } from "@/lib/gamification";
import { usePlatform } from "@/context/PlatformContext";

type ExamPhase = "intro" | "exam" | "result";

const CATEGORY_LABELS: Record<ChallengeItem["category"], string> = {
  fixacao: "Fixação",
  complete: "Complete o Código",
  erro: "Encontre o Erro",
  previsao: "Previsão de Saída",
};

const DIFFICULTY_LABELS: Record<ChallengeItem["difficulty"], string> = {
  facil: "Fácil",
  medio: "Médio",
  dificil: "Difícil",
  especialista: "Especialista",
};

const OPTION_LETTERS = ["A", "B", "C", "D", "E"];

function formatTimer(seconds: number): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/** Renderiza crases inline (`código`) de forma limpa em enunciados, opções e explicações */
function InlineCodeText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
          return (
            <code
              key={i}
              className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[0.9em] text-foreground border border-border/60"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

export default function TrackProficiencyExamPage() {
  const params = useParams<{ slug: string }>();
  const slugParam = typeof params?.slug === "string" ? params.slug : "";

  const track = useMemo(
    () => TRACKS.find((t) => t.slug === slugParam) ?? null,
    [slugParam]
  );

  const { perfil, isAuthenticated, getTrackCompletedCount, addNotification } =
    usePlatform();

  const [phase, setPhase] = useState<ExamPhase>("intro");
  const [studentName, setStudentName] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(EXAM_DURATION_SECONDS);
  const [submitting, setSubmitting] = useState(false);
  const [issuedCert, setIssuedCert] = useState<CertificateRecord | null>(null);
  const [persistedRemote, setPersistedRemote] = useState(false);
  const [existingLocalCert, setExistingLocalCert] =
    useState<CertificateRecord | null>(null);

  const hasAutoSubmittedRef = useRef(false);
  const hasHydratedNameRef = useRef(false);

  const questions = useMemo<ChallengeItem[]>(
    () => (track ? buildProficiencyExam(track.slug, 10) : []),
    [track]
  );

  useEffect(() => {
    if (perfil?.nome_completo && !hasHydratedNameRef.current) {
      hasHydratedNameRef.current = true;
      setStudentName(perfil.nome_completo);
    }
  }, [perfil?.nome_completo]);

  useEffect(() => {
    if (!track) return;
    const found =
      getLocalCertificates().find((c) => c.trilha_slug === track.slug) ?? null;
    setExistingLocalCert(found);
  }, [track]);

  const totalExercises = track ? (TRACK_TOTALS[track.slug] ?? 20) : 1;
  const completedCount = track ? getTrackCompletedCount(track.slug) : 0;
  const completionPct = Math.min(
    100,
    Math.round((completedCount / totalExercises) * 100)
  );

  const answeredCount = useMemo(
    () =>
      questions.reduce(
        (acc, q) => (answers[q.id] !== undefined ? acc + 1 : acc),
        0
      ),
    [answers, questions]
  );

  const grading = useMemo(() => {
    const total = questions.length;
    const acertos = questions.reduce(
      (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
      0
    );
    const notaPct = total > 0 ? Math.round((acertos / total) * 100) : 0;
    const passed = notaPct >= EXAM_MIN_PASS_PCT;
    return { total, acertos, notaPct, passed };
  }, [answers, questions]);

  const finishExam = useCallback(async () => {
    if (!track || submitting) return;
    setPhase("result");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    const total = questions.length;
    const acertos = questions.reduce(
      (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
      0
    );
    const notaPct = total > 0 ? Math.round((acertos / total) * 100) : 0;

    if (notaPct < EXAM_MIN_PASS_PCT) {
      setIssuedCert(null);
      setPersistedRemote(false);
      return;
    }

    const finalName =
      studentName.trim() ||
      perfil?.nome_completo?.trim() ||
      "Estudante Formação Dev";

    const buildFallback = (): CertificateRecord => ({
      codigo: generateCertificateCode(track.slug),
      trilha_slug: track.slug,
      nome_aluno: finalName,
      nota_pct: notaPct,
      acertos,
      total_questoes: total,
      carga_horaria: TRACK_HOURS[track.slug],
      data_emissao: new Date().toISOString(),
    });

    setSubmitting(true);
    try {
      const response = await fetch("/api/certificados", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          trilha_slug: track.slug as TrackSlug,
          nota_pct: notaPct,
          acertos,
          total_questoes: total,
          nome_aluno: finalName,
        }),
      });

      let cert = buildFallback();
      let savedRemotely = false;

      if (response.ok) {
        const data = (await response.json()) as {
          certificado?: CertificateRecord;
          persistedRemote?: boolean;
        };
        if (data.certificado) {
          cert = data.certificado;
          savedRemotely = Boolean(data.persistedRemote);
        }
      }

      saveLocalCertificate(cert);
      setIssuedCert(cert);
      setExistingLocalCert(cert);
      setPersistedRemote(savedRemotely);

      toast.success(`Certificado emitido! Código ${cert.codigo}`);
      addNotification({
        title: `Certificado de Autoridade — ${track.title}`,
        description: `Você obteve ${notaPct}% na Prova de Proficiência (${cert.codigo}).`,
        type: "success",
        href: `/certificado/${cert.codigo}`,
      });
    } catch {
      const fallbackCert = buildFallback();
      saveLocalCertificate(fallbackCert);
      setIssuedCert(fallbackCert);
      setExistingLocalCert(fallbackCert);
      setPersistedRemote(false);
      toast.success(`Certificado salvo localmente (${fallbackCert.codigo})`);
    } finally {
      setSubmitting(false);
    }
  }, [
    addNotification,
    answers,
    perfil?.nome_completo,
    questions,
    studentName,
    submitting,
    track,
  ]);

  useEffect(() => {
    if (phase !== "exam") return;
    hasAutoSubmittedRef.current = false;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === "exam" && secondsLeft === 0 && !hasAutoSubmittedRef.current) {
      hasAutoSubmittedRef.current = true;
      toast.info("Tempo esgotado! Corrigindo suas respostas automaticamente.");
      void finishExam();
    }
  }, [finishExam, phase, secondsLeft]);

  const startExam = () => {
    setAnswers({});
    setCurrentIndex(0);
    setSecondsLeft(EXAM_DURATION_SECONDS);
    setIssuedCert(null);
    setPersistedRemote(false);
    hasAutoSubmittedRef.current = false;
    setPhase("exam");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (!track) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 pb-24">
        <div className="rounded-2xl border border-border bg-card p-8 text-center space-y-4">
          <AlertTriangle className="mx-auto h-10 w-10 text-muted-foreground" />
          <h1 className="text-xl font-bold text-foreground">Trilha não encontrada</h1>
          <p className="text-sm text-muted-foreground">
            Não localizamos a prova de proficiência para a trilha informada.
          </p>
          <div className="pt-2">
            <Link href="/">
              <Button variant="brand" size="md">
                Voltar para o início
              </Button>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const currentQuestion = questions[currentIndex];
  const hours = TRACK_HOURS[track.slug];
  const isTimeCritical = secondsLeft <= 60;
  const isTimeWarning = secondsLeft > 60 && secondsLeft <= 180;
  const examProgressPct =
    questions.length > 0
      ? Math.round(((currentIndex + 1) / questions.length) * 100)
      : 0;

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6 pb-24 sm:px-6 md:pb-12">
      {/* Navegação superior limpa */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <Link
          href={`/trilha/${track.slug}`}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Voltar para {track.title}</span>
        </Link>

        <Badge variant="neutral" className="px-2.5 py-0.5 text-[11px] tabular-nums">
          {hours}h certificadas
        </Badge>
      </div>

      {/* FASE 1: INTRODUÇÃO LIMPA */}
      {phase === "intro" && (
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="rounded-2xl border border-border bg-card p-5 sm:p-8 shadow-[var(--shadow-card)] space-y-6"
        >
          <div className="space-y-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand">
              <Award className="h-4 w-4" aria-hidden="true" />
              Prova de Proficiência
            </p>
            <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Certificado — {track.title}
            </h1>
            <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
              {track.description} Valide seus conhecimentos nesta avaliação
              objetiva para emitir seu Certificado de Autoridade verificável.
            </p>
          </div>

          {/* 3 regras objetivas em grade compacta */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            <div className="rounded-xl border border-border bg-surface-muted/50 p-3 sm:p-4">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                <FileCheck2 className="h-3.5 w-3.5 text-brand shrink-0" aria-hidden="true" />
                <span>Questões</span>
              </div>
              <p className="mt-1 text-base sm:text-lg font-bold text-foreground tabular-nums">
                {questions.length}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-surface-muted/50 p-3 sm:p-4">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                <Clock className="h-3.5 w-3.5 text-brand shrink-0" aria-hidden="true" />
                <span>Tempo</span>
              </div>
              <p className="mt-1 text-base sm:text-lg font-bold text-foreground tabular-nums">
                15 min
              </p>
            </div>

            <div className="rounded-xl border border-border bg-surface-muted/50 p-3 sm:p-4">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-brand shrink-0" aria-hidden="true" />
                <span>Mínimo</span>
              </div>
              <p className="mt-1 text-base sm:text-lg font-bold text-foreground tabular-nums">
                {EXAM_MIN_PASS_PCT}%
              </p>
            </div>
          </div>

          {/* Progresso na trilha (compacto) */}
          <div className="rounded-xl border border-border bg-surface-muted/35 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-foreground">
                Seu progresso na trilha
              </span>
              <span className="font-semibold tabular-nums text-muted-foreground">
                {completedCount}/{totalExercises} ({completionPct}%)
              </span>
            </div>
            <Progress
              value={completionPct}
              size="sm"
              tone={completionPct >= 80 ? "success" : "primary"}
            />
            <p className="text-[11px] text-muted-foreground">
              {completionPct >= 80
                ? "Ótimo preparo! Você atingiu o nível recomendado."
                : "Recomendamos concluir 80%+ dos exercícios, mas a prova já está liberada caso queira testar agora."}
            </p>
          </div>

          {/* Certificado já emitido */}
          {existingLocalCert && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-brand-border bg-brand-soft/40 px-4 py-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-foreground">
                <Trophy className="h-4 w-4 text-brand shrink-0" aria-hidden="true" />
                <span>
                  Certificado já emitido:{" "}
                  <strong className="font-mono text-xs">{existingLocalCert.codigo}</strong>{" "}
                  ({existingLocalCert.nota_pct}%)
                </span>
              </div>
              <Link
                href={`/certificado/${existingLocalCert.codigo}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
              >
                <span>Abrir</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          )}

          {/* Nome do aluno */}
          <div className="space-y-1.5">
            <label
              htmlFor="certificate-student-name"
              className="block text-xs sm:text-sm font-semibold text-foreground"
            >
              Nome completo para o certificado
            </label>
            <input
              id="certificate-student-name"
              type="text"
              maxLength={120}
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Ex.: Maria Oliveira da Silva"
              className="w-full rounded-xl border border-input-border bg-input px-3.5 py-2.5 text-sm text-input-foreground placeholder:text-input-placeholder focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
            />
            <p className="text-[11px] text-muted-foreground">
              {isAuthenticated
                ? "Ao ser aprovado, o certificado fica salvo na sua conta e verificável por link."
                : "No modo visitante, o certificado fica salvo neste navegador."}
            </p>
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5 pt-2 border-t border-border">
            <Link href={`/trilha/${track.slug}`} className="w-full sm:w-auto">
              <Button variant="outline" size="md" className="w-full sm:w-auto">
                Revisar exercícios
              </Button>
            </Link>
            <Button
              variant="brand"
              size="md"
              className="w-full sm:w-auto"
              leftIcon={<Play className="h-4 w-4" />}
              onClick={startExam}
            >
              Iniciar Prova
            </Button>
          </div>
        </motion.section>
      )}

      {/* FASE 2: PROVA INTERATIVA LIMPA E RESPONSIVA */}
      {phase === "exam" && currentQuestion && (
        <section className="space-y-4">
          {/* Cabeçalho compacto da prova */}
          <div className="rounded-xl border border-border bg-card p-3.5 sm:p-4 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground tabular-nums">
                  Questão {currentIndex + 1} de {questions.length}
                </p>
                <p className="text-xs text-muted-foreground tabular-nums">
                  {answeredCount} respondida{answeredCount === 1 ? "" : "s"}
                </p>
              </div>

              <div
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs sm:text-sm font-bold tabular-nums ${
                  isTimeCritical
                    ? "border-red-500/40 bg-red-500/10 text-red-600 dark:text-red-400"
                    : isTimeWarning
                      ? "border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                      : "border-border bg-surface-muted text-foreground"
                }`}
                aria-live="polite"
              >
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {formatTimer(secondsLeft)}
              </div>
            </div>

            {/* Barra de progresso ultrafina */}
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-border/80">
              <div
                className="h-full rounded-full bg-brand transition-all duration-200"
                style={{ width: `${examProgressPct}%` }}
              />
            </div>

            {/* Stepper horizontal rolável sem quebrar layout no mobile */}
            <div
              className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5"
              role="tablist"
              aria-label="Navegação das questões"
            >
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = answers[q.id] !== undefined;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Ir para questão ${idx + 1}`}
                    aria-current={isCurrent ? "step" : undefined}
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-xs font-semibold tabular-nums transition cursor-pointer ${
                      isCurrent
                        ? "border-brand bg-brand text-brand-foreground"
                        : isAnswered
                          ? "border-brand-border bg-brand-soft text-brand"
                          : "border-border bg-surface-muted/70 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cartão da questão */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-[var(--shadow-card)] space-y-5"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant="primary" className="px-2 py-0.5 text-[11px]">
                    {CATEGORY_LABELS[currentQuestion.category]}
                  </Badge>
                  <Badge variant="neutral" className="px-2 py-0.5 text-[11px]">
                    {DIFFICULTY_LABELS[currentQuestion.difficulty]}
                  </Badge>
                </div>

                <h2 className="text-base sm:text-lg font-bold text-foreground leading-snug">
                  {currentIndex + 1}. {currentQuestion.title}
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  <InlineCodeText text={currentQuestion.prompt} />
                </p>
              </div>

              {currentQuestion.code && (
                <div className="overflow-hidden rounded-xl border border-border bg-[#16181d]">
                  <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-1.5 text-[11px] font-medium text-zinc-400">
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Código</span>
                  </div>
                  <pre className="thin-scrollbar overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-zinc-100">
                    <code>{currentQuestion.code}</code>
                  </pre>
                </div>
              )}

              {/* Alternativas limpas */}
              <div className="space-y-2" role="radiogroup">
                {currentQuestion.options.map((option, optIdx) => {
                  const isSelected = answers[currentQuestion.id] === optIdx;
                  return (
                    <button
                      key={`${currentQuestion.id}-opt-${optIdx}`}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [currentQuestion.id]: optIdx,
                        }))
                      }
                      className={`flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition cursor-pointer ${
                        isSelected
                          ? "border-brand bg-brand-soft/60 text-foreground"
                          : "border-border bg-surface hover:border-brand-border hover:bg-surface-hover text-foreground"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-bold ${
                          isSelected
                            ? "border-brand bg-brand text-brand-foreground"
                            : "border-border bg-surface-muted text-muted-foreground"
                        }`}
                      >
                        {OPTION_LETTERS[optIdx] ?? optIdx + 1}
                      </span>
                      <span className="text-xs sm:text-sm leading-relaxed">
                        <InlineCodeText text={option} />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Navegação inferior */}
              <div className="flex items-center justify-between gap-2 border-t border-border pt-4">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentIndex === 0}
                  leftIcon={<ArrowLeft className="h-3.5 w-3.5" />}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                >
                  Anterior
                </Button>

                <div className="flex items-center gap-2">
                  {currentIndex < questions.length - 1 &&
                    answeredCount === questions.length && (
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={submitting}
                        onClick={() => void finishExam()}
                      >
                        Finalizar
                      </Button>
                    )}

                  {currentIndex < questions.length - 1 ? (
                    <Button
                      variant="brand"
                      size="sm"
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                      onClick={() =>
                        setCurrentIndex((i) =>
                          Math.min(questions.length - 1, i + 1)
                        )
                      }
                    >
                      Próxima
                    </Button>
                  ) : (
                    <Button
                      variant="brand"
                      size="sm"
                      disabled={submitting}
                      leftIcon={<CheckCircle2 className="h-3.5 w-3.5" />}
                      onClick={() => void finishExam()}
                    >
                      {submitting ? "Corrigindo..." : "Finalizar Prova"}
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </section>
      )}

      {/* FASE 3: RESULTADO E GABARITO */}
      {phase === "result" && (
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="space-y-6"
        >
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-8 shadow-[var(--shadow-card)] space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1.5">
                <Badge
                  variant={grading.passed ? "success" : "warning"}
                  className="px-2.5 py-0.5 text-xs"
                >
                  {grading.passed
                    ? "Aprovado na Proficiência"
                    : `Nota mínima: ${EXAM_MIN_PASS_PCT}%`}
                </Badge>
                <h1 className="text-xl sm:text-2xl font-extrabold text-foreground">
                  {grading.passed
                    ? `Parabéns! Certificado de ${track.title} conquistado`
                    : `Você acertou ${grading.acertos} de ${grading.total} questões`}
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {grading.passed
                    ? "Seu Certificado de Autoridade já está pronto para visualizar, salvar em PDF e adicionar ao LinkedIn."
                    : "Revise o gabarito comentado abaixo e tente novamente quando quiser."}
                </p>
              </div>

              <div className="flex shrink-0 items-center justify-between sm:flex-col sm:justify-center rounded-xl border border-border bg-surface-muted/60 px-5 py-3.5 text-center">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Nota Final
                </span>
                <div className="flex items-baseline gap-2 sm:flex-col sm:items-center sm:gap-0">
                  <span
                    className={`text-3xl sm:text-4xl font-extrabold tabular-nums ${
                      grading.passed
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-foreground"
                    }`}
                  >
                    {grading.notaPct}%
                  </span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {grading.acertos}/{grading.total} acertos
                  </span>
                </div>
              </div>
            </div>

            {grading.passed && issuedCert && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-brand-border bg-brand-soft/45 p-4">
                <div className="space-y-0.5">
                  <p className="flex items-center gap-1.5 text-sm font-bold text-foreground">
                    <Award className="h-4 w-4 text-brand shrink-0" aria-hidden="true" />
                    <span>Emitido para {issuedCert.nome_aluno}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Código:{" "}
                    <span className="font-mono font-semibold text-foreground">
                      {issuedCert.codigo}
                    </span>{" "}
                    · {persistedRemote ? "Salvo na nuvem" : "Salvo neste navegador"}
                  </p>
                </div>

                <Link href={`/certificado/${issuedCert.codigo}`}>
                  <Button
                    variant="brand"
                    size="sm"
                    leftIcon={<Award className="h-4 w-4" />}
                  >
                    Ver Certificado
                  </Button>
                </Link>
              </div>
            )}

            {grading.passed && submitting && !issuedCert && (
              <div className="rounded-xl border border-border bg-surface-muted p-3.5 text-xs text-muted-foreground">
                Emitindo seu Certificado de Autoridade...
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-1 border-t border-border">
              <Button
                variant="outline"
                size="sm"
                leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                onClick={startExam}
              >
                Refazer prova
              </Button>
              <Link href={`/trilha/${track.slug}`}>
                <Button variant="ghost" size="sm">
                  Voltar para a trilha
                </Button>
              </Link>
            </div>
          </div>

          {/* Gabarito comentado */}
          <div className="space-y-3">
            <h2 className="text-base font-bold text-foreground">
              Gabarito comentado
            </h2>

            {questions.map((q, idx) => {
              const userChoice = answers[q.id];
              const isCorrect = userChoice === q.correctIndex;
              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-border bg-card p-4 sm:p-5 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-muted-foreground">
                        Questão {idx + 1} · {CATEGORY_LABELS[q.category]}
                      </p>
                      <h3 className="text-sm font-bold text-foreground">
                        {q.title}
                      </h3>
                    </div>
                    {isCorrect ? (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Correta
                      </span>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-red-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-red-700 dark:text-red-400">
                        <XCircle className="h-3 w-3" aria-hidden="true" />
                        {userChoice === undefined ? "Sem resposta" : "Incorreta"}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <InlineCodeText text={q.prompt} />
                  </p>

                  {q.code && (
                    <pre className="thin-scrollbar overflow-x-auto rounded-lg border border-border bg-[#16181d] p-3 font-mono text-xs text-zinc-100">
                      <code>{q.code}</code>
                    </pre>
                  )}

                  <div className="space-y-1 text-xs">
                    {userChoice !== undefined && !isCorrect && (
                      <p className="text-red-600 dark:text-red-400">
                        <strong>Sua resposta:</strong>{" "}
                        {OPTION_LETTERS[userChoice]}.{" "}
                        <InlineCodeText text={q.options[userChoice]} />
                      </p>
                    )}
                    <p className="text-emerald-700 dark:text-emerald-400">
                      <strong>Correta:</strong> {OPTION_LETTERS[q.correctIndex]}.{" "}
                      <InlineCodeText text={q.options[q.correctIndex]} />
                    </p>
                  </div>

                  <p className="rounded-lg bg-surface-muted/60 px-3 py-2 text-xs leading-relaxed text-muted-foreground">
                    <strong className="text-foreground">Explicação: </strong>
                    <InlineCodeText text={q.explanation} />
                  </p>
                </article>
              );
            })}
          </div>
        </motion.section>
      )}
    </main>
  );
}
