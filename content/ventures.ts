import type { Venture } from "@/lib/types";

/**
 * Pending entries come from Paul's brief as research leads (claims C18–C21).
 * No public evidence was found for them, so they are hidden in production
 * until Paul confirms his role, the stage, and what may be disclosed.
 */
export const ventures: Venture[] = [
  {
    slug: "gosa-cooperative-system",
    name: "GOSA cooperative operating system",
    category: "active",
    stage: "In staging",
    involvement: "Product owner (AI-assisted build)",
    description: "Operations software for an alumni cooperative society in Lagos.",
    projectSlug: "gosa-cooperative-operating-system",
    approval: "approved",
  },
  {
    slug: "sterling-alternative-finance",
    name: "Sterling Alternative Finance",
    category: "professional",
    stage: "Employer (now The Alternative Bank Ltd)",
    involvement: "Agency banking network development, from November 2017",
    description: "The non-interest banking business of Sterling Bank Plc.",
    projectSlug: "agency-banking-network-development",
    approval: "approved",
  },
  {
    slug: "helpmum-bordo",
    name: "HelpMum (Bordo Village project)",
    category: "community",
    stage: "Completed, August 2021",
    involvement: "Took part in a project in Bordo Village, Jigawa State",
    description: "A Nigerian social enterprise working on maternal and child health. Paul's involvement covers this one project only.",
    projectSlug: "bordo-village-rural-transformation",
    approval: "approved",
  },
  {
    slug: "dkta",
    name: "DKTA",
    category: "founded",
    stage: "To be confirmed",
    involvement: "Founder (to be confirmed)",
    description: "A Nigerian technology consultancy and enterprise-building company focused on practical technology development and business problem-solving.",
    approval: "pending",
  },
  {
    slug: "wakeel",
    name: "Wakeel",
    category: "professional",
    stage: "To be confirmed",
    involvement: "Agency banking: agent network development, activation and field operations (to be confirmed)",
    description: "Professional work in agency banking, covering agent activation, distribution, operational monitoring and reporting.",
    approval: "pending",
  },
  {
    slug: "altbox-altphones",
    name: "ALTBOX & Altphones",
    category: "concept",
    stage: "Concept",
    involvement: "To be confirmed",
    description: "A financial-inclusion distribution concept that combines physical service centres for financial services with distribution of mobile phones.",
    approval: "pending",
  },
  {
    slug: "stitchworks-collective",
    name: "StitchWorks Collective",
    category: "concept",
    stage: "Proposed",
    involvement: "To be confirmed",
    description: "A proposed garment-production Common Facility Centre in Jos, intended to support tailors with shared equipment and coordinated production contracts.",
    approval: "pending",
  },
];

export const ventureCategoryLabels: Record<Venture["category"], { title: string; blurb: string }> = {
  founded: { title: "Founded ventures", blurb: "Organisations Paul has started." },
  active: { title: "Active projects", blurb: "Work in progress now." },
  professional: { title: "Professional contributions", blurb: "Work done for or within employers. These organisations are not Paul's own." },
  community: { title: "Community initiatives", blurb: "Projects carried out with partner organisations." },
  concept: { title: "Concepts in development", blurb: "Ideas still being designed. None is an operating business yet." },
};
