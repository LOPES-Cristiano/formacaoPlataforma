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
import { Button, toast } from "lopes-ui";
import { TRACKS } from "@/lib/track-meta";
import {
  buildLinkedInCertUrl,
  getTrackTitle,
  type CertificateRecord,
} from "@/lib/certificates";

interface CertificateViewProps {
  certificate: CertificateRecord;
  verificationSource?: "remote" | "local";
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
    <div className="space-y-6">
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
            color: #111827 !important;
          }
          .certificate-sheet {
            box-shadow: none !important;
            break-inside: avoid;
            border-color: #1e3a8a !important;
          }
        }
      `}</style>

      {/* Barra de ações (oculta na impressão) */}
      <div className="certificate-no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4">
        <div className="flex flex-wrap items-center gap-2">
          <Link href={`/trilha/${certificate.trilha_slug}`}>
            <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>
              Voltar para a trilha
            </Button>
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            leftIcon={
              copied ? (
                <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Copy className="h-4 w-4" />
              )
            }
            onClick={handleCopyLink}
          >
            {copied ? "Link copiado!" : "Copiar link"}
          </Button>

          <Button
            variant="outline"
            size="sm"
            leftIcon={<Printer className="h-4 w-4" />}
            onClick={handlePrint}
          >
            Imprimir / PDF
          </Button>

          <a
            href={linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex"
          >
            <Button
              variant="brand"
              size="sm"
              leftIcon={<ExternalLink className="h-4 w-4" />}
            >
              Adicionar ao LinkedIn
            </Button>
          </a>
        </div>
      </div>

      {/* Folha do Certificado de Autoridade */}
      <article className="certificate-sheet relative overflow-hidden rounded-3xl border-2 border-brand/35 bg-card p-3 shadow-xl sm:p-5">
        {/* Fundo sutil ornamental */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.08),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.06),transparent_48%)]"
        />

        {/* Moldura interna dupla */}
        <div className="relative rounded-2xl border border-border bg-card/95 p-6 sm:p-10 lg:p-12">
          {/* Cantos ornamentais */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l-2 border-t-2 border-brand/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-3 h-5 w-5 border-r-2 border-t-2 border-brand/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b-2 border-l-2 border-brand/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-brand/60"
          />

          {/* Cabeçalho institucional */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-white shadow-sm">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand">
                  Formação Dev
                </p>
                <p className="text-sm font-semibold text-foreground">
                  Certificado de Autoridade Técnica
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
              {verificationSource === "remote"
                ? "Autenticidade Verificada"
                : "Registro Local Verificado"}
            </div>
          </div>

          {/* Corpo principal */}
          <div className="mx-auto max-w-3xl py-8 text-center sm:py-10">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
              Certificamos que
            </p>

            <h1 className="mt-3 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              {certificate.nome_aluno}
            </h1>

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              concluiu com aprovação a{" "}
              <strong className="font-semibold text-foreground">
                Prova de Proficiência Técnica
              </strong>{" "}
              da trilha
            </p>

            <div className="mt-3 inline-flex items-center gap-2 rounded-2xl border border-brand/25 bg-brand/10 px-5 py-2.5 text-lg font-bold text-brand sm:text-2xl">
              <Sparkles className="h-5 w-5" />
              {trackTitle}
            </div>

            {track?.description && (
              <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Competências avaliadas: {track.description}
              </p>
            )}
          </div>

          {/* Métricas do certificado */}
          <div className="grid gap-3 border-y border-border py-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl bg-surface-muted/60 px-4 py-3 text-center">
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Aproveitamento
              </p>
              <p className="mt-1 text-lg font-bold text-foreground tabular-nums">
                {certificate.nota_pct}%
              </p>
              <p className="text-[11px] text-muted-foreground tabular-nums">
                {certificate.acertos}/{certificate.total_questoes} questões
              </p>
            </div>

            <div className="rounded-xl bg-surface-muted/60 px-4 py-3 text-center">
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Carga Horária
              </p>
              <p className="mt-1 inline-flex items-center gap-1 text-lg font-bold text-foreground tabular-nums">
                <Clock className="h-4 w-4 text-brand" />
                {certificate.carga_horaria}h
              </p>
              <p className="text-[11px] text-muted-foreground">
                Prática + avaliação
              </p>
            </div>

            <div className="rounded-xl bg-surface-muted/60 px-4 py-3 text-center">
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Data de Emissão
              </p>
              <p className="mt-1 text-sm font-bold text-foreground sm:text-base">
                {formattedDate}
              </p>
              <p className="text-[11px] text-muted-foreground">
                Validade permanente
              </p>
            </div>

            <div className="rounded-xl bg-surface-muted/60 px-4 py-3 text-center">
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Código Verificável
              </p>
              <p className="mt-1 font-mono text-sm font-bold text-brand sm:text-base">
                {certificate.codigo}
              </p>
              <p className="text-[11px] text-muted-foreground">
                ID único de autenticidade
              </p>
            </div>
          </div>

          {/* Selo e rodapé de assinatura */}
          <div className="mt-6 flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="text-center sm:text-left">
              <div className="mb-2 h-px w-48 bg-border" />
              <p className="text-sm font-semibold text-foreground">
                Coordenação Acadêmica — Formação Dev
              </p>
              <p className="text-xs text-muted-foreground">
                Plataforma de Formação Prática em Engenharia de Software
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border-2 border-dashed border-brand/60 bg-brand/10 text-brand">
                <Award className="h-6 w-6" />
                <span className="text-[9px] font-extrabold uppercase tracking-wider">
                  FDEV
                </span>
              </div>
              <div className="max-w-[260px] text-left">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-foreground">
                  Verificação Pública
                </p>
                <p className="break-all font-mono text-[11px] text-muted-foreground">
                  {verifyUrl}
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
