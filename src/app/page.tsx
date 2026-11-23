import { TRACKS } from "@/lib/tracks";
import { TracksGrid } from "@/components/TracksGrid";
import { JsonLd } from "@/components/JsonLd";
import { buildTracksItemListJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <main className="mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <JsonLd data={buildTracksItemListJsonLd(TRACKS)} />
      <TracksGrid tracks={TRACKS} />
    </main>
  );
}
