import { describe, expect, it } from "vitest";
import { projects } from "@/content/projects";
import { ventures } from "@/content/ventures";
import { principles } from "@/content/principles";
import { socialProfiles } from "@/content/site";
import { bio } from "@/content/bio";
import { filterProjects, getPrinciples, getProjects, getVentures, undocumentedSections } from "@/lib/content";
import { isVisible, siteMode } from "@/lib/visibility";

describe("visibility", () => {
  it("defaults to preview unless SITE_MODE=production", () => {
    expect(siteMode({})).toBe("preview");
    expect(siteMode({ SITE_MODE: "production" })).toBe("production");
    expect(siteMode({ SITE_MODE: "garbage" })).toBe("preview");
  });

  it("hides pending items in production only", () => {
    expect(isVisible({ approval: "pending" }, "production")).toBe(false);
    expect(isVisible({ approval: "pending" }, "preview")).toBe(true);
    expect(isVisible({ approval: "approved" }, "production")).toBe(true);
  });

  it("production never exposes unconfirmed ventures or principles", () => {
    const prodVentures = getVentures("production").map((v) => v.slug);
    for (const slug of ["dkta", "wakeel", "altbox-altphones", "stitchworks-collective"]) expect(prodVentures).not.toContain(slug);
    expect(getPrinciples("production")).toHaveLength(0);
    expect(getVentures("preview").length).toBe(ventures.length);
  });
});

describe("content integrity", () => {
  it("project slugs are unique and URL-safe", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("every project has at least one evidence entry with an https URL", () => {
    for (const p of projects) {
      expect(p.evidence.length).toBeGreaterThan(0);
      for (const e of p.evidence) if (e.url) expect(e.url).toMatch(/^https:\/\//);
    }
  });

  it("ventures only link to projects that exist and are visible in the same mode", () => {
    for (const mode of ["preview", "production"] as const) {
      const visibleSlugs = new Set(getProjects(mode).map((p) => p.slug));
      for (const v of getVentures(mode)) if (v.projectSlug) expect(visibleSlugs).toContain(v.projectSlug);
    }
  });

  it("principle evidence links point at real internal routes", () => {
    const slugs = new Set(projects.map((p) => `/work/${p.slug}`));
    for (const p of principles) {
      if (p.evidence.href.startsWith("/work/")) expect(slugs).toContain(p.evidence.href);
      else expect(p.evidence.href).toMatch(/^\/writing\//);
    }
  });

  it("social profiles are exactly the confirmed accounts", () => {
    expect(socialProfiles.map((s) => s.platform).sort()).toEqual(["GitHub", "LinkedIn", "Medium"]);
    for (const s of socialProfiles) expect(s.url).toMatch(/^https:\/\//);
  });

  it("copy avoids banned inflated labels and invented metrics", () => {
    const text = JSON.stringify({ projects, ventures, principles, bio }).toLowerCase();
    for (const banned of ["visionary", "renowned", "serial entrepreneur", "thought leader", "world-class"]) expect(text).not.toContain(banned);
  });

  it("does not attribute HelpMum's wider achievements to Paul", () => {
    const text = JSON.stringify(projects).toLowerCase();
    expect(text).not.toMatch(/award|waislitz|south africa|ghana/);
  });
});

describe("visual assets", () => {
  it("every gallery image exists, is labelled fictional and has descriptive alt text", async () => {
    const fs = await import("node:fs");
    const path = await import("node:path");
    for (const p of projects) {
      for (const img of p.gallery ?? []) {
        expect(fs.existsSync(path.join(process.cwd(), "public", img.src)), img.src).toBe(true);
        expect(img.caption).toMatch(/fictional/);
        expect(img.alt.length).toBeGreaterThan(20);
      }
    }
  });

  it("states the GOSA build was AI-assisted rather than implying hand-coding", () => {
    const gosa = projects.find((p) => p.slug === "gosa-cooperative-operating-system")!;
    expect(gosa.role).toMatch(/AI-assisted/);
    expect(gosa.sections.role!.join(" ")).toMatch(/AI-assisted/);
  });

  it("project facts carry a source and describe the software, not impact", () => {
    for (const p of projects) if (p.facts) expect(p.facts.source).toMatch(/not adoption or impact/);
  });
});

describe("project filters", () => {
  const all = getProjects("production");
  it("returns everything for 'all'", () => {
    expect(filterProjects(all, { category: "all", status: "all", year: "all" })).toHaveLength(all.length);
  });
  it("filters by category, status and year together", () => {
    expect(filterProjects(all, { category: "community" }).every((p) => p.category === "community")).toBe(true);
    expect(filterProjects(all, { year: 2017 }).map((p) => p.slug)).toEqual(["agency-banking-network-development"]);
    expect(filterProjects(all, { category: "technology", year: 2017 })).toHaveLength(0);
    expect(filterProjects(all, { status: "staging" }).map((p) => p.slug)).toEqual(["gosa-cooperative-operating-system"]);
  });
  it("lists undocumented sections instead of inventing them", () => {
    const agency = all.find((p) => p.slug === "agency-banking-network-development")!;
    expect(undocumentedSections(agency)).toContain("outcomes");
  });
});
