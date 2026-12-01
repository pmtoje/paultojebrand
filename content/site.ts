import type { DraftCopy, SocialProfile } from "@/lib/types";

/**
 * Site-wide copy. Positioning lines come from Paul's redesign brief of
 * 1 December 2026 (claim C30 in research/claim-register.md): they describe
 * focus and interests, not achievements. Factual claims elsewhere stay tied
 * to the claim register.
 */
export const site = {
  name: "Paul Toje",
  concept: "The Institution Builder",
  positioning: "Banking, technology and product, at the point where ideas become institutions.",
  description:
    "Paul Toje is a Nigerian banking, technology and product professional working where finance, innovation and institutions meet, and on how better systems create economic opportunity.",
  locale: "en_NG",
  country: "Nigeria",
} as const;

export const hero = {
  lines: ["Building systems.", "Expanding opportunity.", "Shaping what comes next."],
  body: "I work at the intersection of banking, technology and product innovation, exploring how better systems can create meaningful opportunities for people, businesses and institutions.",
  primary: { href: "/work", label: "Explore my work" },
  secondary: { href: "/perspectives", label: "Read my perspectives" },
} as const;

export const introduction = {
  statement: "Good ideas matter. Building systems that make them work matters even more.",
  paragraphs: [
    "A bank account means little if the nearest branch is a day's journey away. A cooperative's rulebook protects no one if it is applied differently every Thursday. An idea for a product is only as good as the process, the people and the controls that carry it into daily use.",
    "My work sits in that gap between intention and execution: in financial services, where trust is the product; in technology, where rules become software; and in the institutions that decide who gets access to opportunity and on what terms.",
  ],
} as const;

/** Areas of interest and experience named in Paul's brief. Interests, not claims of results. */
export const fields = [
  "Digital banking",
  "Payments and collections",
  "Product management",
  "Credit innovation",
  "Non-interest finance",
  "Agency banking",
  "Financial inclusion",
  "Institutional transformation",
  "Entrepreneurship",
  "Community development",
] as const;

/**
 * Authorised portrait. The hero, About and Speaking pages read the photography
 * manifest (content/photography-manifest.json) instead; this stays for the
 * share image and structured data once a portrait is approved.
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
  { href: "/perspectives", label: "Perspectives" },
  { href: "/impact", label: "Impact" },
  { href: "/beyond-the-work", label: "Beyond the Work" },
  { href: "/contact", label: "Contact" },
] as const;

/** Verified, dated milestones only (claims C4, C7, C10, C11, C13, C34, C38, C45). */
export const milestones = [
  { date: "Nov 2017", year: "2017", title: "Agency banking network", body: "Network development for Sterling Alternative Finance, the non-interest banking business of Sterling Bank Plc.", href: "/work/agency-banking-network-development", kind: "Professional" },
  { date: "Aug 2021", year: "2021", title: "Bordo Village, Jigawa State", body: "A rural community project carried out with HelpMum.", href: "/work/bordo-village-rural-transformation", kind: "Community" },
  { date: "Dec 2021", year: "2021", title: "Bassa donation drive", body: "A decluttering and donation drive with friends for a community in Bassa LGA, Plateau State.", href: "/work/mission-to-mangu", kind: "Community" },
  { date: "Feb 2023", year: "2023", title: "Innovation and Nigeria", body: "Essay: “Innovation: The Key to Nigeria's Development”.", href: "/perspectives/innovation-the-key-to-nigerias-development", kind: "Writing" },
  { date: "2023", year: "2023", title: "Wakeel launches", body: "The Alternative Bank's agency banking service goes live with the bank. Paul was its founding product manager.", href: "/work/wakeel", kind: "Banking" },
  { date: "Sep 2023", year: "2023", title: "Mission to Mangu", body: "Organised and led a five-city donation drive and relief visit for displaced families in Plateau State.", href: "/work/mission-to-mangu", kind: "Community" },
  { date: "Sep 2026", year: "2026", title: "AltShop and AltBox performance hub", body: "A role-based performance system for The Alternative Bank's service-point network.", href: "/work/altbox-altshops", kind: "Banking" },
  { date: "Oct 2026", year: "2026", title: "GOSA cooperative system", body: "A full operating system for an alumni cooperative, built from its policy manual.", href: "/work/gosa-cooperative-operating-system", kind: "Technology" },
  { date: "Nov 2026", year: "2026", title: "ARAF and Pay with ARAF", body: "A retail asset factory and a checkout financing gateway for non-interest banking.", href: "/work/araf-retail-asset-factory", kind: "Fintech" },
] as const;

/** Ways to work together. Kinds of conversation, not past engagements. */
export const engagements = [
  { title: "Conferences and panels", body: "Keynotes, panel discussions and fireside conversations." },
  { title: "Podcasts and interviews", body: "Long-form conversations and industry commentary." },
  { title: "Strategic collaboration", body: "Partnerships on products, distribution and shared infrastructure." },
  { title: "Advisory conversations", body: "Product, process and institutional design questions." },
  { title: "Leadership opportunities", body: "Senior roles in banking, fintech and institution building." },
] as const;

/** Topics available for discussion. Paul has not necessarily spoken on these before. */
export const speakingTopics = [
  { title: "The future of banking in Africa", body: "What changes when distribution, data and regulation move at the same time." },
  { title: "Financial inclusion beyond account opening", body: "Why an account is the start of inclusion, not the measure of it." },
  { title: "Building better credit infrastructure", body: "Rules, data and controls that let lenders say yes responsibly." },
  { title: "Product innovation in regulated industries", body: "Shipping useful products where compliance is part of the design." },
  { title: "Technology and institutional transformation", body: "Turning written rules into systems people can check." },
  { title: "Scaling financial services through distribution", body: "Agents, partners and the economics of the last mile." },
  { title: "Entrepreneurship and economic opportunity", body: "Shared infrastructure for small producers and new ventures." },
] as const;

/**
 * Paul's own words, drafted for his approval. First-person reflections must
 * never publish without his sign-off (research/open-questions.md, Q23–Q26).
 */
export const draftCopy: Record<"howIThink" | "whatsNext" | "becoming" | "beyond", DraftCopy> = {
  howIThink: {
    approval: "pending",
    paragraphs: [
      "I start with the rule, not the screen. Before a product, a process or a policy can serve people, someone has to write down what it should do, who decides, and how anyone will know it worked.",
      "Then I look for the last mile: the agent, the branch officer, the committee member or the customer who has to make the system work on an ordinary day. If it fails for them, it fails.",
      "And I try to be honest about readiness. Saying what is finished, what is being tested and what is still an idea is part of the work, not a footnote to it.",
    ],
  },
  whatsNext: {
    approval: "pending",
    paragraphs: [
      "The next decade of African financial services will be decided by infrastructure: how credit is assessed, how payments move, how services reach people outside the big cities, and how institutions earn and keep trust.",
      "I want to keep building in that space: products that work in regulated environments, systems that make institutions more transparent, and ventures that widen who gets to participate.",
    ],
  },
  becoming: {
    approval: "pending",
    paragraphs: [
      "In November 2016 I wrote a single line under a photograph: “Can't wait to tell the world my story.” This site is part of keeping that promise.",
    ],
  },
  beyond: {
    approval: "pending",
    paragraphs: [
      "Work is one part of a life. The photographs here are the other parts: quieter mornings, family and culture, the coast, and the people who have shared the road.",
    ],
  },
};
