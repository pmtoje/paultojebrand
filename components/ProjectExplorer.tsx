"use client";

import { useMemo } from "react";
import { replaceQuery, useQueryString } from "@/lib/use-query-string";
import type { Project, ProjectCategory, ProjectStatus } from "@/lib/types";
import { categoryLabels, statusLabels } from "@/content/projects";
import { filterProjects, type ProjectFilter } from "@/lib/content";
import Link from "next/link";
import { ProjectCover } from "./ProjectCover";
import { PendingBadge } from "./PendingBadge";

type FilterState = { category: ProjectCategory | "all"; status: ProjectStatus | "all"; year: number | "all" };
const initial: FilterState = { category: "all", status: "all", year: "all" };

function fromQuery(search: string, projects: Project[]): FilterState {
  const q = new URLSearchParams(search);
  const cat = q.get("category");
  const st = q.get("status");
  const yr = Number(q.get("year"));
  return {
    category: cat && cat in categoryLabels ? (cat as ProjectCategory) : "all",
    status: st && st in statusLabels ? (st as ProjectStatus) : "all",
    year: projects.some((p) => p.year === yr) ? yr : "all",
  };
}

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  // Filters live in the URL so a filtered view can be shared.
  const search = useQueryString();
  const f = useMemo(() => fromQuery(search, projects), [search, projects]);

  const update = (next: Partial<FilterState>) => {
    const merged = { ...f, ...next };
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(merged)) if (v !== "all") q.set(k, String(v));
    replaceQuery(q);
  };

  const categories = useMemo(() => [...new Set(projects.map((p) => p.category))], [projects]);
  const statuses = useMemo(() => [...new Set(projects.map((p) => p.status))], [projects]);
  const years = useMemo(() => [...new Set(projects.map((p) => p.year))].sort((a, b) => b - a), [projects]);
  const results = filterProjects(projects, f as ProjectFilter);
  const active = f.category !== "all" || f.status !== "all" || f.year !== "all";

  const selectCls = "mt-2 block min-h-12 w-full rounded-sm border border-rule bg-ivory px-3 text-base text-ink";

  return (
    <div>
      <form aria-label="Filter projects" className="mb-8 grid gap-4 rounded-sm bg-paper p-6 sm:grid-cols-4" onSubmit={(e) => e.preventDefault()}>
        <label className="text-sm font-medium">
          Category
          <select className={selectCls} value={f.category} onChange={(e) => update({ category: e.target.value as FilterState["category"] })}>
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {categoryLabels[c]}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium">
          Status
          <select className={selectCls} value={f.status} onChange={(e) => update({ status: e.target.value as FilterState["status"] })}>
            <option value="all">All statuses</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {statusLabels[s]}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium">
          Year
          <select
            className={selectCls}
            value={String(f.year)}
            onChange={(e) => update({ year: e.target.value === "all" ? "all" : Number(e.target.value) })}
          >
            <option value="all">All years</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>
        <div className="flex items-end">
          <button
            type="button"
            onClick={() => update(initial)}
            disabled={!active}
            className="min-h-12 w-full rounded-full border border-forest-700 px-4 text-sm font-semibold text-forest-700 transition-colors enabled:hover:bg-forest-700 enabled:hover:text-ivory disabled:cursor-not-allowed disabled:opacity-60"
          >
            Clear filters
          </button>
        </div>
      </form>

      <p role="status" aria-live="polite" className="mb-14 text-sm text-ink-soft">
        Showing {results.length} of {projects.length} {projects.length === 1 ? "project" : "projects"}
      </p>

      {results.length > 0 ? (
        <ul className="space-y-20 lg:space-y-28">
          {results.map((p, i) => (
            <li key={p.slug}>
              <article className="group relative grid items-center gap-10 lg:grid-cols-12">
                <div className={`aspect-[4/3] overflow-hidden lg:col-span-7 ${i % 2 ? "lg:order-2 lg:col-start-6" : ""}`}>
                  <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.02]">
                    <ProjectCover project={p} compact />
                  </div>
                </div>
                <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1 lg:col-start-1" : ""}`}>
                  <p className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold-ink">
                    <span>{categoryLabels[p.category]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{p.period}</span>
                    <PendingBadge approval={p.approval} />
                  </p>
                  <h2 className="headline mt-5 text-[length:var(--text-h3)] lg:text-5xl">
                    <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0">
                      <span className="link-underline">{p.title}</span>
                    </Link>
                  </h2>
                  <p className="lead mt-5 text-ink-soft">{p.tagline}</p>
                  <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-rule pt-6 text-sm">
                    <div>
                      <dt className="text-ink-soft">Paul&apos;s role</dt>
                      <dd className="mt-1 font-semibold">{p.role}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-soft">Status</dt>
                      <dd className="mt-1 font-semibold">{statusLabels[p.status]}</dd>
                    </div>
                  </dl>
                  <p className="mt-8 font-semibold text-forest-700" aria-hidden="true">
                    Read the case study <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <p className="border border-dashed border-rule p-10 text-center text-ink-soft">No projects match these filters.</p>
      )}
    </div>
  );
}
