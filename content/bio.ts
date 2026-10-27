import type { Approval } from "@/lib/types";

/** Every sentence here maps to claims C1, C2, C4, C7, C10, C11, C13 and C15 in research/claim-register.md. */
export const bio = {
  short:
    "Paul Toje is a Nigerian financial-services professional and systems builder. He has worked on agency banking network development for Sterling Bank's non-interest banking business, taken part in a rural community project in Jigawa State, and leads the development of software that helps member organisations run on clear, traceable rules.",

  media:
    "Paul Toje is a Nigerian financial-services professional whose work spans agency banking, community initiatives and technology. He has worked on agency banking network development with Sterling Alternative Finance (now The Alternative Bank) and writes about innovation and institutions in Nigeria.",

  /** Pull statement for the About page: a description, not a quotation. */
  thesis: "The thread through Paul's work: build the networks, rules and tools that let services reach people and let institutions earn trust.",

  extended: [
    "Paul Toje works where financial services, technology and institutions meet. His career has centred on a practical question: how do you build the networks, rules and tools that let services reach people, and let organisations run well?",
    "From November 2017 he worked on developing an agency banking network for Sterling Alternative Finance, the non-interest banking business of Sterling Bank Plc. Agency banking lets a bank serve customers through local agents rather than branches, which makes it one of the main routes to financial inclusion in Nigeria.",
    "In August 2021 he took part in a rural transformation project in Bordo Village, Jigawa State, carried out in conjunction with the maternal-health social enterprise HelpMum.",
    "In 2023 he published two essays on Medium. One argues for innovation as central to Nigeria's development. The other examines how politics and bureaucracy create friction inside companies.",
    "Since October 2026 he has turned that interest in institutions into software. Working with AI-assisted development, he is leading a digital operating system for the GOSA Lagos Branch Alumni Cooperative Society, covering membership, a double-entry ledger, credit, governance and reporting, with every rule traced to the society's policy manual.",
  ],
} as const;

/** Drafted from aggregator data (claims C3, C16). Hidden in production until Paul confirms. */
export const pendingBioFacts: { label: string; value: string; approval: Approval }[] = [
  { label: "Education", value: "Plateau State University (bachelor's); Nexford University (MBA)", approval: "pending" },
  { label: "Agency banking title", value: "Product Manager, Agency Banking, Sterling Alternative Finance", approval: "pending" },
];
