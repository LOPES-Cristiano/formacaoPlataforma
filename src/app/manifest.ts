import type { MetadataRoute } from "next";
import { DEFAULT_DESCRIPTION, SITE_LANGUAGE, SITE_NAME, SITE_SHORT_NAME } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — Trilhas Práticas de Programação`,
    short_name: SITE_SHORT_NAME,
    description: DEFAULT_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#0e1014",
    theme_color: "#2563eb",
    lang: SITE_LANGUAGE,
    categories: ["education", "developer tools"],
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
