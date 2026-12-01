import type { Approval } from "@/lib/types";

/**
 * Biographies in three lengths (about 50, 100 and 250 words). Every sentence
 * maps to claims C1, C2, C4, C7, C10, C11, C13, C15 and C30 in
 * research/claim-register.md. Word counts are checked in tests/unit/content.test.ts.
 */
export const bio = {
  short:
    "Paul Toje is a Nigerian banking, technology and product professional. He has worked on agency banking network development for Sterling Bank's non-interest banking business, taken part in a rural community project in Jigawa State, and leads the development of software that helps a Lagos cooperative run on clear, traceable rules.",

  medium:
    "Paul Toje is a Nigerian banking, technology and product professional whose work sits where finance, innovation and institutions meet. From November 2017 he worked on developing an agency banking network for Sterling Alternative Finance, the non-interest banking business of Sterling Bank Plc, which now operates as The Alternative Bank. In 2021 he took part in a rural transformation project in Bordo Village, Jigawa State, with the social enterprise HelpMum. He writes about innovation and institutions in Nigeria, and since 2026 has led the development of a digital operating system for a Lagos alumni cooperative, built from its policy manual.",

  extended: [
    "Paul Toje is a Nigerian banking, technology and product professional. His work sits where finance, innovation and institutions meet, and it keeps returning to one practical question: how do you build the networks, rules and tools that let services reach people, and let organisations run well?",
    "From November 2017 he worked on developing an agency banking network for Sterling Alternative Finance, the non-interest banking business of Sterling Bank Plc. Agency banking lets a bank serve customers through local agents rather than branches, and it is one of the main routes to financial inclusion in Nigeria. The business now operates separately as The Alternative Bank.",
    "In August 2021 he took part in a rural transformation project in Bordo Village, Jigawa State, carried out with the maternal-health social enterprise HelpMum.",
    "In 2023 he published two essays on Medium: one on innovation as central to Nigeria's development, the other on how politics and bureaucracy create friction inside companies.",
    "Since October 2026 he has turned that interest in institutions into software, leading the development of a digital operating system for the GOSA Lagos Branch Alumni Cooperative Society. It covers membership, a double-entry ledger, credit, governance and reporting, with every rule traced to the society's policy manual. The system is in staging and user acceptance testing, and is not yet handling members' real money.",
    "His wider interests span digital banking, payments and collections, credit innovation, product strategy and entrepreneurship. He writes about how better systems can widen access to economic opportunity in Nigeria and across Africa.",
  ],

  /** Pull statement for the About page: a description, not a quotation. */
  thesis: "Ideas become products, products become businesses, and businesses become institutions. Paul works on the systems that carry them from one stage to the next.",
} as const;

/** Drafted from aggregator data (claims C3, C16). Hidden in production until Paul confirms. */
export const pendingBioFacts: { label: string; value: string; approval: Approval }[] = [
  { label: "Education", value: "Plateau State University (bachelor's); Nexford University (MBA)", approval: "pending" },
  { label: "Agency banking title", value: "Product Manager, Agency Banking, Sterling Alternative Finance", approval: "pending" },
];

export const wordCount = (s: string) => s.split(/\s+/).filter(Boolean).length;
