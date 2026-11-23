import Link from "next/link";
import { TRACKS } from "@/lib/tracks";
import { ArrowRight, Code2 } from "lucide-react";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs text-emerald-400">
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

      <section className="grid gap-4 sm:grid-cols-2">
        {TRACKS.map((track) => (
          <Link
            key={track.slug}
            href={`/trilha/${track.slug}`}
            className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-emerald-500/50 hover:bg-zinc-900"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-300">
                {track.badge}
              </span>
              <ArrowRight className="h-4 w-4 text-zinc-500 transition group-hover:translate-x-1 group-hover:text-emerald-400" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-white">{track.title}</h2>
            <p className="mt-1 text-sm text-zinc-400">{track.description}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
