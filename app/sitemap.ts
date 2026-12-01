import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/content";
import { getPerspectives } from "@/lib/perspectives";
import { absoluteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about", "/work", "/perspectives", "/impact", "/beyond-the-work", "/speaking", "/contact", "/privacy"];
  const perspectives = getPerspectives();
  return [
    ...pages.map((p) => ({ url: absoluteUrl(p), changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...getProjects().map((p) => ({ url: absoluteUrl(`/work/${p.slug}`), changeFrequency: "monthly" as const, priority: 0.6 })),
    // Link-only entries canonicalise to the original platform, so only site-native articles are listed.
    ...perspectives.filter((w) => !w.canonical).map((w) => ({ url: absoluteUrl(`/perspectives/${w.slug}`), lastModified: w.updated ?? w.date, priority: 0.6 })),
    ...[...new Set(perspectives.map((w) => w.category))].map((c) => ({ url: absoluteUrl(`/perspectives/category/${c}`), priority: 0.4 })),
  ];
}
