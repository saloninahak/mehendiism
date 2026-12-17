import { ImageResponse } from "next/og";

export const alt = "Mehendiism: The Exhibition. Henna, hung like art.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share card: a maroon wall, one lit frame, the line. */
export default function OG() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 90px",
        background: "radial-gradient(ellipse at 70% 45%, #6b2a30 0%, #3a0f14 55%, #1a100d 100%)",
        color: "#f6efe3",
        fontFamily: "Georgia, serif",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 22, letterSpacing: 6, color: "#c9ab6a", fontFamily: "sans-serif" }}>
          MEHENDIISM · THE EXHIBITION
        </div>
        <div style={{ fontSize: 92, lineHeight: 1, marginTop: 28 }}>Henna, hung</div>
        <div style={{ fontSize: 92, lineHeight: 1, fontStyle: "italic", color: "#d9bf86" }}>like art.</div>
      </div>
      <div
        style={{
          width: 300,
          height: 380,
          display: "flex",
          padding: 14,
          background: "#2a1410",
          boxShadow: "0 40px 60px rgba(0,0,0,0.6)",
        }}
      >
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: "#f5ede0" }}>
          <div style={{ width: 160, height: 160, borderRadius: 999, border: "3px solid #5c1a22", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 90, height: 90, borderRadius: 999, border: "2px solid #5c1a22", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 22, height: 22, borderRadius: 999, background: "#5c1a22" }} />
            </div>
          </div>
        </div>
      </div>
    </div>,
    size,
  );
}
