import type { Perspective } from "./types";

const escapeXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/**
 * Atom 1.0 feed for Perspectives. Native articles carry their full HTML;
 * link-only entries point at the original platform, matching their canonical URL.
 */
export function buildAtomFeed({
  entries,
  siteUrl,
  author,
  title,
  subtitle,
}: {
  entries: Perspective[];
  siteUrl: string;
  author: string;
  title: string;
  subtitle: string;
}): string {
  const feedUrl = `${siteUrl}/feed.xml`;
  const updated = entries.length ? `${entries[0]!.date}T00:00:00Z` : "1970-01-01T00:00:00Z";

  const items = entries.map((e) => {
    const local = `${siteUrl}/perspectives/${e.slug}`;
    const href = e.canonical?.url ?? local;
    const content = e.html
      ? `\n    <content type="html">${escapeXml(e.html)}</content>`
      : "";
    return `  <entry>
    <title>${escapeXml(e.title)}</title>
    <id>${escapeXml(local)}</id>
    <link rel="alternate" href="${escapeXml(href)}"/>
    <published>${e.date}T00:00:00Z</published>
    <updated>${e.updated ?? e.date}T00:00:00Z</updated>
    <summary>${escapeXml(e.summary)}</summary>${content}
${e.tags.map((t) => `    <category term="${escapeXml(t)}"/>`).join("\n")}
  </entry>`;
  });

  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">
  <title>${escapeXml(title)}</title>
  <subtitle>${escapeXml(subtitle)}</subtitle>
  <id>${escapeXml(`${siteUrl}/perspectives`)}</id>
  <link rel="self" type="application/atom+xml" href="${escapeXml(feedUrl)}"/>
  <link rel="alternate" type="text/html" href="${escapeXml(`${siteUrl}/perspectives`)}"/>
  <updated>${updated}</updated>
  <author><name>${escapeXml(author)}</name><uri>${escapeXml(siteUrl)}</uri></author>
${items.join("\n")}
</feed>
`;
}
