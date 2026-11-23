import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getExerciseDetail,
  getTrack,
  getTrackExercises,
  TRACKS,
} from "@/lib/tracks";
import { ExerciseWorkspace } from "@/components/ExerciseWorkspace";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildLearningResourceJsonLd,
  buildPageMetadata,
  extractPlainTextFromMarkdown,
} from "@/lib/seo";

export function generateStaticParams() {
  return TRACKS.flatMap((track) =>
    getTrackExercises(track.slug).map((ex) => ({
      slug: track.slug,
      exercicio: ex.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; exercicio: string }>;
}): Promise<Metadata> {
  const { slug, exercicio } = await params;
  const track = getTrack(slug);
  const detail = getExerciseDetail(slug, exercicio);

  if (!track || !detail) {
    return buildPageMetadata({
      title: "Exercício não encontrado",
      description: "O exercício solicitado não foi encontrado na Formação Dev.",
      path: `/trilha/${slug}/${exercicio}`,
      noIndex: true,
    });
  }

  const cleanPurpose = detail.practicalContext?.purpose
    ? extractPlainTextFromMarkdown(detail.practicalContext.purpose, 155)
    : "";
  const description =
    cleanPurpose ||
    extractPlainTextFromMarkdown(detail.readme, 155) ||
    `Pratique ${detail.title} na trilha ${track.title} (${detail.topic.title}) com editor interativo no navegador.`;

  return buildPageMetadata({
    title: `${detail.title} — ${track.title}`,
    description,
    path: `/trilha/${track.slug}/${detail.slug}`,
    type: "article",
    ogImage: `/trilha/${track.slug}/opengraph-image`,
    keywords: [
      detail.title,
      detail.topic.title,
      track.title,
      `exercício ${track.title}`,
      "exercício de programação online",
    ],
  });
}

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
    <>
      <JsonLd
        data={[
          buildLearningResourceJsonLd(track, detail),
          buildBreadcrumbJsonLd([
            { name: "Início", path: "/" },
            { name: `Trilha ${track.title}`, path: `/trilha/${track.slug}` },
            {
              name: detail.title,
              path: `/trilha/${track.slug}/${detail.slug}`,
            },
          ]),
        ]}
      />
      <ExerciseWorkspace
        track={track}
        detail={detail}
        allExercises={allExercises}
        prevEx={prevEx}
        nextEx={nextEx}
      />
    </>
  );
}
