import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

// Share images are prerendered at build time; the renderer needs WOFF/TTF, not WOFF2.
const frauncesDir = path.join(/* turbopackIgnore: true */ process.cwd(), "node_modules/@fontsource/fraunces/files");
const font = (file: string) => fs.readFileSync(path.join(frauncesDir, file));

export const ogSize = { width: 1200, height: 630 };

/** Branded 1200×630 share image: eyebrow, title, and the site's system line. */
export function ogImage({ eyebrow, title }: { eyebrow: string; title: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#10291f", color: "#f4efe4", padding: 72, fontFamily: "Fraunces" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 22, letterSpacing: 5, textTransform: "uppercase", color: "#dcc08a" }}>
          <div style={{ width: 56, height: 2, background: "#dcc08a" }} />
          {eyebrow}
        </div>
        <div style={{ fontSize: title.length > 48 ? 70 : 88, lineHeight: 1.02, letterSpacing: -2, maxWidth: 1040, fontWeight: 300 }}>{title}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 34 }}>{site.name}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
            <div style={{ width: 12, height: 12, borderRadius: 12, background: "#a07a38" }} />
            <div style={{ width: 220, height: 2, background: "#a07a38" }} />
            <div style={{ width: 12, height: 12, borderRadius: 12, background: "#c0603b" }} />
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Fraunces", data: font("fraunces-latin-300-normal.woff"), weight: 300, style: "normal" },
        { name: "Fraunces", data: font("fraunces-latin-400-normal.woff"), weight: 400, style: "normal" },
      ],
    },
  );
}
