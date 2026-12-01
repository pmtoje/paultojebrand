"use client";

import Link from "next/link";
import { useMemo, type ReactNode } from "react";
import { replaceQuery, useQueryString } from "@/lib/use-query-string";
import { statusLabels } from "@/content/projects";
import { filterProjects } from "@/lib/content";
import type { Project, WorkIndustry, WorkStatus } from "@/lib/types";
import { PendingBadge } from "./PendingBadge";
import { StatusTag } from "./ui";

/** Covers are rendered on the server (they read the photo manifest) and passed in by slug. */
export function ProjectExplorer({ projects, covers }: { projects: Project[]; covers: Record<string, ReactNode> }) {
  // Filters live in the URL so a filtered view can be shared.
  const search = useQueryString();
  const q = useMemo(() => new URLSearchParams(search), [search]);
  const statuses = useMemo(() => [...new Set(projects.map((p) => p.status))], [projects]);
  const industries = useMemo(() => [...new Set(projects.map((p) => p.industry))].sort(), [projects]);
  const st = q.get("status");
  const ind = q.get("industry");
  const status: WorkStatus | "all" = st && statuses.includes(st as WorkStatus) ? (st as WorkStatus) : "all";
  const industry: WorkIndustry | "all" = ind && industries.includes(ind as WorkIndustry) ? (ind as WorkIndustry) : "all";

  const update = (key: "status" | "industry", value: string) => {
    const next = new URLSearchParams(search);
    if (value === "all") next.delete(key);
    else next.set(key, value);
    replaceQuery(next);
  };

  const results = filterProjects(projects, { status, industry });
  const active = status !== "all" || industry !== "all";
  const select = "mt-2 block min-h-12 w-full border border-rule bg-canvas px-3 text-base text-ink";

  return (
    <div>
      <form aria-label="Filter work" onSubmit={(e) => e.preventDefault()} className="grid gap-6 border-y border-ink py-6 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
        <label className="lg:col-span-4">
          <span className="label text-ink-soft">Status</span>
          <select className={select} value={status} onChange={(e) => update("status", e.target.value)}>
            <option value="all">Every status</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {statusLabels[s]}
              </option>
            ))}
          </select>
        </label>
        <label className="lg:col-span-4">
          <span className="label text-ink-soft">Industry</span>
          <select className={select} value={industry} onChange={(e) => update("industry", e.target.value)}>
            <option value="all">Every industry</option>
            {industries.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </label>
        <div className="flex items-center gap-6 lg:col-span-4 lg:justify-end">
          <p role="status" aria-live="polite" className="caption">
            {results.length} {results.length === 1 ? "entry" : "entries"}
          </p>
          {active && (
            <button type="button" onClick={() => replaceQuery(new URLSearchParams())} className="arrow-link text-sm">
              Clear filters
            </button>
          )}
        </div>
      </form>

      {results.length === 0 ? (
        <p className="headline py-16 text-3xl">No work matches those filters.</p>
      ) : (
        <ol>
          {results.map((p, i) => (
            <li key={p.slug} className="border-b border-rule">
              <article className="grid gap-8 py-10 md:grid-cols-12 md:gap-10 lg:py-14">
                <Link href={`/work/${p.slug}`} tabIndex={-1} aria-hidden="true" className={`block aspect-[4/3] overflow-hidden md:col-span-5 ${i % 2 ? "md:order-2 md:col-start-8" : ""}`}>
                  {covers[p.slug]}
                </Link>
                <div className={`md:col-span-6 ${i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-7"}`}>
                  <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    <span className="font-serif text-lg italic text-bronze-ink">{String(i + 1).padStart(2, "0")}</span>
                    <StatusTag status={p.status} className="text-ink-soft" />
                    <PendingBadge approval={p.approval} />
                  </p>
                  <h2 className="headline mt-5 text-[clamp(1.75rem,1.4rem+1.4vw,2.75rem)]">
                    <Link href={`/work/${p.slug}`} className="hover:underline hover:decoration-1 hover:underline-offset-4">
                      {p.title}
                    </Link>
                  </h2>
                  <p className="mt-4 max-w-xl text-ink-soft">{p.summary}</p>
                  <dl className="mt-6 grid max-w-xl grid-cols-2 gap-4 text-[0.9375rem]">
                    <div>
                      <dt className="label text-ink-soft">Period</dt>
                      <dd className="mt-1">{p.period}</dd>
                    </div>
                    <div>
                      <dt className="label text-ink-soft">Industry</dt>
                      <dd className="mt-1">{p.industry}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
