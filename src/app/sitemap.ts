import type { MetadataRoute } from "next";
import { getTrackExercises, TRACKS } from "@/lib/tracks";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: absoluteUrl("/roadmap"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/diagnostico"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/lab"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/desafios"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/cola"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/playground"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/ranking"),
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/comunidade"),
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.7,
    },
  ];

  const trackRoutes: MetadataRoute.Sitemap = TRACKS.map((track) => ({
    url: absoluteUrl(`/trilha/${track.slug}`),
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const exerciseRoutes: MetadataRoute.Sitemap = TRACKS.flatMap((track) =>
    getTrackExercises(track.slug).map((ex) => ({
      url: absoluteUrl(`/trilha/${track.slug}/${ex.slug}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    }))
  );

  return [...staticRoutes, ...trackRoutes, ...exerciseRoutes];
}
