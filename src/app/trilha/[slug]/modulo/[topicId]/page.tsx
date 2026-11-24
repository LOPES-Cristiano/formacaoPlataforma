import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getTrack,
  getTrackExercises,
  TRACKS,
  TRACK_TOPICS,
} from "@/lib/tracks";
import { getModuleSlideDeck } from "@/lib/module-slides";
import { buildPageMetadata } from "@/lib/seo";
import { ModuleSlidesPlayer } from "@/components/ModuleSlidesPlayer";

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
      description: "A introdução do módulo solicitada não foi encontrada.",
      path: `/trilha/${slug}/modulo/${topicId}`,
      noIndex: true,
    });
  }

  const deck = getModuleSlideDeck(track.slug, topicId);
  if (!deck) {
    return buildPageMetadata({
      title: "Módulo não encontrado",
      description: "A introdução do módulo solicitada não foi encontrada.",
      path: `/trilha/${track.slug}/modulo/${topicId}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${deck.title} — Slides (${track.title})`,
    description: `${deck.subtitle}. Introdução rápida em 5 slides antes dos exercícios de ${track.title}.`,
    path: `/trilha/${track.slug}/modulo/${deck.topicId}`,
  });
}

export default async function ModuleSlidesPage({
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

  const deck = getModuleSlideDeck(track.slug, topic.id);
  if (!deck) notFound();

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
    <ModuleSlidesPlayer
      track={track}
      deck={deck}
      firstExerciseHref={firstExerciseHref}
      firstExerciseLabel={firstExerciseLabel}
      moduleExercises={moduleExercises}
    />
  );
}
