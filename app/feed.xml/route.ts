import { site } from "@/content/site";
import { buildAtomFeed } from "@/lib/feed";
import { SITE_URL } from "@/lib/site-url";
import { getPerspectives } from "@/lib/perspectives";

export const dynamic = "force-static";

export function GET() {
  const xml = buildAtomFeed({
    entries: getPerspectives(),
    siteUrl: SITE_URL,
    author: site.name,
    title: `${site.name} — Perspectives`,
    subtitle: "Essays and notes on banking, fintech, credit, product strategy and institutions in Africa.",
  });
  return new Response(xml, { headers: { "Content-Type": "application/atom+xml; charset=utf-8" } });
}
