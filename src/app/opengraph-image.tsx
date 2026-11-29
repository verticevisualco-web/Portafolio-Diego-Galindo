import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = profile.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Colores de src/styles/tokens.css (ImageResponse no lee CSS custom properties). */
const BG = "#0C0C0E";
const FG = "#F4F1EA";
const MUTED = "#9E9A93";
const ACCENT = "#C6A972";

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
          padding: 80,
          background: BG,
          color: FG,
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: 6, textTransform: "uppercase", color: MUTED }}>{profile.title}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 104, lineHeight: 0.95, fontFamily: "serif" }}>
            <span>{profile.nameLines[0]}</span>
            <span>{profile.nameLines[1]}</span>
          </div>
          <div style={{ width: 120, height: 2, background: ACCENT, marginTop: 40 }} />
          <div style={{ fontSize: 32, color: MUTED, marginTop: 32 }}>{profile.manifesto}</div>
        </div>
      </div>
    ),
    size,
  );
}
