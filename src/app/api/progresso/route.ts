import { NextRequest, NextResponse } from "next/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { ACHIEVEMENTS } from "@/lib/gamification";

const XP_POR_EXERCICIO = 25;

function getAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createAdminClient(url, serviceKey);
}

function calcularXpAutoritativo(
  progressoRows: { trilha_slug: string; situacao: string }[]
): number {
  const completedRows = progressoRows.filter((r) => r.situacao === "concluido");
  const completedCount = completedRows.length;
  const tracksStartedCount = new Set(completedRows.map((r) => r.trilha_slug)).size;
  const hasExecutedCode = progressoRows.length > 0;

  let xp = completedCount * XP_POR_EXERCICIO;
  const unlocked = new Set<string>();

  // Executa até estabilizar para incluir conquistas que dependem do XP acumulado
  let changed = true;
  while (changed) {
    changed = false;
    const stats = {
      completedCount,
      tracksStartedCount,
      tracksCompletedCount: 0,
      xp,
      hasExecutedCode,
    };
    for (const ach of ACHIEVEMENTS) {
      if (!unlocked.has(ach.id) && ach.check(stats)) {
        unlocked.add(ach.id);
        xp += ach.xpBonus;
        changed = true;
      }
    }
  }

  return xp;
}

export async function GET(req: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ progresso: [] });
  }

  const trilhaSlug = req.nextUrl.searchParams.get("trilha");
  let query = supabase
    .from("progresso_exercicio")
    .select(
      "trilha_slug, exercicio_slug, situacao, quiz_aprovado, tentativas, codigo_enviado, data_conclusao"
    )
    .eq("usuario_id", user.id);

  if (trilhaSlug) {
    query = query.eq("trilha_slug", trilhaSlug);
  }

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ progresso: data ?? [] });
}

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const body = (await req.json()) as {
    trilha_slug: string;
    exercicio_slug: string;
    codigo_enviado?: string;
    quiz_aprovado?: boolean;
    concluir?: boolean;
    xp_bonus?: number;
  };

  if (!body.trilha_slug || !body.exercicio_slug) {
    return NextResponse.json(
      { error: "trilha_slug e exercicio_slug são obrigatórios." },
      { status: 400 }
    );
  }

  if (body.codigo_enviado && body.codigo_enviado.length > 65_536) {
    return NextResponse.json(
      { error: "Código excede o limite máximo de 64 KB." },
      { status: 413 }
    );
  }

  const adminSupabase = getAdminClient();
  const perfilClient = adminSupabase ?? supabase;

  // Garante que o registro em `perfil` exista mesmo para contas antigas
  await perfilClient.from("perfil").upsert(
    {
      id: user.id,
      github_usuario: user.user_metadata?.user_name ?? null,
      nome_completo:
        user.user_metadata?.full_name ??
        user.user_metadata?.name ??
        user.email?.split("@")[0] ??
        "Aluno",
      avatar_url: user.user_metadata?.avatar_url ?? null,
    },
    { onConflict: "id", ignoreDuplicates: true }
  );

  const { data: existente } = await supabase
    .from("progresso_exercicio")
    .select("id, situacao, quiz_aprovado, tentativas")
    .eq("usuario_id", user.id)
    .eq("trilha_slug", body.trilha_slug)
    .eq("exercicio_slug", body.exercicio_slug)
    .maybeSingle();

  const jaConcluido = existente?.situacao === "concluido";
  const quizAprovado = body.quiz_aprovado ?? existente?.quiz_aprovado ?? false;
  const concluirAgora = Boolean(body.concluir) || jaConcluido;
  const novaSituacao = concluirAgora ? "concluido" : "em_andamento";

  const payload = {
    usuario_id: user.id,
    trilha_slug: body.trilha_slug,
    exercicio_slug: body.exercicio_slug,
    situacao: novaSituacao,
    quiz_aprovado: quizAprovado,
    tentativas: (existente?.tentativas ?? 0) + 1,
    ...(body.codigo_enviado !== undefined ? { codigo_enviado: body.codigo_enviado } : {}),
    ...(concluirAgora && !jaConcluido ? { data_conclusao: new Date().toISOString() } : {}),
  };

  const { data: salvo, error } = await supabase
    .from("progresso_exercicio")
    .upsert(payload, { onConflict: "usuario_id,trilha_slug,exercicio_slug" })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Calcula XP autoritativamente no servidor (ignora xp_bonus enviado pelo cliente)
  const [{ data: todoProgresso }, { data: perfil }] = await Promise.all([
    supabase
      .from("progresso_exercicio")
      .select("trilha_slug, situacao")
      .eq("usuario_id", user.id),
    perfilClient
      .from("perfil")
      .select("xp")
      .eq("id", user.id)
      .maybeSingle(),
  ]);

  const xpAtual = perfil?.xp ?? 0;
  const xpCalculado = calcularXpAutoritativo(todoProgresso ?? []);
  const xpTotal = Math.max(xpAtual, xpCalculado);
  const xpGanho = Math.max(0, xpTotal - xpAtual);

  if (xpGanho > 0) {
    await perfilClient.from("perfil").update({ xp: xpTotal }).eq("id", user.id);
  }

  return NextResponse.json({ progresso: salvo, xpGanho, xpTotal });
}
