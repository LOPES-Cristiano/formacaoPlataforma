import { NextRequest, NextResponse } from "next/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";
import { createClient as createServerSupabase } from "@/lib/supabase/server";
import { getExerciseDetail, getTrack } from "@/lib/tracks";

export async function GET(req: NextRequest) {
  const trilha = req.nextUrl.searchParams.get("trilha");
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  try {
    const client =
      url && serviceKey ? createAdminClient(url, serviceKey) : await createServerSupabase();

    let query = client
      .from("progresso_exercicio")
      .select(
        "id, trilha_slug, exercicio_slug, codigo_enviado, tentativas, data_conclusao, perfil:usuario_id(github_usuario, nome_completo, avatar_url, xp)"
      )
      .eq("situacao", "concluido")
      .not("codigo_enviado", "is", null)
      .order("data_conclusao", { ascending: false })
      .limit(30);

    if (trilha && trilha !== "todas") {
      query = query.eq("trilha_slug", trilha);
    }

    const { data, error } = await query;
    if (error) {
      return NextResponse.json({ solucoes: [] });
    }

    const solucoes = (data ?? []).map((item) => {
      const trackMeta = getTrack(item.trilha_slug);
      const exDetail = getExerciseDetail(item.trilha_slug, item.exercicio_slug);
      const perfilRaw = Array.isArray(item.perfil) ? item.perfil[0] : item.perfil;
      return {
        id: item.id,
        trilha_slug: item.trilha_slug,
        trilha_titulo: trackMeta?.title ?? item.trilha_slug,
        linguagem: trackMeta?.language ?? "javascript",
        exercicio_slug: item.exercicio_slug,
        exercicio_titulo: exDetail?.title ?? item.exercicio_slug.toUpperCase(),
        codigo_enviado: item.codigo_enviado ?? "",
        tentativas: item.tentativas ?? 1,
        data_conclusao: item.data_conclusao,
        autor: {
          nome:
            perfilRaw?.nome_completo ||
            perfilRaw?.github_usuario ||
            "Aluno Formação Dev",
          github_usuario: perfilRaw?.github_usuario ?? null,
          avatar_url: perfilRaw?.avatar_url ?? null,
          xp: perfilRaw?.xp ?? 0,
        },
      };
    });

    return NextResponse.json({ solucoes });
  } catch {
    return NextResponse.json({ solucoes: [] });
  }
}
