import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ notificacoes: [] });
    }

    const { data, error } = await supabase
      .from("notificacao")
      .select("id, titulo, descricao, tipo, href, lida, data_cadastro")
      .eq("usuario_id", user.id)
      .order("data_cadastro", { ascending: false })
      .limit(30);

    if (error) {
      // Tabela pode ainda não existir no banco remoto; degrada silenciosamente
      return NextResponse.json({ notificacoes: [] });
    }

    return NextResponse.json({ notificacoes: data ?? [] });
  } catch {
    return NextResponse.json({ notificacoes: [] });
  }
}

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ ok: false }, { status: 401 });
    }

    const body = (await req.json()) as {
      acao?: "marcar_lida" | "marcar_todas_lidas" | "excluir" | "criar";
      id?: string;
      titulo?: string;
      descricao?: string;
      tipo?: "default" | "info" | "success" | "warning" | "danger";
      href?: string;
    };

    if (body.acao === "marcar_lida" && body.id) {
      await supabase
        .from("notificacao")
        .update({ lida: true })
        .eq("id", body.id)
        .eq("usuario_id", user.id);
      return NextResponse.json({ ok: true });
    }

    if (body.acao === "marcar_todas_lidas") {
      await supabase
        .from("notificacao")
        .update({ lida: true })
        .eq("usuario_id", user.id)
        .eq("lida", false);
      return NextResponse.json({ ok: true });
    }

    if (body.acao === "excluir" && body.id) {
      await supabase
        .from("notificacao")
        .delete()
        .eq("id", body.id)
        .eq("usuario_id", user.id);
      return NextResponse.json({ ok: true });
    }

    if (body.acao === "criar" && body.titulo) {
      const { data } = await supabase
        .from("notificacao")
        .insert({
          usuario_id: user.id,
          titulo: body.titulo,
          descricao: body.descricao ?? null,
          tipo: body.tipo ?? "info",
          href: body.href ?? null,
        })
        .select()
        .maybeSingle();

      return NextResponse.json({ ok: true, notificacao: data });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false });
  }
}
