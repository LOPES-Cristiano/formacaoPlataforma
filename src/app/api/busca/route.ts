import { NextResponse } from "next/server";
import { TRACKS, getTrackExercises } from "@/lib/tracks";
import { CHEATSHEETS } from "@/lib/cheatsheets-data";
import { SYSTEM_DESIGN_LESSONS } from "@/lib/system-design-lessons";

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

  const cola = CHEATSHEETS.map((c) => ({
    id: c.id,
    track: c.track,
    category: c.category,
    title: c.title,
    summary: c.summary,
    href: `/cola`,
  }));

  const conceitos = Object.values(SYSTEM_DESIGN_LESSONS).flatMap((lesson) =>
    lesson.steps.map((step, idx) => ({
      id: `${lesson.exSlug}-step-${idx}`,
      label: step.shortLabel,
      lessonTitle: lesson.title,
      beat: step.beat,
      href: `/trilha/system-design/${lesson.exSlug}`,
    }))
  );

  return NextResponse.json({ trilhas, exercicios, cola, conceitos });
}
