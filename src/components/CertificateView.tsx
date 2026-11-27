"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Printer,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { toast } from "lopes-ui";
import { TRACKS } from "@/lib/track-meta";
import {
  buildLinkedInCertUrl,
  getTrackTitle,
  type CertificateRecord,
} from "@/lib/certificates";
import { StaticSolid } from "@/components/iso/BenchFigure";
import { boxCorners, cylinder, fitProjection, slabOf } from "@/components/iso/kit/iso-kit";
import s from "@/components/iso/IsoHome.module.css";

export interface CertificateViewProps {
  certificate: CertificateRecord;
  verificationSource?: "remote" | "local";
}

/* ------------------------------------------------------------------ */
/* Emblema Isométrico Estático de Autoridade (Segurança para Print)    */
/* ------------------------------------------------------------------ */

const SEAL_PROJ = fitProjection(
  boxCorners({ x: 0, y: 0, w: 66, d: 46, r: 0 }, 0, 58),
  112,
  98,
  { pad: 6 },
);

const SEAL_BASE = slabOf({ x: 0, y: 4, w: 66, d: 38, r: 4 }, 0, 7, SEAL_PROJ, 6, 0.8);
const SEAL_STEP = slabOf({ x: 6, y: 9, w: 54, d: 28, r: 3 }, 7, 4, SEAL_PROJ, 5, 0.5);
const SEAL_PLATE = slabOf({ x: 10, y: 14, w: 44, d: 5, r: 1.4 }, 11, 44, SEAL_PROJ, 4, 0.6);
const SEAL_MEDAL = cylinder(48, 28, 6.5, 11, 5.5, SEAL_PROJ, 28, 0.6);

function CertificateIsoEmblem() {
  return (
    <div
      className="isx shrink-0 select-none"
      style={{ width: 88, minWidth: 88, aspectRatio: "112 / 98" }}
      aria-hidden="true"
    >
      <svg className="isx-svg" viewBox="0 0 112 98" focusable="false">
        <StaticSolid paths={SEAL_BASE} tone="base" />
        <StaticSolid paths={SEAL_STEP} tone="mid" />
        <StaticSolid paths={SEAL_PLATE} tone="brand" />
        <StaticSolid paths={SEAL_MEDAL} tone="ok" />
      </svg>
    </div>
  );
}

function formatEmissionDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function CertificateView({
  certificate,
  verificationSource = "remote",
}: CertificateViewProps) {
  const [origin, setOrigin] = useState("https://formacaodev.com.br");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.origin) {
      setOrigin(window.location.origin);
    }
  }, []);

  const track = TRACKS.find((t) => t.slug === certificate.trilha_slug);
  const trackTitle = track?.title ?? getTrackTitle(certificate.trilha_slug);
  const verifyUrl = `${origin}/certificado/${encodeURIComponent(certificate.codigo)}`;
  const linkedInUrl = buildLinkedInCertUrl(certificate, origin);
  const formattedDate = formatEmissionDate(certificate.data_emissao);
  const scoreLit = Math.round((Math.min(100, Math.max(0, certificate.nota_pct)) / 100) * 12);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(verifyUrl);
      setCopied(true);
      toast.success("Link de verificação copiado!");
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      toast.error("Não foi possível copiar o link automaticamente.");
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div
      className={s.root}
      style={{ minHeight: "auto", flex: "none", background: "transparent" }}
    >
      <div className="space-y-5">
        <style>{`
          @media print {
            @page {
              size: landscape;
              margin: 10mm;
            }
            header, nav, footer, .certificate-no-print {
              display: none !important;
            }
            body {
              background: #ffffff !important;
              color: #0f172a !important;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            .certificate-sheet {
              --iso-paper: #ffffff !important;
              --iso-stage: #f4f6f9 !important;
              --iso-line: #cbd5e1 !important;
              --iso-text: #0f172a !important;
              --iso-text-muted: #475569 !important;
              background: #ffffff !important;
              color: #0f172a !important;
              box-shadow: none !important;
              break-inside: avoid;
              border-color: #1e3a8a !important;
            }
            .certificate-sheet .isx [data-c="base"] {
              --top: #ffffff;
              --s0: #cdd3dc;
              --s1: #d8dde5;
              --s2: #e2e6ec;
              --s3: #eceff3;
              --paper: #f1f3f6;
              --edge: #1f2937;
            }
            .certificate-sheet .isx [data-c="mid"] {
              --top: #eef1f5;
              --s0: #b6bdc9;
              --s1: #c3c9d3;
              --s2: #cfd4dd;
              --s3: #dadee6;
              --paper: #d9dee6;
              --edge: #1f2937;
            }
          }
        `}</style>

        {/* Barra de ações (oculta na impressão) */}
        <div
          className={`certificate-no-print ${s.card} flex flex-wrap items-center justify-between gap-3 p-3.5 sm:p-4`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/trilha/${certificate.trilha_slug}`}
              className={`${s.btn} !px-3 !py-1.5 !text-xs`}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Voltar para a trilha</span>
            </Link>
            <span className={`${s.mono} ${s.muted} hidden text-xs sm:inline`}>
              ID {certificate.codigo}
            </span>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <button
              type="button"
              onClick={() => void handleCopyLink()}
              className={`${s.btn} flex-1 !px-3 !py-1.5 !text-xs cursor-pointer sm:flex-none`}
            >
              {copied ? (
                <Check
                  className="h-4 w-4"
                  style={{ color: "var(--iso-ok-left)" }}
                  aria-hidden="true"
                />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{copied ? "Link copiado!" : "Copiar link"}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className={`${s.btn} flex-1 !px-3 !py-1.5 !text-xs cursor-pointer sm:flex-none`}
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Imprimir / PDF</span>
            </button>

            <a
              href={linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${s.btnBrand} w-full !px-3.5 !py-1.5 !text-xs sm:w-auto`}
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Adicionar ao LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Folha do Certificado de Autoridade */}
        <article
          className={`certificate-sheet ${s.stage} relative overflow-hidden p-3 sm:p-5`}
          style={{
            borderColor: "color-mix(in oklab, var(--brand) 38%, var(--iso-line))",
          }}
        >
          {/* Moldura interna em papel técnico */}
          <div
            className={`${s.card} relative p-6 sm:p-10 lg:p-12`}
            style={{ ["--acc" as string]: "var(--iso-ok-left)" }}
          >
            {/* Marcadores técnicos nos 4 cantos */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 border-l-2 border-t-2"
              style={{ borderColor: "var(--iso-brand-left)" }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3.5 top-3.5 h-4 w-4 border-r-2 border-t-2"
              style={{ borderColor: "var(--iso-brand-left)" }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3.5 left-3.5 h-4 w-4 border-b-2 border-l-2"
              style={{ borderColor: "var(--iso-brand-left)" }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3.5 right-3.5 h-4 w-4 border-b-2 border-r-2"
              style={{ borderColor: "var(--iso-brand-left)" }}
            />

            {/* Cabeçalho institucional */}
            <div
              className={`flex flex-wrap items-center justify-between gap-4 border-b ${s.line} pb-6`}
            >
              <div className="flex items-center gap-3">
                <span className={s.brandMark} style={{ height: 42, width: 42, borderRadius: 11 }}>
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p
                    className={`${s.mono} text-[11px] font-bold uppercase tracking-[0.2em]`}
                    style={{ color: "var(--iso-brand-left)" }}
                  >
                    Formação Dev
                  </p>
                  <p className="text-sm font-bold">
                    Certificado de Autoridade Técnica
                  </p>
                </div>
              </div>

              <span
                className={s.pill}
                style={{
                  color: "var(--iso-ok-left)",
                  borderColor:
                    "color-mix(in oklab, var(--iso-ok-left) 42%, var(--iso-line))",
                  background:
                    "color-mix(in oklab, var(--iso-ok-left) 11%, var(--iso-paper))",
                }}
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {verificationSource === "remote"
                  ? "Autenticidade Verificada"
                  : "Registro Local Verificado"}
              </span>
            </div>

            {/* Corpo principal */}
            <div className="mx-auto max-w-3xl py-8 text-center sm:py-10">
              <p
                className={`${s.mono} ${s.muted} text-[11px] font-bold uppercase tracking-[0.24em]`}
              >
                Certificamos que
              </p>

              <h1 className="mt-3 font-serif text-3xl font-bold tracking-tight sm:text-5xl">
                {certificate.nome_aluno}
              </h1>

              <p className={`mt-5 text-sm leading-relaxed sm:text-base ${s.muted}`}>
                concluiu com aprovação a{" "}
                <strong className="font-bold" style={{ color: "var(--iso-text)" }}>
                  Prova de Proficiência Técnica
                </strong>{" "}
                da trilha
              </p>

              <div
                className="mt-3.5 inline-flex items-center gap-2 rounded-2xl border px-5 py-2.5 text-lg font-extrabold tracking-tight sm:text-2xl"
                style={{
                  color: "var(--iso-brand-left)",
                  borderColor: "color-mix(in oklab, var(--brand) 35%, var(--iso-line))",
                  background: "color-mix(in oklab, var(--brand) 9%, var(--iso-paper))",
                }}
              >
                <Sparkles className="h-5 w-5" aria-hidden="true" />
                {trackTitle}
              </div>

              {track?.description && (
                <p className={`mx-auto mt-4 max-w-2xl text-xs leading-relaxed sm:text-sm ${s.muted}`}>
                  Competências avaliadas: {track.description}
                </p>
              )}
            </div>

            {/* Métricas técnicas do certificado */}
            <div
              className={`grid gap-3 border-y ${s.line} py-5 sm:grid-cols-2 lg:grid-cols-4`}
            >
              <div className={`${s.item} space-y-1.5 text-center`}>
                <p
                  className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.12em]`}
                >
                  Aproveitamento
                </p>
                <p className={`${s.mono} text-lg font-extrabold tabular-nums`}>
                  {certificate.nota_pct}%
                </p>
                <div className={`${s.meter} mx-auto max-w-[132px]`} aria-hidden="true">
                  {Array.from({ length: 12 }).map((_, k) => (
                    <span key={k} data-on={k < scoreLit ? "" : undefined} />
                  ))}
                </div>
                <p className={`${s.mono} ${s.muted} text-[10.5px] tabular-nums`}>
                  {certificate.acertos}/{certificate.total_questoes} questões
                </p>
              </div>

              <div className={`${s.item} flex flex-col justify-center text-center`}>
                <p
                  className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.12em]`}
                >
                  Carga Horária
                </p>
                <p className={`${s.mono} mt-1 inline-flex items-center justify-center gap-1 text-lg font-extrabold tabular-nums`}>
                  <Clock
                    className="h-4 w-4"
                    style={{ color: "var(--iso-brand-left)" }}
                    aria-hidden="true"
                  />
                  {certificate.carga_horaria}h
                </p>
                <p className={`mt-1 text-[11px] ${s.muted}`}>Prática + avaliação</p>
              </div>

              <div className={`${s.item} flex flex-col justify-center text-center`}>
                <p
                  className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.12em]`}
                >
                  Data de Emissão
                </p>
                <p className="mt-1 text-sm font-extrabold sm:text-base">
                  {formattedDate}
                </p>
                <p className={`mt-1 text-[11px] ${s.muted}`}>Validade permanente</p>
              </div>

              <div className={`${s.item} flex flex-col justify-center text-center`}>
                <p
                  className={`${s.mono} ${s.muted} text-[10.5px] font-bold uppercase tracking-[0.12em]`}
                >
                  Código Verificável
                </p>
                <p
                  className={`${s.mono} mt-1 text-sm font-extrabold sm:text-base`}
                  style={{ color: "var(--iso-brand-left)" }}
                >
                  {certificate.codigo}
                </p>
                <p className={`mt-1 text-[11px] ${s.muted}`}>ID único público</p>
              </div>
            </div>

            {/* Rodapé de Assinatura + Emblema Isométrico 3D */}
            <div className="mt-6 flex flex-col items-center justify-between gap-6 sm:flex-row">
              <div className="text-center sm:text-left">
                <div
                  className="mx-auto mb-2.5 h-px w-52 sm:mx-0"
                  style={{ background: "var(--iso-line)" }}
                />
                <p className="text-sm font-bold">
                  Coordenação Acadêmica — Formação Dev
                </p>
                <p className={`text-xs ${s.muted}`}>
                  Plataforma de Formação Prática em Engenharia de Software
                </p>
              </div>

              <div className="flex items-center gap-3.5">
                <CertificateIsoEmblem />
                <div className="max-w-[260px] text-left">
                  <p
                    className={`${s.mono} text-[10.5px] font-bold uppercase tracking-[0.12em]`}
                  >
                    Verificação Pública
                  </p>
                  <p className={`${s.mono} ${s.muted} mt-0.5 break-all text-[11px]`}>
                    {verifyUrl}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
