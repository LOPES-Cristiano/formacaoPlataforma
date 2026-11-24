"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Award, SearchX } from "lucide-react";
import { Button } from "lopes-ui";
import {
  findLocalCertificateByCode,
  type CertificateRecord,
} from "@/lib/certificates";
import { CertificateView } from "@/components/CertificateView";

export default function CertificateVerificationPage() {
  const params = useParams<{ codigo: string }>();
  const rawCode = typeof params?.codigo === "string" ? params.codigo : "";
  const codigo = decodeURIComponent(rawCode).trim();

  const [certificate, setCertificate] = useState<CertificateRecord | null>(null);
  const [source, setSource] = useState<"remote" | "local">("remote");
  const [loading, setLoading] = useState(true);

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
          { cache: "no-store" }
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

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-10">
      {loading ? (
        <div className="space-y-4 rounded-3xl border border-border bg-card p-8 sm:p-12">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Award className="h-5 w-5 animate-pulse text-brand" />
            Verificando autenticidade do certificado{" "}
            <span className="font-mono font-semibold text-foreground">
              {codigo}
            </span>
            ...
          </div>
          <div className="h-64 animate-pulse rounded-2xl bg-surface-muted" />
        </div>
      ) : certificate ? (
        <CertificateView
          certificate={certificate}
          verificationSource={source}
        />
      ) : (
        <div className="mx-auto max-w-xl rounded-2xl border border-border bg-card p-8 text-center">
          <SearchX className="mx-auto h-11 w-11 text-muted-foreground" />
          <h1 className="mt-4 text-xl font-bold text-foreground">
            Certificado não encontrado
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Não encontramos nenhum Certificado de Autoridade associado ao código{" "}
            <span className="font-mono font-semibold text-foreground">
              {codigo || "informado"}
            </span>
            . Verifique se o código foi digitado corretamente ou realize a Prova
            de Proficiência de uma trilha.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/">
              <Button variant="primary">Explorar trilhas</Button>
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
