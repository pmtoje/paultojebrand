import { bio, wordCount } from "@/content/bio";
import { fields, site, socialProfiles, speakingTopics } from "@/content/site";
import { absoluteUrl } from "@/lib/site-url";

export const dynamic = "force-static";

/** Plain-text media kit: approved biographies, topics and verified profiles only. */
export function GET() {
  const extended = bio.extended.join("\n\n");
  const text = [
    `${site.name.toUpperCase()} — MEDIA KIT`,
    `Source: ${absoluteUrl("/speaking")}`,
    "",
    `BIOGRAPHY, ABOUT 50 WORDS (${wordCount(bio.short)})`,
    bio.short,
    "",
    `BIOGRAPHY, ABOUT 100 WORDS (${wordCount(bio.medium)})`,
    bio.medium,
    "",
    `BIOGRAPHY, ABOUT 250 WORDS (${wordCount(extended)})`,
    extended,
    "",
    "TOPICS AVAILABLE FOR DISCUSSION",
    ...speakingTopics.map((t) => `- ${t.title}: ${t.body}`),
    "",
    "FIELDS",
    fields.join(", "),
    "",
    "VERIFIED PROFILES",
    ...socialProfiles.map((s) => `${s.platform}: ${s.url}`),
    `Website: ${absoluteUrl("/")}`,
    `Enquiries: ${absoluteUrl("/contact")}`,
    "",
  ].join("\n");
  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Content-Disposition": 'attachment; filename="paul-toje-media-kit.txt"' },
  });
}
