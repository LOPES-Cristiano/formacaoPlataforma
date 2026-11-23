import { notFound } from "next/navigation";
import { getTrack, getTrackExercises } from "@/lib/tracks";
import { TrackExerciseList } from "@/components/TrackExerciseList";

export default async function TrackPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const track = getTrack(slug);
  if (!track) notFound();

  const exercises = getTrackExercises(slug);

  return <TrackExerciseList track={track} exercises={exercises} />;
}
