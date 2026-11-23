import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const XP_POR_EXERCICIO = 25;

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
    .select("trilha_slug, exercicio_slug, situacao, quiz_aprovado, tentativas, codigo_enviado, data_conclusao")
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
  };

  if (!body.trilha_slug || !body.exercicio_slug) {
    return NextResponse.json(
      { error: "trilha_slug e exercicio_slug são obrigatórios." },
      { status: 400 }
    );
  }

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

  let xpGanho = 0;
  if (concluirAgora && !jaConcluido) {
    const { data: perfil } = await supabase
      .from("perfil")
      .select("xp")
      .eq("id", user.id)
      .single();

    const novoXp = (perfil?.xp ?? 0) + XP_POR_EXERCICIO;
    await supabase.from("perfil").update({ xp: novoXp }).eq("id", user.id);
    xpGanho = XP_POR_EXERCICIO;
  }

  return NextResponse.json({ progresso: salvo, xpGanho });
}
