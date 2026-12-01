import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

// Share images are prerendered at build time; the renderer needs WOFF/TTF, not WOFF2.
const fontDir = path.join(/* turbopackIgnore: true */ process.cwd(), "node_modules/@fontsource/newsreader/files");
const font = (file: string) => fs.readFileSync(path.join(fontDir, file));

export const ogSize = { width: 1200, height: 630 };

/** Branded 1200×630 share image: folio, title, wordmark and monogram on forest. */
export function ogImage({ eyebrow, title }: { eyebrow: string; title: string }) {
  const bronze = "#d4bf98";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#203d32", color: "#f5f2eb", padding: "64px 72px", fontFamily: "Newsreader" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 20, letterSpacing: 4, textTransform: "uppercase", color: bronze }}>
          <div style={{ width: 48, height: 1, background: bronze }} />
          {eyebrow}
        </div>
        <div style={{ fontSize: title.length > 60 ? 64 : title.length > 40 ? 76 : 92, lineHeight: 1.04, letterSpacing: -2, maxWidth: 1040, fontWeight: 300 }}>{title}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(245,242,235,0.2)", paddingTop: 28 }}>
          <div style={{ fontSize: 26, letterSpacing: 6, textTransform: "uppercase" }}>{site.name}</div>
          <svg width="56" height="56" viewBox="0 0 40 40">
            <g fill="none" stroke={bronze} strokeWidth="1.6">
              <path d="M7 7.5H27M7 7.5V10.5M27 7.5V10.5M17 7.5V33M17 14.5H25.5a6.75 6.75 0 0 1 0 13.5H17M12.5 33H21.5" />
            </g>
          </svg>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Newsreader", data: font("newsreader-latin-300-normal.woff"), weight: 300, style: "normal" },
        { name: "Newsreader", data: font("newsreader-latin-400-normal.woff"), weight: 400, style: "normal" },
      ],
    },
  );
}
