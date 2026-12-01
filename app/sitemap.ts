import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/content";
import { getWriting } from "@/lib/writing";
import { absoluteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about", "/work", "/ventures", "/writing", "/principles", "/contact", "/media", "/privacy"];
  const writing = getWriting();
  return [
    ...pages.map((p) => ({ url: absoluteUrl(p), changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...getProjects().map((p) => ({ url: absoluteUrl(`/work/${p.slug}`), changeFrequency: "monthly" as const, priority: 0.6 })),
    // Link-only entries canonicalise to the original platform, so only site-native articles are listed.
    ...writing.filter((w) => !w.canonical).map((w) => ({ url: absoluteUrl(`/writing/${w.slug}`), lastModified: w.date, priority: 0.6 })),
    ...[...new Set(writing.map((w) => w.category))].map((c) => ({ url: absoluteUrl(`/writing/category/${c}`), priority: 0.4 })),
  ];
}
