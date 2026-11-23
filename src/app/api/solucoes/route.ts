import { NextRequest, NextResponse } from "next/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";

export async function GET(req: NextRequest) {
  const trilha = req.nextUrl.searchParams.get("trilha");
  const exercicio = req.nextUrl.searchParams.get("exercicio");

  if (!trilha || !exercicio) {
    return NextResponse.json(
      { error: "trilha e exercicio são obrigatórios." },
      { status: 400 }
    );
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    return NextResponse.json({ solucoes: [] });
  }

  const admin = createAdminClient(url, serviceKey);
  const { data, error } = await admin
    .from("progresso_exercicio")
    .select(
      "id, codigo_enviado, data_conclusao, perfil:usuario_id(github_usuario, nome_completo, avatar_url)"
    )
    .eq("trilha_slug", trilha)
    .eq("exercicio_slug", exercicio)
    .eq("situacao", "concluido")
    .not("codigo_enviado", "is", null)
    .order("data_conclusao", { ascending: false })
    .limit(20);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ solucoes: data ?? [] });
}
