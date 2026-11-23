import Link from "next/link";
import { notFound } from "next/navigation";
import { getExerciseDetail, getTrack, getTrackExercises } from "@/lib/tracks";
import { CodePlayground } from "@/components/CodePlayground";
import { QuizCard } from "@/components/QuizCard";
import { CommunitySolutions } from "@/components/CommunitySolutions";
import { MarkdownDoc } from "@/components/MarkdownDoc";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default async function ExercisePage({
  params,
}: {
  params: Promise<{ slug: string; exercicio: string }>;
}) {
  const { slug, exercicio } = await params;
  const track = getTrack(slug);
  const detail = getExerciseDetail(slug, exercicio);

  if (!track || !detail) notFound();

  const allExercises = getTrackExercises(slug);
  const currentIdx = allExercises.findIndex((e) => e.slug === exercicio);
  const prevEx = currentIdx > 0 ? allExercises[currentIdx - 1] : null;
  const nextEx = currentIdx >= 0 && currentIdx < allExercises.length - 1 ? allExercises[currentIdx + 1] : null;

  return (
    <main className="flex h-screen flex-col">
      <header className="flex items-center justify-between border-b border-zinc-800 px-6 py-3">
        <div className="flex items-center gap-4">
          <Link
            href={`/trilha/${track.slug}`}
            className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {track.title}
          </Link>
          <span className="text-sm font-semibold text-white">{detail.title}</span>
        </div>

        <div className="flex items-center gap-2">
          {prevEx && (
            <Link
              href={`/trilha/${track.slug}/${prevEx.slug}`}
              className="inline-flex items-center gap-1 rounded-md border border-zinc-800 px-2.5 py-1 text-xs text-zinc-300 hover:bg-zinc-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Anterior
            </Link>
          )}
          {nextEx && (
            <Link
              href={`/trilha/${track.slug}/${nextEx.slug}`}
              className="inline-flex items-center gap-1 rounded-md bg-indigo-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-indigo-500"
            >
              Próximo
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </header>

      <div className="grid flex-1 gap-4 overflow-hidden p-4 lg:grid-cols-2">
        <div className="flex flex-col gap-4 overflow-y-auto pr-2">
          <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-5">
            <MarkdownDoc content={detail.readme} />
          </div>
          <QuizCard
            question={detail.quiz.question}
            options={detail.quiz.options}
            correctIndex={detail.quiz.correctIndex}
            trilhaSlug={track.slug}
            exercicioSlug={detail.slug}
          />
          <CommunitySolutions
            trilhaSlug={track.slug}
            exercicioSlug={detail.slug}
          />
        </div>

        <CodePlayground
          language={track.language}
          starterCode={detail.starterCode}
          starterCss={detail.starterCss}
          starterJs={detail.starterJs}
        />
      </div>
    </main>
  );
}
