import Link from "next/link";
import { notFound } from "next/navigation";
import { getTrack, getTrackExercises } from "@/lib/tracks";
import { ArrowLeft, ChevronRight } from "lucide-react";

export default async function TrackPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const track = getTrack(slug);
  if (!track) notFound();

  const exercises = getTrackExercises(slug);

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
            className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/40 px-4 py-3 transition hover:border-emerald-500/50 hover:bg-zinc-900"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-800 text-xs font-semibold text-zinc-300">
                {idx + 1}
              </span>
              <span className="text-sm font-medium text-zinc-100">{ex.title}</span>
            </div>
            <ChevronRight className="h-4 w-4 text-zinc-500" />
          </Link>
        ))}
      </div>
    </main>
  );
}
