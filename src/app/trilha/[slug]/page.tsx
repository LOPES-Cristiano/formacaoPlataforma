import Link from "next/link";
import { notFound } from "next/navigation";
import { getTrack, getTrackExercises } from "@/lib/tracks";
import { createClient } from "@/lib/supabase/server";
import { ArrowLeft, CheckCircle2, ChevronRight } from "lucide-react";

export default async function TrackPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const track = getTrack(slug);
  if (!track) notFound();

  const exercises = getTrackExercises(slug);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const concluidos = new Set<string>();
  if (user) {
    const { data } = await supabase
      .from("progresso_exercicio")
      .select("exercicio_slug")
      .eq("usuario_id", user.id)
      .eq("trilha_slug", slug)
      .eq("situacao", "concluido");
    for (const row of data ?? []) {
      concluidos.add(row.exercicio_slug);
    }
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Voltar para trilhas
      </Link>

      <header className="mt-6 mb-8">
        <h1 className="text-2xl font-bold text-white">{track.title}</h1>
        <p className="mt-1 text-sm text-zinc-400">{track.description}</p>
      </header>

      <div className="space-y-2">
        {exercises.map((ex, idx) => (
          <Link
            key={ex.slug}
            href={`/trilha/${track.slug}/${ex.slug}`}
            className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/40 px-4 py-3 transition hover:border-indigo-500/50 hover:bg-zinc-900"
          >
            <div className="flex items-center gap-3">
              {concluidos.has(ex.slug) ? (
                <CheckCircle2 className="h-5 w-5 text-indigo-400 shrink-0" />
              ) : (
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-800 text-xs font-semibold text-zinc-300">
                  {idx + 1}
                </span>
              )}
              <span className="text-sm font-medium text-zinc-100">{ex.title}</span>
            </div>
            <ChevronRight className="h-4 w-4 text-zinc-500" />
          </Link>
        ))}
      </div>
    </main>
  );
}
