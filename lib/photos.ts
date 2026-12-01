import fs from "node:fs";
import path from "node:path";
import manifest from "@/content/photography-manifest.json";
import { siteMode, type SiteMode } from "./visibility";

export interface PhotoEntry {
  id: string;
  originalFilename: string | null;
  optimisedFilename: string;
  editorialCategory: string;
  category: string;
  source: string;
  available: boolean;
  width: number | null;
  height: number | null;
  alt: string;
  caption: string;
  confirmedDate: string | null;
  dateToVerify: string | null;
  publicationApproval: "approved" | "approved-by-owner-brief" | "pending" | "withheld";
  thirdPartyConsent: "not-required" | "required" | "obtained" | "withheld";
  focal: { desktop: string; mobile: string };
  featured: boolean;
  pages: string[];
  priority: number;
  crop: { left: number; top: number; width: number; height: number } | null;
  outstanding: string[];
  derivatives: { basePath: string; widths: number[]; formats: string[]; thumb: string; social: string } | null;
  notes: string;
  /** May replace the candid portrait in the homepage hero once approved. */
  heroCandidate?: boolean;
  /** Enlargement applied in the hero only, around the focal point (e.g. a tighter crop of a full-length portrait). */
  heroMagnify?: number;
}

export const photos = manifest.photos as PhotoEntry[];

/**
 * - ready:    processed and every publication check cleared. Shown everywhere.
 * - review:   processed, but checks remain (consent, verification). Preview only, labelled.
 * - missing:  original not yet retrieved. Preview shows a labelled plate; production shows nothing.
 */
export type PhotoState = "ready" | "review" | "missing";

export function isPublishable(p: PhotoEntry): boolean {
  return (
    p.available &&
    !!p.derivatives &&
    (p.publicationApproval === "approved" || p.publicationApproval === "approved-by-owner-brief") &&
    (p.thirdPartyConsent === "not-required" || p.thirdPartyConsent === "obtained") &&
    p.outstanding.length === 0
  );
}

/**
 * Derivatives of uncleared photos live in public/images/_review/, which is git-ignored.
 * A build without them (e.g. a hosted preview) treats the photo as missing.
 */
function filesPresent(p: PhotoEntry): boolean {
  if (!p.derivatives) return false;
  if (!p.derivatives.basePath.startsWith("/images/_review/")) return true;
  const first = `${p.derivatives.basePath}-${p.derivatives.widths[0]}.webp`;
  return fs.existsSync(path.join(/* turbopackIgnore: true */ process.cwd(), "public", first));
}

export function photoState(p: PhotoEntry): PhotoState {
  if (!p.available || !p.derivatives || !filesPresent(p)) return "missing";
  return isPublishable(p) ? "ready" : "review";
}

export function getPhotoEntry(id: string): PhotoEntry {
  const p = photos.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown photo id: ${id}`);
  return p;
}

/** Whether a slot for this photo should render at all in this build. */
export function shouldRender(p: PhotoEntry, mode: SiteMode = siteMode()): boolean {
  return mode === "preview" || photoState(p) === "ready";
}

export function anyRenderable(ids: string[], mode: SiteMode = siteMode()): boolean {
  return ids.some((id) => shouldRender(getPhotoEntry(id), mode));
}

/**
 * The hero portrait: the best hero candidate that can render in this build
 * (preview shows proposals, labelled; production only approved ones), else the candid portrait.
 */
export function heroPortraitId(mode: SiteMode = siteMode()): string {
  const usable = photos
    .filter((p) => p.heroCandidate && photoState(p) !== "missing")
    .filter((p) => mode === "preview" || photoState(p) === "ready")
    .sort((a, b) => a.priority - b.priority);
  return usable[0]?.id ?? "paul-professional-candid";
}

export function srcSet(p: PhotoEntry, format: string): string {
  const d = p.derivatives!;
  return d.widths.map((w) => `${d.basePath}-${w}.${format} ${w}w`).join(", ");
}

export function largestSrc(p: PhotoEntry, format = "webp"): string {
  const d = p.derivatives!;
  return `${d.basePath}-${d.widths[d.widths.length - 1]}.${format}`;
}

/** Rendered size of the largest derivative, for width/height attributes (prevents layout shift). */
export function largestSize(p: PhotoEntry): { width: number; height: number } {
  const w = p.derivatives!.widths[p.derivatives!.widths.length - 1]!;
  return { width: w, height: Math.round((w * p.height!) / p.width!) };
}

export function missingPhotos(): PhotoEntry[] {
  return photos.filter((p) => photoState(p) !== "ready");
}
