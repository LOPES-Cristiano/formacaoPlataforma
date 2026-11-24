import { NextRequest, NextResponse } from "next/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { computeStudyStreak } from "@/lib/gamification";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function getAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createAdminClient(url, serviceKey);
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ usuario: string }> }
) {
  const { usuario } = await context.params;
  const decoded = decodeURIComponent(usuario ?? "").trim();

  if (!decoded || decoded.toLowerCase() === "local") {
    return NextResponse.json(
      { error: "Perfil remoto não solicitado.", perfil: null },
      { status: 404 }
    );
  }

  try {
    const client = getAdminClient() ?? (await createClient());

    // Busca perfil por UUID ou por github_usuario (case-insensitive)
    let perfilRow: {
      id: string;
      github_usuario: string | null;
      nome_completo: string | null;
      avatar_url: string | null;
      xp: number;
    } | null = null;

    if (UUID_REGEX.test(decoded)) {
      const { data } = await client
        .from("perfil")
        .select("id, github_usuario, nome_completo, avatar_url, xp")
        .eq("id", decoded)
        .maybeSingle();
      perfilRow = data;
    }

    if (!perfilRow) {
      const { data } = await client
        .from("perfil")
        .select("id, github_usuario, nome_completo, avatar_url, xp")
        .ilike("github_usuario", decoded)
        .maybeSingle();
      perfilRow = data;
    }

    if (!perfilRow) {
      return NextResponse.json(
        { error: "Desenvolvedor não encontrado.", perfil: null },
        { status: 404 }
      );
    }

    // Busca progresso, certificados e projetos em paralelo (tabelas opcionais falham graciosamente)
    const [progRes, certRes, projRes] = await Promise.all([
      client
        .from("progresso_exercicio")
        .select("trilha_slug, exercicio_slug, situacao, data_conclusao")
        .eq("usuario_id", perfilRow.id)
        .eq("situacao", "concluido")
        .order("data_conclusao", { ascending: false }),
      Promise.resolve(
        client
          .from("certificado")
          .select(
            "id, codigo, trilha_slug, nome_aluno, nota_pct, acertos, total_questoes, carga_horaria, data_emissao"
          )
          .eq("usuario_id", perfilRow.id)
          .order("data_emissao", { ascending: false })
      ).catch(() => ({ data: null, error: true })),
      Promise.resolve(
        client
          .from("projeto_entrega")
          .select(
            "id, trilha_slug, missao_id, titulo, repo_url, demo_url, resumo, data_entrega"
          )
          .eq("usuario_id", perfilRow.id)
          .order("data_entrega", { ascending: false })
      ).catch(() => ({ data: null, error: true })),
    ]);

    const progresso = progRes.error ? [] : (progRes.data ?? []);
    const certificados = certRes.error ? [] : (certRes.data ?? []);
    const projetos = projRes.error ? [] : (projRes.data ?? []);

    const porTrilha: Record<string, number> = {};
    for (const row of progresso) {
      porTrilha[row.trilha_slug] = (porTrilha[row.trilha_slug] ?? 0) + 1;
    }

    const streak = computeStudyStreak(progresso);

    return NextResponse.json({
      perfil: perfilRow,
      progresso,
      certificados,
      projetos,
      stats: {
        totalConcluidos: progresso.length,
        porTrilha,
        streak,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Não foi possível carregar o portfólio.", perfil: null },
      { status: 500 }
    );
  }
}
