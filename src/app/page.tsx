import { TRACKS } from "@/lib/tracks";
import { TracksGrid } from "@/components/TracksGrid";

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <TracksGrid tracks={TRACKS} />
    </main>
  );
}
