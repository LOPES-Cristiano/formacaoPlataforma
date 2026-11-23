import { TRACKS } from "@/lib/tracks";
import { TracksGrid } from "@/components/TracksGrid";

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-6 sm:py-10">
      <TracksGrid tracks={TRACKS} />
    </main>
  );
}
