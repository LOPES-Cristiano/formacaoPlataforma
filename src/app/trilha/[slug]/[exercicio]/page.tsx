import { notFound } from "next/navigation";
import { getExerciseDetail, getTrack, getTrackExercises } from "@/lib/tracks";
import { ExerciseWorkspace } from "@/components/ExerciseWorkspace";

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
  const nextEx =
    currentIdx >= 0 && currentIdx < allExercises.length - 1
      ? allExercises[currentIdx + 1]
      : null;

  return (
    <ExerciseWorkspace
      track={track}
      detail={detail}
      allExercises={allExercises}
      prevEx={prevEx}
      nextEx={nextEx}
    />
  );
}
