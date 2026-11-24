import { NextRequest, NextResponse } from "next/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import {
  EXAM_MIN_PASS_PCT,
  TRACK_HOURS,
  generateCertificateCode,
  isValidTrackSlug,
  type CertificateRecord,
} from "@/lib/certificates";

function getAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createAdminClient(url, serviceKey);
}

const CERTIFICATE_COLUMNS =
  "codigo, trilha_slug, nome_aluno, nota_pct, acertos, total_questoes, carga_horaria, data_emissao";

export async function GET(req: NextRequest) {
  const codigoParam = req.nextUrl.searchParams.get("codigo")?.trim();

  try {
    const supabase = await createClient();

    if (codigoParam) {
      const normalized = codigoParam.toUpperCase();
      const { data, error } = await supabase
        .from("certificado")
        .select(CERTIFICATE_COLUMNS)
        .eq("codigo", normalized)
        .maybeSingle();

      if (error) {
        return NextResponse.json({ certificado: null });
      }

      return NextResponse.json({
        certificado: (data as CertificateRecord | null) ?? null,
      });
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ certificados: [] });
    }

    const { data, error } = await supabase
      .from("certificado")
      .select(CERTIFICATE_COLUMNS)
      .eq("usuario_id", user.id)
      .order("data_emissao", { ascending: false });

    if (error) {
      return NextResponse.json({ certificados: [] });
    }

    return NextResponse.json({
      certificados: (data as CertificateRecord[] | null) ?? [],
    });
  } catch {
    if (codigoParam) {
      return NextResponse.json({ certificado: null });
    }
    return NextResponse.json({ certificados: [] });
  }
}

interface CreateCertificateBody {
  trilha_slug?: string;
  nota_pct?: number;
  acertos?: number;
  total_questoes?: number;
  nome_aluno?: string;
}

export async function POST(req: NextRequest) {
  let body: CreateCertificateBody;
  try {
    body = (await req.json()) as CreateCertificateBody;
  } catch {
    return NextResponse.json(
      { error: "Corpo da requisição inválido." },
      { status: 400 }
    );
  }

  const trilhaSlug = body.trilha_slug?.trim() ?? "";
  if (!isValidTrackSlug(trilhaSlug)) {
    return NextResponse.json(
      { error: "trilha_slug inválido." },
      { status: 400 }
    );
  }

  const notaPct =
    typeof body.nota_pct === "number" && Number.isFinite(body.nota_pct)
      ? Math.round(body.nota_pct)
      : NaN;

  if (Number.isNaN(notaPct) || notaPct < EXAM_MIN_PASS_PCT || notaPct > 100) {
    return NextResponse.json(
      {
        error: `nota_pct deve ser um número entre ${EXAM_MIN_PASS_PCT} e 100.`,
      },
      { status: 400 }
    );
  }

  const totalQuestoes =
    typeof body.total_questoes === "number" && Number.isFinite(body.total_questoes)
      ? Math.round(body.total_questoes)
      : NaN;
  const acertos =
    typeof body.acertos === "number" && Number.isFinite(body.acertos)
      ? Math.round(body.acertos)
      : NaN;

  if (
    Number.isNaN(totalQuestoes) ||
    totalQuestoes <= 0 ||
    Number.isNaN(acertos) ||
    acertos < 0 ||
    acertos > totalQuestoes
  ) {
    return NextResponse.json(
      { error: "acertos e total_questoes inválidos." },
      { status: 400 }
    );
  }

  let nomeAluno = (body.nome_aluno ?? "").trim().slice(0, 120);

  let user: {
    id: string;
    email?: string;
    user_metadata?: Record<string, unknown>;
  } | null = null;
  let supabase: Awaited<ReturnType<typeof createClient>> | null = null;

  try {
    supabase = await createClient();
    const authRes = await supabase.auth.getUser();
    user = authRes.data.user;
  } catch {
    user = null;
  }

  if (!nomeAluno && user) {
    const meta = user.user_metadata ?? {};
    const metaName =
      (typeof meta.full_name === "string" && meta.full_name) ||
      (typeof meta.name === "string" && meta.name) ||
      user.email?.split("@")[0] ||
      "";
    nomeAluno = metaName.trim().slice(0, 120);
  }

  if (!nomeAluno) {
    return NextResponse.json(
      { error: "nome_aluno é obrigatório." },
      { status: 400 }
    );
  }

  const generatedCert: CertificateRecord = {
    codigo: generateCertificateCode(trilhaSlug),
    trilha_slug: trilhaSlug,
    nome_aluno: nomeAluno,
    nota_pct: notaPct,
    acertos,
    total_questoes: totalQuestoes,
    carga_horaria: TRACK_HOURS[trilhaSlug],
    data_emissao: new Date().toISOString(),
  };

  if (!user || !supabase) {
    return NextResponse.json({
      certificado: generatedCert,
      persistedRemote: false,
    });
  }

  try {
    const adminSupabase = getAdminClient();
    const perfilClient = adminSupabase ?? supabase;
    const meta = user.user_metadata ?? {};

    // Garante que o registro em `perfil` exista para satisfazer a FK usuario_id
    await perfilClient.from("perfil").upsert(
      {
        id: user.id,
        github_usuario:
          typeof meta.user_name === "string" ? meta.user_name : null,
        nome_completo: nomeAluno,
        avatar_url: typeof meta.avatar_url === "string" ? meta.avatar_url : null,
      },
      { onConflict: "id", ignoreDuplicates: true }
    );

    const { data, error } = await supabase
      .from("certificado")
      .upsert(
        {
          codigo: generatedCert.codigo,
          usuario_id: user.id,
          trilha_slug: generatedCert.trilha_slug,
          nome_aluno: generatedCert.nome_aluno,
          nota_pct: generatedCert.nota_pct,
          acertos: generatedCert.acertos,
          total_questoes: generatedCert.total_questoes,
          carga_horaria: generatedCert.carga_horaria,
          data_emissao: generatedCert.data_emissao,
        },
        { onConflict: "usuario_id,trilha_slug" }
      )
      .select(CERTIFICATE_COLUMNS)
      .single();

    if (error || !data) {
      return NextResponse.json({
        certificado: generatedCert,
        persistedRemote: false,
      });
    }

    return NextResponse.json({
      certificado: data as CertificateRecord,
      persistedRemote: true,
    });
  } catch {
    return NextResponse.json({
      certificado: generatedCert,
      persistedRemote: false,
    });
  }
}
