import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { z } from "zod";
import type { Perspective, PerspectiveCategory, PerspectiveKind, PublishState } from "./types";
import { perspectiveCategories, perspectiveKinds } from "./perspectives-meta";
import { visible, type SiteMode, siteMode } from "./visibility";

export { perspectiveCategories, perspectiveKinds, publishStateLabels, relatedPerspectives, formatDate } from "./perspectives-meta";

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const frontmatter = z
  .object({
    title: z.string().min(1),
    date: isoDate,
    updated: isoDate.optional(),
    category: z.enum(Object.keys(perspectiveCategories) as [PerspectiveCategory, ...PerspectiveCategory[]]),
    kind: z.enum(Object.keys(perspectiveKinds) as [PerspectiveKind, ...PerspectiveKind[]]),
    summary: z.string().min(1),
    canonicalPlatform: z.string().optional(),
    canonicalUrl: z.url().optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    citations: z.array(z.object({ label: z.string().min(1), url: z.url().optional() })).default([]),
    state: z.enum(["draft", "review", "scheduled", "published"]),
    publishAt: isoDate.optional(),
  })
  .refine((d) => Boolean(d.canonicalPlatform) === Boolean(d.canonicalUrl), { message: "canonicalPlatform and canonicalUrl must be set together" })
  .refine((d) => d.state !== "scheduled" || Boolean(d.publishAt), { message: "scheduled pieces need publishAt" });

const WORDS_PER_MINUTE = 225;

export function readingMinutes(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/** Published, or scheduled with a date that has passed at build time. */
export function isLive(state: PublishState, publishAt: string | undefined, today: string = new Date().toISOString().slice(0, 10)): boolean {
  return state === "published" || (state === "scheduled" && !!publishAt && publishAt <= today);
}

export function parseEntry(slug: string, source: string, today?: string): Perspective {
  const { data, content } = matter(source);
  const fm = frontmatter.parse(data);
  const body = content.trim();
  return {
    slug,
    title: fm.title,
    date: fm.date,
    updated: fm.updated,
    category: fm.category,
    kind: fm.kind,
    summary: fm.summary,
    canonical: fm.canonicalUrl ? { platform: fm.canonicalPlatform!, url: fm.canonicalUrl } : undefined,
    html: body ? (marked.parse(body, { async: false }) as string) : undefined,
    readingMinutes: body ? readingMinutes(body) : undefined,
    tags: fm.tags,
    featured: fm.featured,
    citations: fm.citations,
    state: fm.state,
    publishAt: fm.publishAt,
    approval: isLive(fm.state, fm.publishAt, today) ? "approved" : "pending",
  };
}

// Read at build time only (all perspective routes are prerendered), so skip output tracing.
const DEFAULT_DIR = path.join(/* turbopackIgnore: true */ process.cwd(), "content", "perspectives");

export function loadAllPerspectives(dir: string = DEFAULT_DIR, today?: string): Perspective[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && f !== "README.md")
    .map((f) => parseEntry(f.replace(/\.md$/, ""), fs.readFileSync(path.join(dir, f), "utf8"), today))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPerspectives(mode: SiteMode = siteMode(), dir?: string): Perspective[] {
  return visible(loadAllPerspectives(dir), mode);
}

export function getPerspective(slug: string, mode: SiteMode = siteMode()): Perspective | undefined {
  return getPerspectives(mode).find((e) => e.slug === slug);
}

/** The featured piece: the newest marked `featured`, else the newest. */
export function featuredPerspective(list: Perspective[]): Perspective | undefined {
  return list.find((p) => p.featured) ?? list[0];
}
