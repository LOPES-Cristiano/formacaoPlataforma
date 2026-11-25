import { TrackBrandIcon } from "@/components/tech/TrackBrandIcon";
import type { TrackMeta } from "@/lib/tracks";

/** Faixa infinita com as tecnologias ensinadas (decorativa: o texto ja existe nos cards de trilhas). */
export function TechMarquee({ tracks }: { tracks: TrackMeta[] }) {
  const items = [...tracks, ...tracks];

  return (
    <div className="marquee py-1" aria-hidden="true">
      <div className="marquee-track">
        {items.map((track, i) => (
          <span
            key={`${track.slug}-${i}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-2 text-xs font-semibold text-foreground/85 backdrop-blur"
          >
            <TrackBrandIcon slug={track.slug} className="h-4 w-4" />
            {track.title.replace(/^Etapa 0 — /, "")}
          </span>
        ))}
      </div>
    </div>
  );
}
