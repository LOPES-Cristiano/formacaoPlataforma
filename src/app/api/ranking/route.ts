import { NextResponse } from "next/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";
import { createClient as createServerSupabase } from "@/lib/supabase/server";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  try {
    const client =
      url && serviceKey ? createAdminClient(url, serviceKey) : await createServerSupabase();

    const { data: perfis, error } = await client
      .from("perfil")
      .select("id, github_usuario, nome_completo, avatar_url, xp, data_cadastro")
      .order("xp", { ascending: false })
      .order("data_cadastro", { ascending: true })
      .limit(50);

    if (error) {
      return NextResponse.json({ ranking: [] });
    }

    const ids = (perfis ?? []).map((p) => p.id);
    const contagemPorUsuario = new Map<string, number>();

    if (ids.length > 0) {
      const { data: concluidos } = await client
        .from("progresso_exercicio")
        .select("usuario_id")
        .in("usuario_id", ids)
        .eq("situacao", "concluido");

      for (const row of concluidos ?? []) {
        contagemPorUsuario.set(
          row.usuario_id,
          (contagemPorUsuario.get(row.usuario_id) ?? 0) + 1
        );
      }
    }

    const ranking = (perfis ?? []).map((p, idx) => ({
      posicao: idx + 1,
      id: p.id,
      nome: p.nome_completo || p.github_usuario || "Aluno Formação Dev",
      github_usuario: p.github_usuario,
      avatar_url: p.avatar_url,
      xp: p.xp ?? 0,
      exercicios_concluidos: contagemPorUsuario.get(p.id) ?? 0,
    }));

    return NextResponse.json({ ranking });
  } catch {
    return NextResponse.json({ ranking: [] });
  }
}
