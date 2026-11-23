import { ImageResponse } from "next/og";
import { TRACKS } from "@/lib/track-meta";

export const alt = "Trilha Prática — Formação Dev";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function TrackOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const track = TRACKS.find((t) => t.slug === slug);

  const title = track?.title ?? "Trilhas Práticas";
  const description =
    track?.description ??
    "Aprenda programação escrevendo código real direto no navegador.";
  const badge = track?.badge ?? "195+ exercícios";
  const langLabel =
    track?.language === "java"
      ? "Java 25"
      : track?.language === "javascript"
        ? "Node.js"
        : track?.language === "bash"
          ? "Bash / Linux"
          : "HTML5 / CSS3 / JS";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0e1014",
          backgroundImage:
            "radial-gradient(circle at 82% 20%, rgba(59, 130, 246, 0.24), transparent 45%), radial-gradient(circle at 12% 88%, rgba(35, 134, 54, 0.14), transparent 40%)",
          padding: "56px 64px",
          color: "#e6e8ec",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                fontWeight: 800,
                color: "#ffffff",
              }}
            >
              {"</>"}
            </div>
            <span style={{ fontSize: 26, fontWeight: 800, color: "#ffffff" }}>
              Formação Dev
            </span>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <div
              style={{
                display: "flex",
                padding: "10px 18px",
                borderRadius: 999,
                border: "1px solid rgba(147, 197, 253, 0.28)",
                backgroundColor: "rgba(59, 130, 246, 0.12)",
                color: "#93c5fd",
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              {badge}
            </div>
            <div
              style={{
                display: "flex",
                padding: "10px 18px",
                borderRadius: 999,
                border: "1px solid #232833",
                backgroundColor: "#161a22",
                color: "#e6e8ec",
                fontSize: 18,
                fontWeight: 600,
              }}
            >
              {langLabel}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 980 }}>
          <span
            style={{
              fontSize: 20,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#93c5fd",
            }}
          >
            Trilha Prática
          </span>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 26, lineHeight: 1.4, color: "#949ba8" }}>
            {description}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #232833",
            paddingTop: 24,
            fontSize: 18,
            color: "#949ba8",
          }}
        >
          <span>Execução instantânea no navegador · Quizzes · XP · 100% gratuito</span>
          <span style={{ color: "#93c5fd", fontWeight: 700 }}>trilha/{slug}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
