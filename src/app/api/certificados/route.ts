import { NextRequest, NextResponse } from "next/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import {
  EXAM_MIN_PASS_PCT,
  TRACK_HOURS,
  buildProficiencyExam,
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
  respostas?: Record<string, number>;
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

  if (!body.respostas || typeof body.respostas !== "object" || Array.isArray(body.respostas)) {
    return NextResponse.json(
      { error: "O mapa de respostas da prova é obrigatório para emissão do certificado." },
      { status: 400 }
    );
  }

  // Correção autoritativa no servidor (ignora qualquer nota enviada pelo cliente)
  const examQuestions = buildProficiencyExam(trilhaSlug, 10);
  const totalQuestoes = examQuestions.length;
  const acertos = examQuestions.reduce((acc, q) => {
    const marked = body.respostas?.[q.id];
    return typeof marked === "number" && marked === q.correctIndex ? acc + 1 : acc;
  }, 0);
  const notaPct = totalQuestoes > 0 ? Math.round((acertos / totalQuestoes) * 100) : 0;

  if (notaPct < EXAM_MIN_PASS_PCT) {
    return NextResponse.json(
      {
        error: `Nota insuficiente (${notaPct}%). É necessário atingir pelo menos ${EXAM_MIN_PASS_PCT}% para emitir o certificado.`,
        nota_pct: notaPct,
        acertos,
        total_questoes: totalQuestoes,
      },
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

    const writeClient = adminSupabase ?? supabase;
    const { data, error } = await writeClient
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
