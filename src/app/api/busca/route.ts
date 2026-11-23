import { NextResponse } from "next/server";
import { TRACKS, getTrackExercises } from "@/lib/tracks";

export async function GET() {
  const trilhas = TRACKS.map((t) => ({
    slug: t.slug,
    title: t.title,
    description: t.description,
    badge: t.badge,
    language: t.language,
  }));

  const exercicios = TRACKS.flatMap((t) => {
    const items = getTrackExercises(t.slug);
    return items.map((ex, index) => ({
      id: `${t.slug}:${ex.slug}`,
      trackSlug: t.slug,
      trackTitle: t.title,
      topicTitle: ex.topic.title,
      slug: ex.slug,
      number: index + 1,
      title: ex.title,
      href: `/trilha/${t.slug}/${ex.slug}`,
    }));
  });

  return NextResponse.json({ trilhas, exercicios });
}
