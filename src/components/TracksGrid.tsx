"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { TrackMeta } from "@/lib/tracks";

export function TracksGrid({ tracks }: { tracks: TrackMeta[] }) {
  return (
    <section className="grid gap-4 sm:grid-cols-2">
      {tracks.map((track, i) => (
        <motion.div
          key={track.slug}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: i * 0.08, ease: "easeOut" }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.985 }}
        >
          <Link
            href={`/trilha/${track.slug}`}
            className="group block h-full rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-indigo-500/50 hover:bg-zinc-900 hover:shadow-lg hover:shadow-indigo-500/5"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-300">
                {track.badge}
              </span>
              <ArrowRight className="h-4 w-4 text-zinc-500 transition group-hover:translate-x-1 group-hover:text-indigo-400" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-white">{track.title}</h2>
            <p className="mt-1 text-sm text-zinc-400">{track.description}</p>
          </Link>
        </motion.div>
      ))}
    </section>
  );
}
