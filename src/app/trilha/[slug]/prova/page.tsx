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
import { toast } from "lopes-ui";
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
import { getTrackBrandTheme } from "@/components/tech/TrackBrandIcon";
import {
  BenchFigure,
  BZ,
  combinePresets,
  createCertificatePreset,
  createCoinStackPreset,
  LIVE_FIT,
  makeScene,
  type CalloutDef,
  type Group,
  type Scene,
} from "@/components/iso";
import s from "@/components/iso/IsoHome.module.css";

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
              className={`${s.mono} rounded border ${s.line} px-1.5 py-0.5 text-[0.9em]`}
              style={{ background: "var(--iso-stage)" }}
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

const examCoins = createCoinStackPreset({
  id: "exxp",
  x: 48,
  y: 64,
  z: BZ,
  tone: "brand",
  label: "XP",
  ariaLabel: "Pilha de proficiência e XP",
  count: 5,
});

const examCert = createCertificatePreset({
  id: "excert",
  x: 150,
  y: 64,
  z: BZ,
  tone: "brand",
  ariaLabel: "Certificado de Autoridade",
});

const EXAM_BENCH_PARTS = combinePresets(examCoins, examCert);

function createExamCertScene(
  hours: number,
  notaPct: number | null,
  passed: boolean,
): Scene {
  const unsealedPose: Group = {
    ...examCoins.pose({ count: 3, delay: 40 }),
    ...examCert.pose({ sealed: false, delay: 80 }),
  };

  const sealedPose: Group = {
    ...examCoins.pose({ count: 5, delay: 40 }),
    ...examCert.pose({ sealed: true, delay: 80 }),
  };

  const callouts: CalloutDef[] = [
    {
      id: "ec-wait-xp",
      part: "exxp-coin2",
      text: `${hours}h · Mínimo ${EXAM_MIN_PASS_PCT}%`,
      tone: "brand",
      steps: [0],
      stem: 22,
    },
    {
      id: "ec-wait-plate",
      part: "excert-plate",
      text:
        notaPct !== null && !passed
          ? `Nota ${notaPct}% · Tente de novo`
          : "Aguardando selo de aprovação",
      tone: notaPct !== null && !passed ? "warn" : "ink",
      steps: [0],
      stem: 18,
    },
    {
      id: "ec-pass-xp",
      part: "exxp-coin4",
      text: `Nota ${notaPct ?? 100}% · Aprovado`,
      tone: "brand",
      steps: [1],
      stem: 22,
    },
    {
      id: "ec-pass-seal",
      part: "excert-seal",
      text: "Selo cravado ✓",
      tone: "ok",
      steps: [1],
      stem: 24,
    },
  ];

  return makeScene({
    parts: EXAM_BENCH_PARTS,
    poses: [unsealedPose, sealedPose],
    wires: [
      {
        id: "w-exam-approved",
        points: [
          [94, 87, BZ + 0.6],
          [124, 87, BZ + 0.6],
          [150, 82, BZ + 0.6],
        ],
        steps: [1],
        tone: "ok",
      },
    ],
    callouts,
    fit: LIVE_FIT,
    headroom: 60,
  });
}

