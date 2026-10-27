import type { SocialProfile } from "@/lib/types";

export const site = {
  name: "Paul Toje",
  positioning: "Building systems that turn ideas into opportunities.",
  eyebrow: "Financial services · Technology · Institutions",
  /** Hero introduction: two sentences, evidence-backed (claims C2, C4, C13). */
  intro:
    "Paul Toje is a Nigerian financial-services professional who builds practical systems. His work runs from agency banking networks that take banking beyond the branch to software that lets a cooperative run on its own rulebook.",
  description:
    "Paul Toje is a Nigerian financial-services professional and systems builder working where banking, technology and institutions meet.",
  locale: "en_NG",
  country: "Nigeria",
} as const;

/**
 * Authorised portrait. Leave `null` until Paul supplies one he owns the rights
 * to (research/visual-assets.md). When set, the hero and About page use it.
 * Example: { src: "/images/paul/portrait.jpg", width: 1600, height: 2000, alt: "Paul Toje" }
 */
export const portrait: { src: string; width: number; height: number; alt: string } | null = null;

/**
 * Only accounts classified "Confirmed" in research/social-accounts.md.
 * Never add an account here without updating that register.
 */
export const socialProfiles: SocialProfile[] = [
  { platform: "LinkedIn", handle: "paul-toje-61a90b107", url: "https://ng.linkedin.com/in/paul-toje-61a90b107" },
  { platform: "Medium", handle: "@pmtoje", url: "https://medium.com/@pmtoje" },
  { platform: "GitHub", handle: "pmtoje", url: "https://github.com/pmtoje" },
];

export const nav = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/ventures", label: "Ventures" },
  { href: "/writing", label: "Writing" },
  { href: "/principles", label: "Principles" },
  { href: "/contact", label: "Contact" },
] as const;

export const areasOfWork = [
  { key: "finance", title: "Financial services", body: "Agency banking and non-interest finance: getting services to people who live far from a branch." },
  { key: "technology", title: "Technology", body: "Software that turns an organisation's written rules into processes it can run and audit." },
  { key: "institutions", title: "Institutions", body: "Governance, incentives and controls: what makes an organisation trustworthy in practice." },
  { key: "community", title: "Community", body: "Work alongside partners on initiatives that widen opportunity in Nigerian communities." },
] as const;

/** Verified, dated milestones only (claims C4, C7, C10, C11, C13). */
export const milestones = [
  { date: "Nov 2017", year: "2017", title: "Agency banking network", body: "Network development for Sterling Alternative Finance.", href: "/work/agency-banking-network-development", kind: "Professional contribution" },
  { date: "Aug 2021", year: "2021", title: "Bordo Village, Jigawa", body: "A rural community project with HelpMum.", href: "/work/bordo-village-rural-transformation", kind: "Community initiative" },
  { date: "Feb 2023", year: "2023", title: "Innovation and Nigeria", body: "Essay: “Innovation: The Key to Nigeria's Development”.", href: "/writing/innovation-the-key-to-nigerias-development", kind: "Writing" },
  { date: "Oct 2026", year: "2026", title: "GOSA cooperative system", body: "A full operating system for an alumni cooperative.", href: "/work/gosa-cooperative-operating-system", kind: "Technology build" },
] as const;

export const collaboration = [
  { title: "Technology & process projects", body: "Operating systems for cooperatives, member organisations and growing businesses." },
  { title: "Financial-inclusion partnerships", body: "Distribution, agent networks and last-mile service design." },
  { title: "Speaking & media", body: "Innovation, institutions and practical development in Nigeria." },
  { title: "Professional connections", body: "Peers in banking, fintech and development comparing notes." },
] as const;
