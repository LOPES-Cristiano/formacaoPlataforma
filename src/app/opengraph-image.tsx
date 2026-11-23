import { ImageResponse } from "next/og";

export const alt = "Formação Dev — Trilhas Práticas de Programação no Navegador";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const TRACK_PILLS = [
  "Java 25",
  "JavaScript",
  "HTML5 & CSS3",
  "Web Completo",
  "Linux & Bash",
  "DevOps",
  "Segurança",
];

export default function OpenGraphImage() {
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
            "radial-gradient(circle at 85% 15%, rgba(59, 130, 246, 0.22), transparent 45%), radial-gradient(circle at 10% 90%, rgba(37, 99, 235, 0.14), transparent 40%)",
          padding: "56px 64px",
          color: "#e6e8ec",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Brand Row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                fontWeight: 800,
                color: "#ffffff",
              }}
            >
              {"</>"}
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 28, fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em" }}>
                Formação Dev
              </span>
              <span style={{ fontSize: 16, color: "#949ba8" }}>
                Plataforma prática e gratuita
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 18px",
              borderRadius: 999,
              border: "1px solid rgba(147, 197, 253, 0.28)",
              backgroundColor: "rgba(59, 130, 246, 0.12)",
              color: "#93c5fd",
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            195+ Exercícios no Navegador
          </div>
        </div>

        {/* Main Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 980 }}>
          <div
            style={{
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            Aprenda programação escrevendo código de verdade.
          </div>
          <div style={{ fontSize: 24, lineHeight: 1.4, color: "#949ba8" }}>
            Trilhas guiadas com execução instantânea, quizzes interativos, sistema de XP e soluções da comunidade.
          </div>
        </div>

        {/* Bottom Track Pills */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {TRACK_PILLS.map((pill) => (
            <div
              key={pill}
              style={{
                display: "flex",
                padding: "10px 18px",
                borderRadius: 12,
                backgroundColor: "#161a22",
                border: "1px solid #232833",
                color: "#e6e8ec",
                fontSize: 18,
                fontWeight: 600,
              }}
            >
              {pill}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
