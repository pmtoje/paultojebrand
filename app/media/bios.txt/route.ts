import { bio } from "@/content/bio";
import { site, socialProfiles } from "@/content/site";
import { absoluteUrl } from "@/lib/site-url";

export const dynamic = "force-static";

const wordCount = (s: string) => s.split(/\s+/).filter(Boolean).length;

export function GET() {
  const extended = bio.extended.join("\n\n");
  const text = [
    `${site.name.toUpperCase()} — BIOGRAPHIES`,
    `Source: ${absoluteUrl("/media")}`,
    "",
    `SHORT (${wordCount(bio.short)} words)`,
    bio.short,
    "",
    `MEDIA (${wordCount(bio.media)} words)`,
    bio.media,
    "",
    `EXTENDED (${wordCount(extended)} words)`,
    extended,
    "",
    "VERIFIED PROFILES",
    ...socialProfiles.map((s) => `${s.platform}: ${s.url}`),
    `Website: ${absoluteUrl("/")}`,
    "",
  ].join("\n");
  return new Response(text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": 'attachment; filename="paul-toje-biographies.txt"',
    },
  });
}
