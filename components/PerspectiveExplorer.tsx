"use client";

import Link from "next/link";
import { useMemo } from "react";
import { replaceQuery, useQueryString } from "@/lib/use-query-string";
import { formatDate, perspectiveCategories, perspectiveKinds, publishStateLabels } from "@/lib/perspectives-meta";
import type { Perspective, PerspectiveCategory } from "@/lib/types";

/** Search and category filter. State lives in the URL so filtered views can be shared. */
export function PerspectiveExplorer({ entries }: { entries: Perspective[] }) {
  const search = useQueryString();
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const q = params.get("q") ?? "";
  const catParam = params.get("category");
  const category = catParam && catParam in perspectiveCategories ? (catParam as PerspectiveCategory) : "all";

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(search);
    if (value && value !== "all") next.set(key, value);
    else next.delete(key);
    replaceQuery(next);
  };

  const used = useMemo(() => [...new Set(entries.map((e) => e.category))], [entries]);
  const needle = q.trim().toLowerCase();
  const results = entries.filter(
    (e) =>
      (category === "all" || e.category === category) &&
      (!needle || [e.title, e.summary, ...e.tags, perspectiveCategories[e.category]].join(" ").toLowerCase().includes(needle)),
  );

  return (
    <div>
      <form role="search" aria-label="Perspectives search" onSubmit={(e) => e.preventDefault()} className="grid gap-6 border-y border-ink py-6 md:grid-cols-12 md:items-end">
        <label className="md:col-span-7">
          <span className="label text-ink-soft">Search perspectives</span>
          <input
            type="search"
            value={q}
            onChange={(e) => set("q", e.target.value)}
            placeholder="Credit, agency banking, cooperatives…"
            className="mt-2 block min-h-12 w-full border-0 border-b border-rule bg-transparent px-0 font-serif text-2xl placeholder:text-muted focus:border-ink focus:outline-none focus-visible:outline-none"
          />
        </label>
        <label className="md:col-span-4 md:col-start-9">
          <span className="label text-ink-soft">Category</span>
          <select value={category} onChange={(e) => set("category", e.target.value)} className="mt-2 block min-h-12 w-full border border-rule bg-canvas px-3 text-base text-ink">
            <option value="all">All categories</option>
            {used.map((c) => (
              <option key={c} value={c}>
                {perspectiveCategories[c]}
              </option>
            ))}
          </select>
        </label>
      </form>

      <p role="status" aria-live="polite" className="caption mt-6">
        {results.length} {results.length === 1 ? "piece" : "pieces"}
      </p>

      {results.length === 0 ? (
        <div className="py-16">
          <p className="headline text-3xl">Nothing matches that search.</p>
          <button type="button" onClick={() => replaceQuery(new URLSearchParams())} className="arrow-link mt-6">
            Clear filters
          </button>
        </div>
      ) : (
        <ol className="mt-4">
          {results.map((e) => (
            <li key={e.slug} className="border-b border-rule">
              <article className="grid gap-x-10 gap-y-3 py-8 md:grid-cols-12">
                <p className="caption md:col-span-2">
                  <time dateTime={e.date}>{formatDate(e.date)}</time>
                </p>
                <div className="md:col-span-7">
                  <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className="label text-bronze-ink">{perspectiveCategories[e.category]}</span>
                    {e.approval === "pending" && (
                      <span className="bg-pending-bg px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-pending-ink">
                        {publishStateLabels[e.state]} · Awaiting confirmation
                      </span>
                    )}
                  </p>
                  <h2 className="headline mt-3 text-[clamp(1.6rem,1.3rem+1vw,2.25rem)]">
                    <Link href={`/perspectives/${e.slug}`} className="hover:underline hover:decoration-1 hover:underline-offset-4">
                      {e.title}
                    </Link>
                  </h2>
                  <p className="mt-3 max-w-2xl text-ink-soft">{e.summary}</p>
                </div>
                <p className="caption md:col-span-3 md:text-right">
                  {e.canonical ? `${perspectiveKinds[e.kind]} · links to ${e.canonical.platform}` : `${perspectiveKinds[e.kind]}${e.readingMinutes ? ` · ${e.readingMinutes} min read` : ""}`}
                </p>
              </article>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
