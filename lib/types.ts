/**
 * Content model.
 *
 * Every publishable item carries an `approval` flag:
 * - "approved": supported by the claim register and cleared by Paul.
 * - "pending":  drafted or researched, awaiting Paul's confirmation. Hidden when
 *               SITE_MODE=production, labelled "Awaiting confirmation" otherwise.
 *
 * Perspectives use a richer editorial workflow (see `PublishState`).
 */
export type Approval = "approved" | "pending";

export interface Evidence {
  label: string;
  url?: string;
  note: string;
}

/* ---------------------------------------------------------------- Work */

/** What kind of thing a piece of work is. Drives the status label shown everywhere. */
export type WorkStatus =
  | "live" // a product in use
  | "initiative" // an approved, running initiative
  | "prototype"
  | "in-development"
  | "proposed"
  | "delivered" // a finished piece of client or project work
  | "historical"; // a past professional or community contribution

export type WorkIndustry = "Banking & distribution" | "Community" | "Cooperative finance" | "Financial inclusion" | "Fintech" | "Technology" | "Enterprise" | "Creative industries" | "Financial services";

/** A case-study section. `null` means not yet documented: it is listed, never invented. */
export type SectionBody = string[] | null;

/** The editorial framework every case study follows. */
export interface CaseStudySections {
  context: SectionBody;
  challenge: SectionBody;
  insight: SectionBody;
  contribution: SectionBody;
  approach: SectionBody;
  delivered: SectionBody;
  outcome: SectionBody;
  lessons: SectionBody;
}

export type CoverKind = "gosa" | "agency" | "bordo" | "mangu" | "photo" | "type";

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  device: "desktop" | "mobile";
}

/** A fact about the work, with where it comes from. Never an invented impact metric. */
export interface ProjectFact {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  /** One-line hook used in features and the case-study hero. */
  tagline: string;
  summary: string;
  status: WorkStatus;
  /** Free-text stage detail, e.g. "In staging and user acceptance testing". */
  stage: string;
  industry: WorkIndustry;
  year: number;
  period: string;
  organisation: string;
  /** People and organisations to credit. Larger teams are credited, never erased. */
  credits: string[];
  role: string;
  location?: string;
  tags: string[];
  cover: CoverKind;
  gallery?: ProjectImage[];
  /** Photo used as the cover when `cover` is "photo" (manifest id). */
  coverPhoto?: string;
  /** Documentary photographs from content/photography-manifest.json, shown as a sequence. */
  photos?: string[];
  /** A short documentary clip, served from public/video. Loads only when played. */
  video?: { src: string; poster: string; caption: string; label: string };
  facts?: { items: ProjectFact[]; source: string };
  /** Slugs of related perspectives. */
  related?: string[];
  featured?: boolean;
  approval: Approval;
  sections: CaseStudySections;
  evidence: Evidence[];
}

/* -------------------------------------------------------- Perspectives */

/**
 * Editorial workflow. Only `published` (and `scheduled` once its date has
 * passed at build time) appears in production. Nothing drafted by an AI
 * assistant is ever set to `published` without Paul's sign-off.
 */
export type PublishState = "draft" | "review" | "scheduled" | "published";

export type PerspectiveKind = "essay" | "linkedin" | "x-thread" | "medium" | "research-note" | "reflection" | "analysis";

export type PerspectiveCategory =
  | "banking-and-fintech"
  | "credit-and-capital"
  | "product-strategy"
  | "financial-inclusion"
  | "leadership"
  | "entrepreneurship"
  | "technology-and-society";

export interface Citation {
  label: string;
  url?: string;
}

export interface Perspective {
  slug: string;
  title: string;
  date: string; // ISO yyyy-mm-dd: original publication date
  updated?: string;
  category: PerspectiveCategory;
  kind: PerspectiveKind;
  summary: string;
  /** Where the piece was originally published. Absent for site-native articles. */
  canonical?: { platform: string; url: string };
  html?: string;
  readingMinutes?: number;
  tags: string[];
  featured: boolean;
  citations: Citation[];
  state: PublishState;
  publishAt?: string;
  /** Derived: draft, review and future-scheduled pieces count as pending. */
  approval: Approval;
}

/* -------------------------------------------------------------- Other */

export interface Principle {
  title: string;
  body: string;
  evidence: { label: string; href: string };
  approval: Approval;
}

export interface SocialProfile {
  platform: string;
  handle: string;
  url: string;
}

/** A passage of copy that needs Paul's approval before it publishes. */
export interface DraftCopy {
  approval: Approval;
  paragraphs: string[];
}
