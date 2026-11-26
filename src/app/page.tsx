import { TRACKS } from "@/lib/tracks";
import { IsoHome } from "@/components/iso/IsoHome";
import { JsonLd } from "@/components/JsonLd";
import { buildTracksItemListJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <main className="flex w-full flex-1 flex-col">
      <JsonLd data={buildTracksItemListJsonLd(TRACKS)} />
      <IsoHome tracks={TRACKS} />
    </main>
  );
}
