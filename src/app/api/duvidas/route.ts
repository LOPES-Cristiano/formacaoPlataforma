import { NextRequest, NextResponse } from "next/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

export interface DuvidaResposta {
  id: string;
  autor_nome: string;
  autor_avatar: string | null;
  texto: string;
  data: string;
}

export interface DuvidaItem {
  id: string;
  usuario_id: string;
  trilha_slug: string;
  exercicio_slug: string;
  autor_nome: string;
  autor_avatar: string | null;
  titulo: string;
  pergunta: string;
  codigo_trecho: string | null;
  respostas: DuvidaResposta[];
  resolvida: boolean;
  data_cadastro: string;
}

function getAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createAdminClient(url, serviceKey);
}

function normalizeRespostas(raw: unknown): DuvidaResposta[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
    .map((item) => ({
      id: String(item.id ?? ""),
      autor_nome: String(item.autor_nome ?? "Aluno"),
      autor_avatar: typeof item.autor_avatar === "string" ? item.autor_avatar : null,
      texto: String(item.texto ?? ""),
      data: String(item.data ?? new Date().toISOString()),
    }));
}

export async function GET(req: NextRequest) {
  const trilha = req.nextUrl.searchParams.get("trilha")?.trim();
  const exercicio = req.nextUrl.searchParams.get("exercicio")?.trim();

  try {
    const client = getAdminClient() ?? (await createClient());
    let query = client
      .from("duvida_exercicio")
      .select(
        "id, usuario_id, trilha_slug, exercicio_slug, autor_nome, autor_avatar, titulo, pergunta, codigo_trecho, respostas, resolvida, data_cadastro"
      )
      .order("data_cadastro", { ascending: false })
      .limit(50);

    if (trilha) {
      query = query.eq("trilha_slug", trilha);
    }
    if (exercicio) {
      query = query.eq("exercicio_slug", exercicio);
    }

    const { data, error } = await query;
    if (error) {
      // Tabela ainda não criada ou erro de leitura: retorna lista vazia sem quebrar a UI
      return NextResponse.json({ duvidas: [] });
    }

    const duvidas: DuvidaItem[] = (data ?? []).map((row) => ({
      id: row.id,
      usuario_id: row.usuario_id,
      trilha_slug: row.trilha_slug,
      exercicio_slug: row.exercicio_slug,
      autor_nome: row.autor_nome,
      autor_avatar: row.autor_avatar ?? null,
      titulo: row.titulo,
      pergunta: row.pergunta,
      codigo_trecho: row.codigo_trecho ?? null,
      respostas: normalizeRespostas(row.respostas),
      resolvida: Boolean(row.resolvida),
      data_cadastro: row.data_cadastro,
    }));

    return NextResponse.json({ duvidas });
  } catch {
    return NextResponse.json({ duvidas: [] });
  }
}

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { error: "Autenticação necessária para publicar ou interagir nas dúvidas." },
      { status: 401 }
    );
  }

  let body: {
    acao?: "criar" | "responder" | "resolver";
    id?: string;
    trilha_slug?: string;
    exercicio_slug?: string;
    titulo?: string;
    pergunta?: string;
    codigo_trecho?: string | null;
    texto?: string;
    resolvida?: boolean;
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Corpo JSON inválido." }, { status: 400 });
  }

  const acao = body.acao;
  if (acao !== "criar" && acao !== "responder" && acao !== "resolver") {
    return NextResponse.json(
      { error: "Ação inválida. Use 'criar', 'responder' ou 'resolver'." },
      { status: 400 }
    );
  }

  const adminSupabase = getAdminClient();
  const perfilClient = adminSupabase ?? supabase;

  // Resolve dados do autor a partir do perfil ou metadados
  const { data: perfilRow } = await perfilClient
    .from("perfil")
    .select("nome_completo, github_usuario, avatar_url")
    .eq("id", user.id)
    .maybeSingle();

  const autorNome =
    perfilRow?.nome_completo ||
    perfilRow?.github_usuario ||
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.user_metadata?.user_name ||
    user.email?.split("@")[0] ||
    "Aluno";

  const autorAvatar: string | null =
    perfilRow?.avatar_url ?? user.user_metadata?.avatar_url ?? null;

  if (acao === "criar") {
    const trilhaSlug = body.trilha_slug?.trim();
    const exercicioSlug = body.exercicio_slug?.trim();
    const titulo = body.titulo?.trim();
    const pergunta = body.pergunta?.trim();
    const codigoTrecho = body.codigo_trecho?.trim() || null;

    if (!trilhaSlug || !exercicioSlug || !titulo || !pergunta) {
      return NextResponse.json(
        { error: "trilha_slug, exercicio_slug, titulo e pergunta são obrigatórios." },
        { status: 400 }
      );
    }

    if (titulo.length > 140 || pergunta.length > 4000 || (codigoTrecho && codigoTrecho.length > 8000)) {
      return NextResponse.json(
        { error: "O conteúdo excede o tamanho máximo permitido." },
        { status: 413 }
      );
    }

    // Garante existência do perfil para satisfazer FK usuario_id -> perfil(id)
    await perfilClient.from("perfil").upsert(
      {
        id: user.id,
        github_usuario: user.user_metadata?.user_name ?? null,
        nome_completo: autorNome,
        avatar_url: autorAvatar,
      },
      { onConflict: "id", ignoreDuplicates: true }
    );

    const { data, error } = await supabase
      .from("duvida_exercicio")
      .insert({
        usuario_id: user.id,
        trilha_slug: trilhaSlug,
        exercicio_slug: exercicioSlug,
        autor_nome: autorNome,
        autor_avatar: autorAvatar,
        titulo,
        pergunta,
        codigo_trecho: codigoTrecho,
        respostas: [],
        resolvida: false,
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(
      {
        duvida: {
          ...data,
          respostas: normalizeRespostas(data.respostas),
        },
      },
      { status: 201 }
    );
  }

  const duvidaId = body.id?.trim();
  if (!duvidaId) {
    return NextResponse.json({ error: "O campo 'id' da dúvida é obrigatório." }, { status: 400 });
  }

  if (acao === "responder") {
    const texto = body.texto?.trim();
    if (!texto) {
      return NextResponse.json({ error: "O texto da resposta é obrigatório." }, { status: 400 });
    }
    if (texto.length > 3000) {
      return NextResponse.json(
        { error: "A resposta excede o limite de 3000 caracteres." },
        { status: 413 }
      );
    }

    const { data: existente, error: fetchErr } = await supabase
      .from("duvida_exercicio")
      .select("id, respostas")
      .eq("id", duvidaId)
      .maybeSingle();

    if (fetchErr) {
      return NextResponse.json({ error: fetchErr.message }, { status: 500 });
    }
    if (!existente) {
      return NextResponse.json({ error: "Dúvida não encontrada." }, { status: 404 });
    }

    const novaResposta: DuvidaResposta = {
      id: crypto.randomUUID(),
      autor_nome: autorNome,
      autor_avatar: autorAvatar,
      texto,
      data: new Date().toISOString(),
    };

    const respostasAtualizadas = [...normalizeRespostas(existente.respostas), novaResposta];

    const writeClient = adminSupabase ?? supabase;
    const { data, error } = await writeClient
      .from("duvida_exercicio")
      .update({ respostas: respostasAtualizadas })
      .eq("id", duvidaId)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      duvida: {
        ...data,
        respostas: normalizeRespostas(data.respostas),
      },
      resposta: novaResposta,
    });
  }

  // acao === "resolver"
  const { data: existente, error: fetchErr } = await supabase
    .from("duvida_exercicio")
    .select("id, usuario_id, resolvida")
    .eq("id", duvidaId)
    .maybeSingle();

  if (fetchErr) {
    return NextResponse.json({ error: fetchErr.message }, { status: 500 });
  }
  if (!existente) {
    return NextResponse.json({ error: "Dúvida não encontrada." }, { status: 404 });
  }
  if (existente.usuario_id !== user.id) {
    return NextResponse.json(
      { error: "Apenas o autor da dúvida pode alterar o status de resolução." },
      { status: 403 }
    );
  }

  const novoEstado =
    typeof body.resolvida === "boolean" ? body.resolvida : !Boolean(existente.resolvida);

  const { data, error } = await supabase
    .from("duvida_exercicio")
    .update({ resolvida: novoEstado })
    .eq("id", duvidaId)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    duvida: {
      ...data,
      respostas: normalizeRespostas(data.respostas),
    },
  });
}
