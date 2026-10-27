import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}: ${site.positioning}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#1f3a2e", color: "#f7f3ea", padding: 80 }}>
        <div style={{ fontSize: 24, letterSpacing: 6, textTransform: "uppercase", color: "#d1b47a" }}>{site.eyebrow}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, lineHeight: 1 }}>{site.name}</div>
          <div style={{ marginTop: 28, fontSize: 44, fontStyle: "italic", opacity: 0.92 }}>{site.positioning}</div>
        </div>
        <div style={{ width: 120, height: 3, background: "#a8874a" }} />
      </div>
    ),
    size,
  );
}
