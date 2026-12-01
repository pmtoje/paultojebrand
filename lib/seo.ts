import type { Metadata } from "next";
import { site, socialProfiles } from "@/content/site";
import { absoluteUrl, SITE_URL } from "./site-url";
import { siteMode } from "./visibility";

/** Feed discovery link. Repeated in every page's `alternates`, because a page's `alternates` replaces the root one. */
const feedTypes = { "application/atom+xml": [{ url: "/feed.xml", title: `${site.name} — Perspectives` }] };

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
  title: { default: `${site.name} — Banking, technology and product`, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: SITE_URL }],
  creator: site.name,
  alternates: { canonical: "/", types: feedTypes },
  // Preview deployments must never be indexed.
  robots: siteMode() === "production" ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false, email: false, address: false },
};

const personId = `${SITE_URL}/#person`;

/** Only verified facts and confirmed profiles. No invented credentials, awards or affiliations. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: site.name,
    url: SITE_URL,
    description: site.description,
    nationality: { "@type": "Country", name: site.country },
    jobTitle: "Technical Product Manager, Strategy & Innovation",
    worksFor: { "@type": "Organization", name: "The Alternative Bank" },
    knowsAbout: ["Digital banking", "Agency banking", "Financial inclusion", "Non-interest banking", "Payments", "Credit innovation", "Product strategy", "Cooperative governance", "Fintech"],
    sameAs: socialProfiles.map((s) => s.url),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: site.name,
    description: site.description,
    inLanguage: "en-NG",
    publisher: { "@id": personId },
  };
}

export function profilePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl("/about"),
    name: `About ${site.name}`,
    mainEntity: personJsonLd(),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: absoluteUrl(item.path) })),
  };
}
