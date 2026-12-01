import { projects } from "@/content/projects";
import { principles } from "@/content/principles";
import type { Project, WorkIndustry, WorkStatus } from "./types";
import { visible, type SiteMode, siteMode } from "./visibility";

/** Approved work first (featured, then newest), then candidates. */
export function getProjects(mode: SiteMode = siteMode()): Project[] {
  const rank = (p: Project) => (p.approval === "approved" ? 0 : 2) + (p.featured ? 0 : 1);
  return visible(projects, mode).sort((a, b) => rank(a) - rank(b) || b.year - a.year);
}

export function getProject(slug: string, mode: SiteMode = siteMode()): Project | undefined {
  return getProjects(mode).find((p) => p.slug === slug);
}

export function getPrinciples(mode: SiteMode = siteMode()) {
  return visible(principles, mode);
}

export interface ProjectFilter {
  status?: WorkStatus | "all";
  industry?: WorkIndustry | "all";
}

export function filterProjects(list: Project[], f: ProjectFilter): Project[] {
  return list.filter(
    (p) => (!f.status || f.status === "all" || p.status === f.status) && (!f.industry || f.industry === "all" || p.industry === f.industry),
  );
}

/** Headings of sections not yet documented, so pages can list them honestly. */
export function undocumentedSections(p: Project): (keyof Project["sections"])[] {
  return (Object.keys(p.sections) as (keyof Project["sections"])[]).filter((k) => p.sections[k] === null);
}
