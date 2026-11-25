import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getTrack,
  getTrackExercises,
  TRACKS,
  TRACK_TOPICS,
} from "@/lib/tracks";
import { getModuleLesson } from "@/lib/module-lessons";
import { buildPageMetadata } from "@/lib/seo";
import { ModuleLessonReader } from "@/components/ModuleLessonReader";

export function generateStaticParams() {
  return TRACKS.flatMap((track) =>
    (TRACK_TOPICS[track.slug] ?? []).map((topic) => ({
      slug: track.slug,
      topicId: topic.id,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; topicId: string }>;
}): Promise<Metadata> {
  const { slug, topicId } = await params;
  const track = getTrack(slug);

  if (!track) {
    return buildPageMetadata({
      title: "Módulo não encontrado",
      description: "A aula introdutória do módulo solicitado não foi encontrada.",
      path: `/trilha/${slug}/modulo/${topicId}`,
      noIndex: true,
    });
  }

  const lesson = getModuleLesson(track.slug, topicId);
  if (!lesson) {
    return buildPageMetadata({
      title: "Módulo não encontrado",
      description: "A aula introdutória do módulo solicitado não foi encontrada.",
      path: `/trilha/${track.slug}/modulo/${topicId}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${lesson.title} — Aula em Cards (${track.title})`,
    description: `${lesson.subtitle}. Aula interativa em cards com visualizações animadas antes dos exercícios de ${track.title}.`,
    path: `/trilha/${track.slug}/modulo/${lesson.topicId}`,
  });
}

export default async function ModuleLessonPage({
  params,
}: {
  params: Promise<{ slug: string; topicId: string }>;
}) {
  const { slug, topicId } = await params;
  const track = getTrack(slug);
  if (!track) notFound();

  const topics = TRACK_TOPICS[track.slug] ?? [];
  const topic = topics.find((t) => t.id === topicId);
  if (!topic) notFound();

  const lesson = getModuleLesson(track.slug, topic.id);
  if (!lesson) notFound();

  const exercises = getTrackExercises(track.slug);
  const moduleExercises = exercises.filter((ex) => ex.topic.id === topic.id);
  const firstExercise = moduleExercises[0] ?? exercises[0] ?? null;

  const firstExerciseHref = firstExercise
    ? `/trilha/${track.slug}/${firstExercise.slug}`
    : `/trilha/${track.slug}`;

  const firstExerciseLabel = firstExercise
    ? `Exercício ${String(firstExercise.number).padStart(2, "0")}`
    : track.title;

  return (
    <ModuleLessonReader
      track={track}
      lesson={lesson}
      allTopics={topics}
      moduleExercises={moduleExercises}
      firstExerciseHref={firstExerciseHref}
      firstExerciseLabel={firstExerciseLabel}
    />
  );
}
