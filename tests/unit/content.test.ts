import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { projects } from "@/content/projects";
import { principles } from "@/content/principles";
import { draftCopy, hero, socialProfiles, speakingTopics } from "@/content/site";
import { bio, wordCount } from "@/content/bio";
import { photoTerms } from "@/content/media-kit";
import { filterProjects, getPrinciples, getProjects, undocumentedSections } from "@/lib/content";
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

  it("production never exposes unconfirmed ventures, principles or first-person drafts", () => {
    const prod = getProjects("production").map((v) => v.slug);
    expect(prod).not.toContain("credit360");
    for (const slug of ["dkta", "wakeel", "altbox-altshops", "stitchworks-collective", "araf-retail-asset-factory", "pay-with-araf"]) expect(prod).toContain(slug);
    expect(getPrinciples("production")).toHaveLength(0);
    for (const d of Object.values(draftCopy)) expect(isVisible(d, "production")).toBe(false);
    expect(isVisible(photoTerms, "production")).toBe(false);
  });
});

describe("content integrity", () => {
  it("project slugs are unique and URL-safe", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("every project has evidence; links are https", () => {
    for (const p of projects) {
      expect(p.evidence.length).toBeGreaterThan(0);
      for (const e of p.evidence) if (e.url) expect(e.url).toMatch(/^https:\/\//);
    }
  });

  it("unconfirmed candidates are pending and undocumented; employer work credits the employer and states AI assistance", () => {
    const c = projects.find((x) => x.slug === "credit360")!;
    expect(c.approval).toBe("pending");
    expect(Object.values(c.sections).every((s) => s === null)).toBe(true);
    for (const p of projects.filter((x) => x.organisation === "The Alternative Bank")) {
      expect(p.credits.join(" "), p.slug).toMatch(/The Alternative Bank/);
      // Software builds must say they were AI-assisted; product roles like Wakeel aren't builds.
      if (p.role.includes("AI-assisted")) expect(p.credits.join(" "), p.slug).toMatch(/AI-assisted/);
      // Internal bank repositories are never linked from the public site.
      for (const e of p.evidence) expect(e.url, p.slug).toBeUndefined();
    }
  });

  it("principle evidence links point at real internal routes", () => {
    const slugs = new Set(projects.map((p) => `/work/${p.slug}`));
    for (const p of principles) {
      if (p.evidence.href.startsWith("/work/")) expect(slugs).toContain(p.evidence.href);
      else expect(p.evidence.href).toMatch(/^\/perspectives\//);
    }
  });

  it("social profiles are exactly the confirmed accounts", () => {
    expect(socialProfiles.map((s) => s.platform).sort()).toEqual(["GitHub", "LinkedIn", "Medium"]);
    for (const s of socialProfiles) expect(s.url).toMatch(/^https:\/\//);
  });

  it("copy avoids banned inflated labels", () => {
    const text = JSON.stringify({ projects, principles, bio, hero, draftCopy, speakingTopics }).toLowerCase();
    for (const banned of ["visionary", "renowned", "serial entrepreneur", "thought leader", "world-class", "guru", "award-winning"]) expect(text).not.toContain(banned);
  });

  it("does not attribute HelpMum's wider achievements to Paul", () => {
    const text = JSON.stringify(projects).toLowerCase();
    expect(text).not.toMatch(/award|waislitz|south africa|ghana/);
  });

  it("biographies come in about 50, 100 and 250 words", () => {
    expect(wordCount(bio.short)).toBeGreaterThanOrEqual(45);
    expect(wordCount(bio.short)).toBeLessThanOrEqual(55);
    expect(wordCount(bio.medium)).toBeGreaterThanOrEqual(90);
    expect(wordCount(bio.medium)).toBeLessThanOrEqual(110);
    const ext = wordCount(bio.extended.join(" "));
    expect(ext).toBeGreaterThanOrEqual(230);
    expect(ext).toBeLessThanOrEqual(270);
  });
});

describe("visual assets", () => {
  it("every gallery image exists, is labelled fictional and has descriptive alt text", () => {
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
    expect(gosa.sections.contribution!.join(" ")).toMatch(/AI-assisted/);
  });

  it("project facts carry a source and describe the software, not impact", () => {
    for (const p of projects) if (p.facts) expect(p.facts.source).toMatch(/not adoption or impact/);
  });
});

describe("work filters", () => {
  const all = getProjects("production");
  it("returns everything for 'all'", () => {
    expect(filterProjects(all, { status: "all", industry: "all" })).toHaveLength(all.length);
  });
  it("filters by status and industry together", () => {
    expect(filterProjects(all, { status: "historical" }).map((p) => p.slug).sort()).toEqual(["agency-banking-network-development", "bordo-village-rural-transformation", "mission-to-mangu", "wakeel", "wakeelboost"]);
    expect(filterProjects(all, { industry: "Community" }).map((p) => p.slug).sort()).toEqual(["bordo-village-rural-transformation", "mission-to-mangu"]);
    expect(filterProjects(all, { status: "in-development", industry: "Community" })).toHaveLength(0);
  });
  it("orders approved, featured work first", () => {
    expect(getProjects("preview")[0]!.approval).toBe("approved");
    expect(getProjects("preview").at(-1)!.approval).toBe("pending");
  });
  it("lists undocumented sections instead of inventing them", () => {
    const agency = all.find((p) => p.slug === "agency-banking-network-development")!;
    expect(undocumentedSections(agency)).toContain("outcome");
  });
});
