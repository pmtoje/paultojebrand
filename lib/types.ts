/**
 * Content model. Every publishable item carries an `approval` flag:
 * - "approved": supported by the claim register and cleared by Paul's brief.
 * - "pending":  drafted from leads, awaiting Paul's confirmation. Hidden when
 *               SITE_MODE=production, labelled "Awaiting confirmation" otherwise.
 */
export type Approval = "approved" | "pending";

export interface Evidence {
  label: string;
  url?: string;
  note: string;
}

export type ProjectCategory = "employer" | "community" | "technology";

export type ProjectStatus = "active" | "completed" | "staging" | "concept" | "proposed" | "to-confirm";

/** A case-study section. `null` means not yet documented; it is listed, never invented. */
export type SectionBody = string[] | null;

export interface CaseStudySections {
  overview: SectionBody;
  problem: SectionBody;
  context: SectionBody;
  role: SectionBody;
  organisation: SectionBody;
  constraints: SectionBody;
  execution: SectionBody;
  delivered: SectionBody;
  outcomes: SectionBody;
  lessons: SectionBody;
  status: SectionBody;
}

export type CoverKind = "gosa" | "agency" | "bordo";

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
  /** One-line hook used in features and the case-study hero. */
  tagline: string;
  cover: CoverKind;
  gallery?: ProjectImage[];
  facts?: { items: ProjectFact[]; source: string };
  title: string;
  summary: string;
  category: ProjectCategory;
  status: ProjectStatus;
  year: number;
  period: string;
  organisation: string;
  collaborators: string[];
  role: string;
  location?: string;
  tags: string[];
  approval: Approval;
  sections: CaseStudySections;
  evidence: Evidence[];
}

export type VentureCategory = "founded" | "active" | "professional" | "community" | "concept";

export interface Venture {
  slug: string;
  name: string;
  category: VentureCategory;
  stage: string;
  involvement: string;
  description: string;
  projectSlug?: string;
  approval: Approval;
}

export interface WritingEntry {
  slug: string;
  title: string;
  date: string; // ISO yyyy-mm-dd
  category: WritingCategory;
  summary: string;
  /** Where the piece was originally published. Absent for site-native articles. */
  canonical?: { platform: string; url: string };
  /** Site-native articles carry rendered HTML from Markdown. */
  html?: string;
  readingMinutes?: number;
  tags: string[];
  approval: Approval;
}

export type WritingCategory =
  | "innovation-and-development"
  | "institutions-and-organisations"
  | "financial-inclusion"
  | "technology-and-systems";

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
