"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Award, SearchX, ShieldCheck } from "lucide-react";
import {
  findLocalCertificateByCode,
  type CertificateRecord,
} from "@/lib/certificates";
import { CertificateView } from "@/components/CertificateView";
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

const verifyCoins = createCoinStackPreset({
  id: "vxp",
  x: 48,
  y: 64,
  z: BZ,
  tone: "brand",
  label: "XP",
  ariaLabel: "Pilha de proficiência verificada",
  count: 5,
});

const verifyCert = createCertificatePreset({
  id: "vcert",
  x: 150,
  y: 64,
  z: BZ,
  tone: "brand",
  ariaLabel: "Certificado de Autoridade",
});

const VERIFY_BENCH_PARTS = combinePresets(verifyCoins, verifyCert);

function createVerifyScene(cert: CertificateRecord | null): Scene {
  const unsealedPose: Group = {
    ...verifyCoins.pose({ count: 2, delay: 40 }),
    ...verifyCert.pose({ sealed: false, delay: 80 }),
  };

  const sealedPose: Group = {
    ...verifyCoins.pose({ count: 5, delay: 40 }),
    ...verifyCert.pose({ sealed: true, delay: 80 }),
  };

  const callouts: CalloutDef[] = [
    {
      id: "vc-missing",
      part: "vcert-plate",
      text: "Código não localizado",
      tone: "warn",
      steps: [0],
      stem: 20,
    },
    {
      id: "vc-xp",
      part: "vxp-coin4",
      text: cert ? `${cert.nota_pct}% · ${cert.carga_horaria}h` : "Proficiência",
      tone: "brand",
      steps: [1],
      stem: 22,
    },
    {
      id: "vc-seal",
      part: "vcert-seal",
      text: "Autenticidade verificada ✓",
      tone: "ok",
      steps: [1],
      stem: 24,
    },
  ];

  return makeScene({
    parts: VERIFY_BENCH_PARTS,
    poses: [unsealedPose, sealedPose],
    wires: [
      {
        id: "w-verify-ok",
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

export default function CertificateVerificationPage() {
  const params = useParams<{ codigo: string }>();
  const rawCode = typeof params?.codigo === "string" ? params.codigo : "";
  const codigo = decodeURIComponent(rawCode).trim();

  const [certificate, setCertificate] = useState<CertificateRecord | null>(null);
  const [source, setSource] = useState<"remote" | "local">("remote");
  const [loading, setLoading] = useState(true);
  const [benchStep, setBenchStep] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadCertificate() {
      if (!codigo) {
        if (active) setLoading(false);
        return;
      }

      const localFallback = findLocalCertificateByCode(codigo);
      if (localFallback && active) {
        setCertificate(localFallback);
        setSource("local");
      }

      try {
        const res = await fetch(
          `/api/certificados?codigo=${encodeURIComponent(codigo)}`,
          { cache: "no-store" },
        );
        if (res.ok) {
          const data = (await res.json()) as {
            certificado?: CertificateRecord | null;
          };
          if (data.certificado && active) {
            setCertificate(data.certificado);
            setSource("remote");
            setLoading(false);
            return;
          }
        }
      } catch {
        // Usa fallback local quando disponível
      }

      if (active) {
        if (localFallback) {
          setCertificate(localFallback);
          setSource("local");
        } else {
          setCertificate(null);
        }
        setLoading(false);
      }
    }

    void loadCertificate();
    return () => {
      active = false;
    };
  }, [codigo]);

  useEffect(() => {
    if (loading || !certificate) {
      setBenchStep(0);
      return;
    }
    setBenchStep(0);
    const timer = window.setTimeout(() => setBenchStep(1), 90);
    return () => window.clearTimeout(timer);
  }, [loading, certificate]);

  const verifyScene = useMemo(() => createVerifyScene(certificate), [certificate]);

  return (
    <div className={s.root}>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 sm:py-10">
        {loading ? (
          <div className={`${s.card} space-y-4 p-8 sm:p-10`}>
            <div className={`flex items-center gap-3 text-sm ${s.muted}`}>
              <Award
                className="h-5 w-5 animate-pulse"
                style={{ color: "var(--iso-brand-left)" }}
                aria-hidden="true"
              />
              <span>
                Verificando autenticidade do certificado{" "}
                <strong className={s.mono} style={{ color: "var(--iso-text)" }}>
                  {codigo}
                </strong>
                ...
              </span>
            </div>
            <div className={`${s.stage} h-64 animate-pulse`} />
          </div>
        ) : certificate ? (
          <>
            {/* Painel Isométrico de Verificação no topo (oculto na impressão PDF) */}
            <section
              aria-label="Selo isométrico de autenticidade"
              className="certificate-no-print grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
            >
              <div className={`${s.card} flex flex-col justify-between gap-4 p-5 sm:p-6`}>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={s.pillBrand}>
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      Verificação Pública
                    </span>
                    <span
                      className={s.pill}
                      style={{ color: "var(--iso-ok-left)" }}
                    >
                      {source === "remote" ? "Registro em Nuvem" : "Registro Local"}
                    </span>
                  </div>
                  <h2 className="text-xl font-black tracking-tight sm:text-2xl">
                    Certificado validado com sucesso
                  </h2>
                  <p className={`${s.muted} text-xs leading-relaxed sm:text-sm`}>
                    O código{" "}
                    <strong className={s.mono} style={{ color: "var(--iso-text)" }}>
                      {certificate.codigo}
                    </strong>{" "}
                    pertence a{" "}
                    <strong style={{ color: "var(--iso-text)" }}>
                      {certificate.nome_aluno}
                    </strong>{" "}
                    com aproveitamento de{" "}
                    <strong style={{ color: "var(--iso-ok-left)" }}>
                      {certificate.nota_pct}%
                    </strong>
                    .
                  </p>
                </div>

                <dl className="grid grid-cols-3 gap-2.5">
                  <div className={`${s.stage} px-3 py-2.5`}>
                    <dt className={`${s.mono} ${s.muted} text-[10px] font-bold uppercase tracking-[0.1em]`}>
                      Nota
                    </dt>
                    <dd
                      className={`${s.mono} mt-0.5 text-base font-extrabold tabular-nums`}
                      style={{ color: "var(--iso-ok-left)" }}
                    >
                      {certificate.nota_pct}%
                    </dd>
                  </div>
                  <div className={`${s.stage} px-3 py-2.5`}>
                    <dt className={`${s.mono} ${s.muted} text-[10px] font-bold uppercase tracking-[0.1em]`}>
                      Acertos
                    </dt>
                    <dd className={`${s.mono} mt-0.5 text-base font-extrabold tabular-nums`}>
                      {certificate.acertos}/{certificate.total_questoes}
                    </dd>
                  </div>
                  <div className={`${s.stage} px-3 py-2.5`}>
                    <dt className={`${s.mono} ${s.muted} text-[10px] font-bold uppercase tracking-[0.1em]`}>
                      Carga
                    </dt>
                    <dd className={`${s.mono} mt-0.5 text-base font-extrabold tabular-nums`}>
                      {certificate.carga_horaria}h
                    </dd>
                  </div>
                </dl>
              </div>

              <div className={`${s.stage} flex items-center justify-center overflow-hidden px-3 py-3`}>
                <BenchFigure
                  scene={verifyScene}
                  step={benchStep}
                  tilt
                  className="max-w-[360px]"
                  label="Bancada isométrica confirmando o selo do certificado"
                />
              </div>
            </section>

            <CertificateView certificate={certificate} verificationSource={source} />
          </>
        ) : (
          <div className="grid gap-5 lg:grid-cols-2 lg:items-center">
            <div className={`${s.stage} flex flex-col overflow-hidden`}>
              <div className={`flex items-center justify-between gap-2 border-b ${s.line} px-4 py-3`}>
                <span className={s.pill}>Bancada de Certificação</span>
                <span
                  className={`${s.mono} text-[11px] font-bold`}
                  style={{ color: "var(--iso-warn-left)" }}
                >
                  Selo ausente
                </span>
              </div>
              <div className="relative flex items-center justify-center px-2 py-6">
                <BenchFigure
                  scene={verifyScene}
                  step={0}
                  tilt
                  className="max-w-[420px]"
                  label="Bancada de certificação sem selo localizado"
                />
              </div>
            </div>

            <div className={`${s.card} space-y-5 p-6 sm:p-8`}>
              <span
                className={s.pill}
                style={{ color: "var(--iso-warn-left)" }}
              >
                <SearchX className="h-3.5 w-3.5" aria-hidden="true" />
                Verificação
              </span>
              <div className="space-y-2">
                <h1 className="text-2xl font-black tracking-tight">
                  Certificado não encontrado
                </h1>
                <p className={`${s.muted} text-sm leading-relaxed`}>
                  Não encontramos nenhum Certificado de Autoridade associado ao código{" "}
                  <strong className={s.mono} style={{ color: "var(--iso-text)" }}>
                    {codigo || "informado"}
                  </strong>
                  . Verifique se o código foi digitado corretamente ou realize a Prova de
                  Proficiência de uma trilha.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link href="/" className={s.btnBrand}>
                  Explorar trilhas
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
