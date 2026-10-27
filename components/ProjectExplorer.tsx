"use client";

import { useMemo } from "react";
import { replaceQuery, useQueryString } from "@/lib/use-query-string";
import type { Project, ProjectCategory, ProjectStatus } from "@/lib/types";
import { categoryLabels, statusLabels } from "@/content/projects";
import { filterProjects, type ProjectFilter } from "@/lib/content";
import { ProjectCard } from "./ProjectCard";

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

  const selectCls = "mt-1 block min-h-11 w-full border border-rule bg-surface px-3 text-base text-ink";

  return (
    <div>
      <form aria-label="Filter projects" className="mb-10 grid gap-4 border-y border-rule py-6 sm:grid-cols-4" onSubmit={(e) => e.preventDefault()}>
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
            className="min-h-11 w-full border border-forest px-4 text-sm font-semibold text-forest transition-colors enabled:hover:bg-forest enabled:hover:text-on-forest disabled:cursor-not-allowed disabled:opacity-60"
          >
            Clear filters
          </button>
        </div>
      </form>

      <p role="status" aria-live="polite" className="mb-6 text-sm text-ink-muted">
        Showing {results.length} of {projects.length} {projects.length === 1 ? "project" : "projects"}
      </p>

      {results.length > 0 ? (
        <ul className="grid gap-6 md:grid-cols-2">
          {results.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} headingLevel="h2" />
            </li>
          ))}
        </ul>
      ) : (
        <p className="border border-dashed border-rule p-8 text-center text-ink-muted">No projects match these filters.</p>
      )}
    </div>
  );
}
