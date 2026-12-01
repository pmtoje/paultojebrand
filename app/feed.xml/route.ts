import { site } from "@/content/site";
import { buildAtomFeed } from "@/lib/feed";
import { SITE_URL } from "@/lib/site-url";
import { getWriting } from "@/lib/writing";

export const dynamic = "force-static";

export function GET() {
  const xml = buildAtomFeed({
    entries: getWriting(),
    siteUrl: SITE_URL,
    author: site.name,
    title: `${site.name} — Writing`,
    subtitle: "Essays on innovation, institutions, financial inclusion and systems in Nigeria.",
  });
  return new Response(xml, { headers: { "Content-Type": "application/atom+xml; charset=utf-8" } });
}
