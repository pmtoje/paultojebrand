import type { Principle } from "@/lib/types";

/**
 * Drafted from Paul's documented work, for his approval. They are written
 * in the first person, so they stay "pending" until he approves or rewrites
 * each one (open question 10).
 */
export const principles: Principle[] = [
  {
    title: "Write the rules down first",
    body: "An organisation is only as fair as the rules it applies consistently. I start from the written policy, encode it explicitly, and make every decision traceable back to the rule that produced it.",
    evidence: { label: "GOSA cooperative system", href: "/work/gosa-cooperative-operating-system" },
    approval: "pending",
  },
  {
    title: "Build for the last mile",
    body: "A service that only works near a branch or in a city is not finished. Distribution, through agents, partners and communities, is where inclusion is won or lost.",
    evidence: { label: "Agency banking network development", href: "/work/agency-banking-network-development" },
    approval: "pending",
  },
  {
    title: "Innovation has to be practical",
    body: "Nigeria's development depends on innovation, but innovation that cannot survive local market realities is just an idea. I care about what can be built, run and maintained here.",
    evidence: { label: "Innovation: The Key to Nigeria's Development (2023)", href: "/perspectives/innovation-the-key-to-nigerias-development" },
    approval: "pending",
  },
  {
    title: "Institutions are people and incentives",
    body: "Organisations do not run on org charts. Politics, bureaucracy and incentives shape what actually happens, and good systems design takes them seriously rather than wishing them away.",
    evidence: { label: "The politics of the corporate world (2023)", href: "/perspectives/the-politics-of-the-corporate-world" },
    approval: "pending",
  },
  {
    title: "Be honest about readiness",
    body: "Say plainly what a system does and does not yet do. 'Ready for testing' is not 'ready for production', and the people relying on the work deserve to know the difference.",
    evidence: { label: "GOSA cooperative system: audit status", href: "/work/gosa-cooperative-operating-system" },
    approval: "pending",
  },
];
