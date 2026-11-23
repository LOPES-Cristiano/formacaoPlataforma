import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(145deg, #2563eb 0%, #1e40af 100%)",
          borderRadius: 40,
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 74,
            fontWeight: 800,
            letterSpacing: "-0.05em",
            lineHeight: 1,
          }}
        >
          {"</>"}
        </div>
        <div
          style={{
            marginTop: 10,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.08em",
            opacity: 0.9,
          }}
        >
          DEV
        </div>
      </div>
    ),
    { ...size }
  );
}
