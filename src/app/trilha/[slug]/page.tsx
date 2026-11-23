import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTrack, getTrackExercises, TRACKS } from "@/lib/tracks";
import { TrackExerciseList } from "@/components/TrackExerciseList";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildCourseJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export function generateStaticParams() {
  return TRACKS.map((track) => ({ slug: track.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const track = getTrack(slug);

  if (!track) {
    return buildPageMetadata({
      title: "Trilha não encontrada",
      description: "A trilha solicitada não foi encontrada na Formação Dev.",
      path: `/trilha/${slug}`,
      noIndex: true,
    });
  }

  const exercises = getTrackExercises(slug);
  const count = exercises.length || track.badge;

  return buildPageMetadata({
    title: `Trilha ${track.title} (${track.badge})`,
    description: `${track.description} Pratique com ${count} exercícios interativos de ${track.title} direto no navegador, quizzes e sistema de XP.`,
    path: `/trilha/${track.slug}`,
    ogImage: `/trilha/${track.slug}/opengraph-image`,
    keywords: [
      `trilha ${track.title}`,
      `exercícios de ${track.title}`,
      `aprender ${track.title}`,
      track.language,
      "programação na prática",
    ],
  });
}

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
    <>
      <JsonLd
        data={[
          buildCourseJsonLd(track, exercises),
          buildBreadcrumbJsonLd([
            { name: "Início", path: "/" },
            { name: `Trilha ${track.title}`, path: `/trilha/${track.slug}` },
          ]),
        ]}
      />
      <TrackExerciseList track={track} exercises={exercises} />
    </>
  );
}
