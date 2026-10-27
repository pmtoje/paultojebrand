import type { WritingCategory, WritingEntry } from "./types";

/** Client-safe writing helpers (no filesystem access). */
export const writingCategories: Record<WritingCategory, string> = {
  "innovation-and-development": "Innovation & development",
  "institutions-and-organisations": "Institutions & organisations",
  "financial-inclusion": "Financial inclusion",
  "technology-and-systems": "Technology & systems",
};

/** Same category first, then shared tags, then most recent. */
export function relatedWriting(entry: WritingEntry, all: WritingEntry[], limit = 3): WritingEntry[] {
  const score = (e: WritingEntry) =>
    (e.category === entry.category ? 10 : 0) + e.tags.filter((t) => entry.tags.includes(t)).length;
  return all
    .filter((e) => e.slug !== entry.slug)
    .sort((a, b) => score(b) - score(a) || b.date.localeCompare(a.date))
    .slice(0, limit);
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
