"use client";

import { useState } from "react";
import type { WritingCategory, WritingEntry } from "@/lib/types";
import { WritingCard } from "./WritingCard";

export function WritingExplorer({ entries, categories }: { entries: WritingEntry[]; categories: Record<WritingCategory, string> }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<WritingCategory | "all">("all");

  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = entries.filter((e) => {
    if (category !== "all" && e.category !== category) return false;
    const haystack = [e.title, e.summary, ...e.tags, categories[e.category]].join(" ").toLowerCase();
    return terms.every((t) => haystack.includes(t));
  });
  const used = [...new Set(entries.map((e) => e.category))];

  return (
    <div>
      <div className="mb-8 grid gap-4 sm:grid-cols-3" role="search">
        <label className="text-sm font-medium sm:col-span-2">
          Search writing
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Title, topic or tag"
            className="mt-1 block min-h-11 w-full border border-rule bg-surface px-3 text-base text-ink placeholder:text-ink-muted"
          />
        </label>
        <label className="text-sm font-medium">
          Category
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as WritingCategory | "all")}
            className="mt-1 block min-h-11 w-full border border-rule bg-surface px-3 text-base text-ink"
          >
            <option value="all">All categories</option>
            {used.map((c) => (
              <option key={c} value={c}>
                {categories[c]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p role="status" aria-live="polite" className="mb-2 text-sm text-ink-muted">
        {results.length} {results.length === 1 ? "piece" : "pieces"}
      </p>
      {results.length ? (
        <ul>
          {results.map((e) => (
            <li key={e.slug}>
              <WritingCard entry={e} headingLevel="h2" />
            </li>
          ))}
        </ul>
      ) : (
        <p className="border border-dashed border-rule p-8 text-center text-ink-muted">Nothing matches that search.</p>
      )}
    </div>
  );
}
