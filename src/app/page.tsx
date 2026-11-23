import { TRACKS } from "@/lib/tracks";
import { Code2 } from "lucide-react";
import { TracksGrid } from "@/components/TracksGrid";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs text-indigo-400">
          <Code2 className="h-3.5 w-3.5" />
          Trilhas 100% Guiadas
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white">
          Formação Dev
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-400">
          Escolha sua trilha e siga o passo a passo. Sem vídeos longos: teoria direta ao ponto,
          prática no navegador e integração com o repositório GitHub.
        </p>
      </header>

      <TracksGrid tracks={TRACKS} />
    </main>
  );
}
