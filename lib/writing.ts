import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { z } from "zod";
import type { WritingCategory, WritingEntry } from "./types";
import { writingCategories } from "./writing-meta";
import { visible, type SiteMode, siteMode } from "./visibility";

export { writingCategories, relatedWriting, formatDate } from "./writing-meta";

const frontmatter = z
  .object({
    title: z.string().min(1),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    category: z.enum(Object.keys(writingCategories) as [WritingCategory, ...WritingCategory[]]),
    summary: z.string().min(1),
    canonicalPlatform: z.string().optional(),
    canonicalUrl: z.url().optional(),
    tags: z.array(z.string()).default([]),
    approval: z.enum(["approved", "pending"]),
  })
  .refine((d) => Boolean(d.canonicalPlatform) === Boolean(d.canonicalUrl), {
    message: "canonicalPlatform and canonicalUrl must be set together",
  });

const WORDS_PER_MINUTE = 225;

export function readingMinutes(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function parseEntry(slug: string, source: string): WritingEntry {
  const { data, content } = matter(source);
  const fm = frontmatter.parse(data);
  const body = content.trim();
  return {
    slug,
    title: fm.title,
    date: fm.date,
    category: fm.category,
    summary: fm.summary,
    canonical: fm.canonicalUrl ? { platform: fm.canonicalPlatform!, url: fm.canonicalUrl } : undefined,
    html: body ? (marked.parse(body, { async: false }) as string) : undefined,
    readingMinutes: body ? readingMinutes(body) : undefined,
    tags: fm.tags,
    approval: fm.approval,
  };
}

// Read at build time only (all writing routes are prerendered), so skip output tracing.
const DEFAULT_DIR = path.join(/* turbopackIgnore: true */ process.cwd(), "content", "writing");

export function loadAllWriting(dir: string = DEFAULT_DIR): WritingEntry[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && f !== "README.md")
    .map((f) => parseEntry(f.replace(/\.md$/, ""), fs.readFileSync(path.join(dir, f), "utf8")))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getWriting(mode: SiteMode = siteMode(), dir?: string): WritingEntry[] {
  return visible(loadAllWriting(dir), mode);
}

export function getWritingEntry(slug: string, mode: SiteMode = siteMode()): WritingEntry | undefined {
  return getWriting(mode).find((e) => e.slug === slug);
}
