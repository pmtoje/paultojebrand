import { projects } from "@/content/projects";
import { ventures } from "@/content/ventures";
import { principles } from "@/content/principles";
import type { Project, ProjectCategory, ProjectStatus } from "./types";
import { visible, type SiteMode, siteMode } from "./visibility";

export function getProjects(mode: SiteMode = siteMode()): Project[] {
  return visible(projects, mode).sort((a, b) => b.year - a.year);
}

export function getProject(slug: string, mode: SiteMode = siteMode()): Project | undefined {
  return getProjects(mode).find((p) => p.slug === slug);
}

export function getVentures(mode: SiteMode = siteMode()) {
  return visible(ventures, mode);
}

export function getPrinciples(mode: SiteMode = siteMode()) {
  return visible(principles, mode);
}

export interface ProjectFilter {
  category?: ProjectCategory | "all";
  status?: ProjectStatus | "all";
  year?: number | "all";
}

export function filterProjects(list: Project[], f: ProjectFilter): Project[] {
  return list.filter(
    (p) =>
      (!f.category || f.category === "all" || p.category === f.category) &&
      (!f.status || f.status === "all" || p.status === f.status) &&
      (!f.year || f.year === "all" || p.year === f.year),
  );
}

/** Headings of sections not yet documented, so pages can list them honestly. */
export function undocumentedSections(p: Project): (keyof Project["sections"])[] {
  return (Object.keys(p.sections) as (keyof Project["sections"])[]).filter((k) => p.sections[k] === null);
}
