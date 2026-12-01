import type { Perspective, PerspectiveCategory, PerspectiveKind, PublishState } from "./types";

/** Client-safe helpers (no filesystem access). */
export const perspectiveCategories: Record<PerspectiveCategory, string> = {
  "banking-and-fintech": "Banking & fintech",
  "credit-and-capital": "Credit & capital",
  "product-strategy": "Product strategy",
  "financial-inclusion": "Financial inclusion",
  leadership: "Leadership",
  entrepreneurship: "Entrepreneurship",
  "technology-and-society": "Technology & society",
};

export const perspectiveKinds: Record<PerspectiveKind, string> = {
  essay: "Essay",
  linkedin: "LinkedIn perspective",
  "x-thread": "Thread on X",
  medium: "Medium essay",
  "research-note": "Research note",
  reflection: "Reflection",
  analysis: "Industry analysis",
};

export const publishStateLabels: Record<PublishState, string> = {
  draft: "Draft",
  review: "In review",
  scheduled: "Scheduled",
  published: "Published",
};

/** Same category first, then shared tags, then most recent. */
export function relatedPerspectives(entry: Perspective, all: Perspective[], limit = 3): Perspective[] {
  const score = (e: Perspective) => (e.category === entry.category ? 10 : 0) + e.tags.filter((t) => entry.tags.includes(t)).length;
  return all
    .filter((e) => e.slug !== entry.slug)
    .sort((a, b) => score(b) - score(a) || b.date.localeCompare(a.date))
    .slice(0, limit);
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
