import type { SocialProfile } from "@/lib/types";

export const site = {
  name: "Paul Toje",
  positioning: "Building systems that turn ideas into opportunities.",
  eyebrow: "Financial services · Technology · Institutions",
  description:
    "Paul Toje is a Nigerian financial-services professional and systems builder working where banking, technology and institutions meet.",
  locale: "en_NG",
  country: "Nigeria",
} as const;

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
  {
    title: "Financial inclusion & agency banking",
    body: "Agent networks that bring banking services to people who live far from a branch.",
  },
  {
    title: "Systems & technology",
    body: "Software that turns an organisation's written rules into processes it can run and audit.",
  },
  {
    title: "Institutions & governance",
    body: "How organisations work in practice: the incentives, rules and committees that make them hold together.",
  },
  {
    title: "Community & development",
    body: "Work alongside partners on initiatives that widen opportunity in Nigerian communities.",
  },
] as const;

export const collaboration = [
  { title: "Technology & process projects", body: "Designing and building operating systems for cooperatives, member organisations and growing businesses." },
  { title: "Financial-inclusion partnerships", body: "Distribution, agent-network and last-mile service questions." },
  { title: "Speaking & media", body: "Conversations on innovation, institutions and practical development in Nigeria." },
  { title: "Professional connections", body: "Peers in banking, fintech and development who want to compare notes." },
] as const;
