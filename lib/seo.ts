import type { Metadata } from "next";
import { site, socialProfiles } from "@/content/site";
import { absoluteUrl, SITE_URL } from "./site-url";
import { siteMode } from "./visibility";

/** Feed discovery link. Repeated in every page's `alternates`, because a page's `alternates` replaces the root one. */
const feedTypes = { "application/atom+xml": [{ url: "/feed.xml", title: `${site.name} — Writing` }] };

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  canonical,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
  /** Override for content first published elsewhere. */
  canonical?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: canonical ?? path, types: feedTypes },
    openGraph: { title, description, url: path, type, siteName: site.name, locale: site.locale },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${site.name} — ${site.positioning}`, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: SITE_URL }],
  creator: site.name,
  // Preview deployments must never be indexed.
  robots: siteMode() === "production" ? { index: true, follow: true } : { index: false, follow: false },
  alternates: { types: feedTypes },
  formatDetection: { telephone: false, email: false, address: false },
};

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: SITE_URL,
    description: site.description,
    nationality: { "@type": "Country", name: site.country },
    knowsAbout: ["Agency banking", "Financial inclusion", "Non-interest banking", "Business process design", "Cooperative governance", "Software systems"],
    sameAs: socialProfiles.map((s) => s.url),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: absoluteUrl(item.path) })),
  };
}
