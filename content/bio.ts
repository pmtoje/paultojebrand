import type { Approval } from "@/lib/types";

/**
 * Biographies in three lengths (about 50, 100 and 250 words). Every sentence
 * maps to claims C1, C2, C4, C6, C7, C10, C11, C13, C15, C30, C35, C37 and C38 in
 * research/claim-register.md. Word counts are checked in tests/unit/content.test.ts.
 */
export const bio = {
  short:
    "Paul Toje is a Nigerian banking, technology and product professional. He is a Technical Product Manager in Strategy and Innovation at The Alternative Bank, where he handles new business and leads products in non-interest finance. He previously developed agency banking networks and has led community relief work in Plateau State.",

  medium:
    "Paul Toje is a Nigerian banking, technology and product professional. He is a Technical Product Manager in Strategy and Innovation at The Alternative Bank, where he handles new business, leading products such as ARAF, a platform for retail non-interest financing, and Pay with ARAF, which brings that financing to online checkouts. From November 2017 he worked on developing an agency banking network for Sterling Alternative Finance, the business that became The Alternative Bank. He has led community relief work in Plateau State, writes about innovation and institutions in Nigeria, and builds software for member organisations.",

  extended: [
    "Paul Toje is a Nigerian banking, technology and product professional. His work sits where finance, innovation and institutions meet, and it keeps returning to one practical question: how do you build the networks, rules and tools that let services reach people, and let organisations run well?",
    "Today he is a Technical Product Manager in Strategy and Innovation at The Alternative Bank, where he handles new business. His products there include ARAF, a platform for originating and managing retail non-interest financing, and Pay with ARAF, which brings that financing to online checkouts. He was the founding product manager of Wakeel, the bank's agency banking programme, and led WakeelBoost, a merchant-financing work desk.",
    "From November 2017 he worked on developing an agency banking network for Sterling Alternative Finance, the non-interest banking business of Sterling Bank Plc that now operates as The Alternative Bank. Agency banking lets a bank serve customers through local agents rather than branches.",
    "Beyond banking, he took part in a rural project in Bordo Village, Jigawa State, with HelpMum in 2021, and in 2023 organised and led Mission to Mangu, a five-city donation drive for families displaced in Plateau State.",
    "He writes about innovation and institutions in Nigeria, and has led the development of a digital operating system for a Lagos alumni cooperative, built from its policy manual. He is also a co-founder of DKTA, a technology start-up, and StitchWorks Collective, a shared garment-production facility proposed for Jos.",
  ],

  /** Pull statement for the About page: a description, not a quotation. */
  thesis: "Ideas become products, products become businesses, and businesses become institutions. Paul works on the systems that carry them from one stage to the next.",
} as const;

/** Drafted from aggregator data (claims C3, C16). Hidden in production until Paul confirms. */
export const pendingBioFacts: { label: string; value: string; approval: Approval }[] = [
  { label: "Current role", value: "Technical Product Manager, Strategy & Innovation, The Alternative Bank (new business)", approval: "approved" },
  { label: "Education", value: "Plateau State University (bachelor's); Nexford University (MBA)", approval: "pending" },
  { label: "Agency banking title", value: "Product Manager, Agency Banking, Sterling Alternative Finance", approval: "pending" },
];

export const wordCount = (s: string) => s.split(/\s+/).filter(Boolean).length;