export default function TrackProficiencyExamPage() {
  const params = useParams<{ slug: string }>();
  const slugParam = typeof params?.slug === "string" ? params.slug : "";

  const track = useMemo(
    () => TRACKS.find((t) => t.slug === slugParam) ?? null,
    [slugParam],
  );

  const { perfil, isAuthenticated, getTrackCompletedCount, addNotification } = usePlatform();

  const [phase, setPhase] = useState<ExamPhase>("intro");
  const [studentName, setStudentName] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(EXAM_DURATION_SECONDS);
  const [submitting, setSubmitting] = useState(false);
  const [issuedCert, setIssuedCert] = useState<CertificateRecord | null>(null);
  const [persistedRemote, setPersistedRemote] = useState(false);
  const [existingLocalCert, setExistingLocalCert] = useState<CertificateRecord | null>(null);
  const [resultBenchStep, setResultBenchStep] = useState(0);

  const hasAutoSubmittedRef = useRef(false);
  const hasHydratedNameRef = useRef(false);

  const questions = useMemo<ChallengeItem[]>(
    () => (track ? buildProficiencyExam(track.slug, 10) : []),
    [track],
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
  const completionPct = Math.min(100, Math.round((completedCount / totalExercises) * 100));

  const answeredCount = useMemo(
    () => questions.reduce((acc, q) => (answers[q.id] !== undefined ? acc + 1 : acc), 0),
    [answers, questions],
  );

  const grading = useMemo(() => {
    const total = questions.length;
    const acertos = questions.reduce(
      (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
      0,
    );
    const notaPct = total > 0 ? Math.round((acertos / total) * 100) : 0;
    const passed = notaPct >= EXAM_MIN_PASS_PCT;
    return { total, acertos, notaPct, passed };
  }, [answers, questions]);

  // Ao entrar na tela de resultado aprovado, transiciona step 0 -> 1 para o selo descer com mola BOUNCY
  useEffect(() => {
    if (phase !== "result") {
      setResultBenchStep(0);
      return;
    }
    if (!grading.passed) {
      setResultBenchStep(0);
      return;
    }
    setResultBenchStep(0);
    const timer = window.setTimeout(() => setResultBenchStep(1), 90);
    return () => window.clearTimeout(timer);
  }, [phase, grading.passed]);

  const finishExam = useCallback(async () => {
    if (!track || submitting) return;
    setPhase("result");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    const total = questions.length;
    const acertos = questions.reduce(
      (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
      0,
    );
    const notaPct = total > 0 ? Math.round((acertos / total) * 100) : 0;

    if (notaPct < EXAM_MIN_PASS_PCT) {
      setIssuedCert(null);
      setPersistedRemote(false);
      return;
    }

    const finalName =
      studentName.trim() || perfil?.nome_completo?.trim() || "Estudante Formação Dev";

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
          respostas: answers,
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
    setResultBenchStep(0);
    hasAutoSubmittedRef.current = false;
    setPhase("exam");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const hours = track ? TRACK_HOURS[track.slug] : 12;
  const certScene = useMemo(
    () =>
      createExamCertScene(
        hours,
        phase === "result" ? grading.notaPct : null,
        grading.passed,
      ),
    [hours, phase, grading.notaPct, grading.passed],
  );

  if (!track) {
    return (
      <div className={s.root}>
        <main className="mx-auto flex w-full max-w-xl flex-1 items-center px-4 py-16">
          <div className={`${s.card} w-full space-y-4 p-8 text-center`}>
            <AlertTriangle className={`mx-auto h-10 w-10 ${s.muted}`} aria-hidden="true" />
            <h1 className="text-xl font-extrabold">Trilha não encontrada</h1>
            <p className={`${s.muted} text-sm`}>
              Não localizamos a prova de proficiência para a trilha informada.
            </p>
            <div className="pt-2">
              <Link href="/" className={s.btnBrand}>
                Voltar para o início
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const isTimeCritical = secondsLeft <= 60;
  const isTimeWarning = secondsLeft > 60 && secondsLeft <= 180;
  const examProgressPct =
    questions.length > 0 ? Math.round(((currentIndex + 1) / questions.length) * 100) : 0;
  const brand = getTrackBrandTheme(track.slug);
  const trackLit = Math.round((completionPct / 100) * 12);

  return (
    <div className={s.root}>
      <main className="mx-auto flex w-full max-w-[1040px] flex-1 flex-col gap-6 px-4 py-6 pb-20 sm:px-6 sm:py-8 md:pb-12">
        {/* Navegação superior */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href={`/trilha/${track.slug}`} className={`${s.btn} !px-3 !py-1.5 !text-xs`}>
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Voltar para {track.title}</span>
          </Link>

          <span className={s.pillBrand}>{hours}h certificadas</span>
        </div>

        {/* FASE 1: INTRODUÇÃO + BANCADA ISOMÉTRICA AGUARDANDO SELO */}
        {phase === "intro" && (
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)] lg:items-start">
            <section className={`${s.card} space-y-6 p-5 sm:p-7`}>
              <div className="space-y-2.5">
                <span className={s.pillBrand}>
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  Prova de Proficiência
                </span>
                <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
                  Certificado — {track.title}
                </h1>
                <p className={`${s.muted} text-xs leading-relaxed sm:text-sm`}>
                  {track.description} Valide seus conhecimentos nesta avaliação objetiva para
                  emitir seu Certificado de Autoridade verificável.
                </p>
              </div>

              {/* 3 regras objetivas */}
              <dl className="grid grid-cols-3 gap-2.5">
                <div className={`${s.stage} p-3 sm:p-3.5`}>
                  <dt className={`${s.mono} ${s.muted} flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em]`}>
                    <FileCheck2
                      className="h-3.5 w-3.5 shrink-0"
                      style={{ color: "var(--iso-brand-left)" }}
                      aria-hidden="true"
                    />
                    Questões
                  </dt>
                  <dd className={`${s.mono} mt-1 text-lg font-extrabold tabular-nums`}>
                    {questions.length}
                  </dd>
                </div>

                <div className={`${s.stage} p-3 sm:p-3.5`}>
                  <dt className={`${s.mono} ${s.muted} flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em]`}>
                    <Clock
                      className="h-3.5 w-3.5 shrink-0"
                      style={{ color: "var(--iso-brand-left)" }}
                      aria-hidden="true"
                    />
                    Tempo
                  </dt>
                  <dd className={`${s.mono} mt-1 text-lg font-extrabold tabular-nums`}>
                    15 min
                  </dd>
                </div>

                <div className={`${s.stage} p-3 sm:p-3.5`}>
                  <dt className={`${s.mono} ${s.muted} flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em]`}>
                    <ShieldCheck
                      className="h-3.5 w-3.5 shrink-0"
                      style={{ color: "var(--iso-brand-left)" }}
                      aria-hidden="true"
                    />
                    Mínimo
                  </dt>
                  <dd className={`${s.mono} mt-1 text-lg font-extrabold tabular-nums`}>
                    {EXAM_MIN_PASS_PCT}%
                  </dd>
                </div>
              </dl>

              {/* Progresso na trilha com .meter */}
              <div
                className={`${s.stage} space-y-2.5 p-4`}
                style={{ ["--acc" as string]: brand.accent }}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold">Seu progresso na trilha</span>
                  <span className={`${s.mono} ${s.muted} font-bold tabular-nums`}>
                    {completedCount}/{totalExercises} ({completionPct}%)
                  </span>
                </div>
                <div className={s.meter} aria-hidden="true">
                  {Array.from({ length: 12 }).map((_, k) => (
                    <span key={k} data-on={k < trackLit ? "" : undefined} />
                  ))}
                </div>
                <p className={`${s.muted} text-[11px] leading-relaxed`}>
                  {completionPct >= 80
                    ? "Ótimo preparo! Você atingiu o nível recomendado de 80%+ dos exercícios."
                    : "Recomendamos concluir 80%+ dos exercícios da trilha, mas a prova já está disponível caso queira testar agora."}
                </p>
              </div>

              {/* Certificado já emitido */}
              {existingLocalCert && (
                <div className={`${s.note} flex flex-wrap items-center justify-between gap-2 px-4 py-3`}>
                  <div className="flex items-center gap-2 text-xs sm:text-sm">
                    <Trophy
                      className="h-4 w-4 shrink-0"
                      style={{ color: "var(--iso-brand-left)" }}
                      aria-hidden="true"
                    />
                    <span>
                      Certificado já emitido:{" "}
                      <strong className={`${s.mono} text-xs`}>{existingLocalCert.codigo}</strong>{" "}
                      ({existingLocalCert.nota_pct}%)
                    </span>
                  </div>
                  <Link
                    href={`/certificado/${existingLocalCert.codigo}`}
                    className="inline-flex items-center gap-1 text-xs font-bold hover:underline"
                    style={{ color: "var(--iso-brand-left)" }}
                  >
                    <span>Abrir</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              )}

              {/* Nome do aluno */}
              <div className="space-y-1.5">
                <label htmlFor="certificate-student-name" className="block text-xs font-bold sm:text-sm">
                  Nome completo para o certificado
                </label>
                <input
                  id="certificate-student-name"
                  type="text"
                  maxLength={120}
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Ex.: Maria Oliveira da Silva"
                  style={{ background: "var(--iso-stage)" }}
                  className={`w-full rounded-xl border ${s.line} px-3.5 py-2.5 text-sm focus:outline-none`}
                />
                <p className={`${s.muted} text-[11px]`}>
                  {isAuthenticated
                    ? "Ao ser aprovado, o certificado fica salvo na sua conta e verificável por link."
                    : "No modo visitante, o certificado fica salvo neste navegador."}
                </p>
              </div>

              <div className={`flex flex-col-reverse gap-2.5 border-t ${s.line} pt-4 sm:flex-row sm:items-center sm:justify-end`}>
                <Link href={`/trilha/${track.slug}`} className={`${s.btn} w-full sm:w-auto`}>
                  Revisar exercícios
                </Link>
                <button
                  type="button"
                  onClick={startExam}
                  className={`${s.btnBrand} w-full cursor-pointer sm:w-auto`}
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  Iniciar Prova
                </button>
              </div>
            </section>

            {/* Bancada Isométrica de Certificação (aguardando selo) */}
            <aside className={`${s.stage} flex flex-col overflow-hidden`}>
              <div className={`flex items-center justify-between gap-2 border-b ${s.line} px-4 py-3`}>
                <span className={s.pill}>Bancada de Certificação</span>
                <span className={`${s.mono} ${s.muted} text-[11px]`}>Aguardando aprovação</span>
              </div>
              <div className="relative flex items-center justify-center px-2 py-6">
                <BenchFigure
                  scene={certScene}
                  step={0}
                  tilt
                  className="max-w-[440px]"
                  label="Certificado isométrico aguardando selo de aprovação"
                />
              </div>
              <div className={`border-t ${s.line} px-4 py-3 text-xs ${s.muted}`}>
                Alcance <strong style={{ color: "var(--iso-text)" }}>{EXAM_MIN_PASS_PCT}%+</strong>{" "}
                na avaliação para cravar o selo oficial e gerar seu código público.
              </div>
            </aside>
          </div>
        )}

        {/* FASE 2: PROVA INTERATIVA */}
        {phase === "exam" && currentQuestion && (
          <section className="mx-auto w-full max-w-3xl space-y-4">
            {/* Cabeçalho compacto da prova */}
            <div className={`${s.card} space-y-3 p-4`}>
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className={`${s.mono} ${s.muted} text-xs font-bold uppercase tracking-[0.1em] tabular-nums`}>
                    Questão {currentIndex + 1} de {questions.length}
                  </p>
                  <p className={`${s.muted} text-xs tabular-nums`}>
                    {answeredCount} respondida{answeredCount === 1 ? "" : "s"}
                  </p>
                </div>

                <div
                  className={`${s.pill} !text-xs sm:!text-sm tabular-nums`}
                  style={
                    isTimeCritical
                      ? { color: "#e5534b", borderColor: "#e5534b" }
                      : isTimeWarning
                        ? { color: "var(--iso-warn-left)", borderColor: "var(--iso-warn-left)" }
                        : undefined
                  }
                  aria-live="polite"
                >
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatTimer(secondsLeft)}
                </div>
              </div>

              <div className={s.bar}>
                <div
                  className={`${s.barFill} transition-all duration-200`}
                  style={{ width: `${examProgressPct}%` }}
                />
              </div>

              {/* Stepper horizontal rolável */}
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
                      className={`${s.mono} flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md border text-xs font-bold tabular-nums transition ${s.line}`}
                      style={
                        isCurrent
                          ? {
                              background: "var(--brand)",
                              borderColor: "var(--brand)",
                              color: "var(--brand-foreground, #fff)",
                            }
                          : isAnswered
                            ? {
                                background: "color-mix(in oklab, var(--brand) 14%, var(--iso-paper))",
                                borderColor: "color-mix(in oklab, var(--brand) 45%, var(--iso-line))",
                                color: "var(--iso-brand-left)",
                              }
                            : { background: "var(--iso-stage)", color: "var(--iso-text-muted)" }
                      }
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
                className={`${s.card} space-y-5 p-5 sm:p-7`}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className={s.pillBrand}>{CATEGORY_LABELS[currentQuestion.category]}</span>
                    <span className={s.pill}>{DIFFICULTY_LABELS[currentQuestion.difficulty]}</span>
                  </div>

                  <h2 className="text-base font-extrabold leading-snug sm:text-lg">
                    {currentIndex + 1}. {currentQuestion.title}
                  </h2>
                  <p className={`${s.muted} text-xs leading-relaxed sm:text-sm`}>
                    <InlineCodeText text={currentQuestion.prompt} />
                  </p>
                </div>

                {currentQuestion.code && (
                  <div className="space-y-1.5">
                    <span className={`${s.mono} ${s.muted} inline-flex items-center gap-1.5 text-[11px]`}>
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Código
                    </span>
                    <pre
                      className={`${s.code} ${s.mono} thin-scrollbar`}
                      style={{ maxHeight: 260 }}
                    >
                      <code>{currentQuestion.code}</code>
                    </pre>
                  </div>
                )}

                {/* Alternativas */}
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
                        className={`${s.opt} ${s.optBlock} ${isSelected ? s.optOn : ""} !flex items-start gap-3 !p-3 cursor-pointer`}
                      >
                        <span
                          className={`${s.mono} mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-bold ${s.line}`}
                          style={
                            isSelected
                              ? {
                                  background: "var(--brand)",
                                  borderColor: "var(--brand)",
                                  color: "var(--brand-foreground, #fff)",
                                }
                              : { background: "var(--iso-stage)", color: "var(--iso-text-muted)" }
                          }
                        >
                          {OPTION_LETTERS[optIdx] ?? optIdx + 1}
                        </span>
                        <span className="text-xs leading-relaxed sm:text-sm">
                          <InlineCodeText text={option} />
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Navegação inferior */}
                <div className={`flex items-center justify-between gap-2 border-t ${s.line} pt-4`}>
                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                    className={`${s.btn} cursor-pointer !text-xs sm:!text-sm`}
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Anterior
                  </button>

                  <div className="flex items-center gap-2">
                    {currentIndex < questions.length - 1 &&
                      answeredCount === questions.length && (
                        <button
                          type="button"
                          disabled={submitting}
                          onClick={() => void finishExam()}
                          className={`${s.btn} cursor-pointer !text-xs sm:!text-sm`}
                        >
                          Finalizar
                        </button>
                      )}

                    {currentIndex < questions.length - 1 ? (
                      <button
                        type="button"
                        onClick={() =>
                          setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))
                        }
                        className={`${s.btnBrand} cursor-pointer !text-xs sm:!text-sm`}
                      >
                        Próxima
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={submitting}
                        onClick={() => void finishExam()}
                        className={`${s.btnBrand} cursor-pointer !text-xs sm:!text-sm`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {submitting ? "Corrigindo..." : "Finalizar Prova"}
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </section>
        )}

        {/* FASE 3: RESULTADO COM BANCADA ISOMÉTRICA (SELO BOUNCY) E GABARITO */}
        {phase === "result" && (
          <div className="space-y-6">
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)]">
              <div className={`${s.card} flex flex-col justify-between gap-5 p-5 sm:p-7`}>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-2">
                    <span
                      className={grading.passed ? s.pillBrand : s.pill}
                      style={{
                        color: grading.passed ? "var(--iso-ok-left)" : "var(--iso-warn-left)",
                      }}
                    >
                      {grading.passed
                        ? "Aprovado na Proficiência"
                        : `Nota mínima: ${EXAM_MIN_PASS_PCT}%`}
                    </span>
                    <h1 className="text-xl font-black tracking-tight sm:text-2xl">
                      {grading.passed
                        ? `Parabéns! Certificado de ${track.title} conquistado`
                        : `Você acertou ${grading.acertos} de ${grading.total} questões`}
                    </h1>
                    <p className={`${s.muted} text-xs leading-relaxed sm:text-sm`}>
                      {grading.passed
                        ? "Seu Certificado de Autoridade já está pronto para visualizar, salvar em PDF e adicionar ao LinkedIn."
                        : "Revise o gabarito comentado abaixo e tente novamente quando quiser."}
                    </p>
                  </div>

                  <div className={`${s.stage} shrink-0 px-5 py-3.5 text-center`}>
                    <span
                      className={`${s.mono} ${s.muted} block text-[10px] font-bold uppercase tracking-[0.12em]`}
                    >
                      Nota Final
                    </span>
                    <span
                      className={`${s.mono} mt-0.5 block text-3xl font-black tabular-nums sm:text-4xl`}
                      style={{
                        color: grading.passed ? "var(--iso-ok-left)" : "var(--iso-text)",
                      }}
                    >
                      {grading.notaPct}%
                    </span>
                    <span className={`${s.mono} ${s.muted} text-[11px] tabular-nums`}>
                      {grading.acertos}/{grading.total} acertos
                    </span>
                  </div>
                </div>

                {grading.passed && issuedCert && (
                  <div className={`${s.note} flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center`}>
                    <div className="space-y-0.5">
                      <p className="flex items-center gap-1.5 text-sm font-extrabold">
                        <Award
                          className="h-4 w-4 shrink-0"
                          style={{ color: "var(--iso-brand-left)" }}
                          aria-hidden="true"
                        />
                        <span>Emitido para {issuedCert.nome_aluno}</span>
                      </p>
                      <p className={`${s.muted} text-xs`}>
                        Código:{" "}
                        <span className={`${s.mono} font-bold`} style={{ color: "var(--iso-text)" }}>
                          {issuedCert.codigo}
                        </span>{" "}
                        · {persistedRemote ? "Salvo na nuvem" : "Salvo neste navegador"}
                      </p>
                    </div>

                    <Link href={`/certificado/${issuedCert.codigo}`} className={s.btnBrand}>
                      <Award className="h-4 w-4" aria-hidden="true" />
                      Ver Certificado
                    </Link>
                  </div>
                )}

                {grading.passed && submitting && !issuedCert && (
                  <div className={`${s.stage} p-3.5 text-xs ${s.muted}`}>
                    Emitindo seu Certificado de Autoridade...
                  </div>
                )}

                <div className={`flex flex-wrap items-center gap-2.5 border-t ${s.line} pt-4`}>
                  <button
                    type="button"
                    onClick={startExam}
                    className={`${s.btn} cursor-pointer !text-xs sm:!text-sm`}
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Refazer prova
                  </button>
                  <Link href={`/trilha/${track.slug}`} className={`${s.btn} !text-xs sm:!text-sm`}>
                    Voltar para a trilha
                  </Link>
                </div>
              </div>

              {/* Bancada Isométrica: selo verde desce com mola BOUNCY na aprovação */}
              <div className={`${s.stage} flex flex-col overflow-hidden`}>
                <div className={`flex items-center justify-between gap-2 border-b ${s.line} px-4 py-3`}>
                  <span className={s.pill}>Bancada de Certificação</span>
                  <span
                    className={`${s.mono} text-[11px] font-bold`}
                    style={{
                      color: grading.passed ? "var(--iso-ok-left)" : "var(--iso-warn-left)",
                    }}
                  >
                    {grading.passed ? "Selo oficial cravado" : "Selo pendente"}
                  </span>
                </div>
                <div className="relative flex flex-1 items-center justify-center px-2 py-5">
                  <BenchFigure
                    scene={certScene}
                    step={resultBenchStep}
                    tilt
                    className="max-w-[440px]"
                    label={
                      grading.passed
                        ? "Certificado aprovado com selo oficial cravado"
                        : "Certificado aguardando nota mínima de aprovação"
                    }
                  />
                </div>
              </div>
            </div>

            {/* Gabarito comentado */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className={s.pill}>Revisão</span>
                <h2 className="text-lg font-extrabold tracking-tight">Gabarito comentado</h2>
              </div>

              {questions.map((q, idx) => {
                const userChoice = answers[q.id];
                const isCorrect = userChoice === q.correctIndex;
                return (
                  <article key={q.id} className={`${s.card} space-y-3 p-4 sm:p-5`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className={`${s.mono} ${s.muted} text-[11px] font-bold`}>
                          Questão {idx + 1} · {CATEGORY_LABELS[q.category]}
                        </p>
                        <h3 className="text-sm font-extrabold">{q.title}</h3>
                      </div>
                      {isCorrect ? (
                        <span
                          className={s.pill}
                          style={{ color: "var(--iso-ok-left)" }}
                        >
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          Correta
                        </span>
                      ) : (
                        <span className={s.pill} style={{ color: "#e5534b" }}>
                          <XCircle className="h-3 w-3" aria-hidden="true" />
                          {userChoice === undefined ? "Sem resposta" : "Incorreta"}
                        </span>
                      )}
                    </div>

                    <p className={`${s.muted} text-xs leading-relaxed`}>
                      <InlineCodeText text={q.prompt} />
                    </p>

                    {q.code && (
                      <pre className={`${s.code} ${s.mono} thin-scrollbar`}>
                        <code>{q.code}</code>
                      </pre>
                    )}

                    <div className="space-y-1.5">
                      {userChoice !== undefined && !isCorrect && (
                        <div className={s.bad}>
                          <span>
                            <strong>Sua resposta:</strong> {OPTION_LETTERS[userChoice]}.{" "}
                            <InlineCodeText text={q.options[userChoice]} />
                          </span>
                        </div>
                      )}
                      <div className={s.good}>
                        <span>
                          <strong>Correta:</strong> {OPTION_LETTERS[q.correctIndex]}.{" "}
                          <InlineCodeText text={q.options[q.correctIndex]} />
                        </span>
                      </div>
                    </div>

                    <p className={`${s.stage} px-3.5 py-2.5 text-xs leading-relaxed ${s.muted}`}>
                      <strong style={{ color: "var(--iso-text)" }}>Explicação: </strong>
                      <InlineCodeText text={q.explanation} />
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
