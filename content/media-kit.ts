import type { Approval } from "@/lib/types";

/**
 * Media kit content. Biographies come from content/bio.ts; this file holds
 * only what the media page adds. Everything Paul has not yet decided is
 * `pending` and stays out of production builds.
 */

/** Topics drawn from published work only (claims C4, C7, C10, C11, C13). */
export const mediaTopics = [
  { title: "Agency banking and the last mile", body: "How banks reach customers far from a branch through local agents." },
  { title: "Innovation and Nigeria's development", body: "The argument of Paul's 2023 essay, and what it asks of institutions." },
  { title: "How organisations really work", body: "Politics, bureaucracy and incentives inside companies." },
  { title: "Software for member institutions", body: "Turning a cooperative's policy manual into a system members and auditors can check." },
] as const;

/**
 * Photo usage terms. Drafted as a common editorial licence; Paul must
 * confirm them (research/open-questions.md, question 21) before they publish.
 */
export const photoTerms: { approval: Approval; items: string[] } = {
  approval: "pending",
  items: [
    "Use the photographs to accompany coverage of Paul Toje, his work or an event he takes part in.",
    "Crop and resize as needed. Don't otherwise alter, filter or composite them.",
    "Credit: “Courtesy of Paul Toje”, unless a photographer's credit is given with the file.",
    "Not for advertising, endorsements or merchandise without written permission.",
  ],
};

export const bioDownloadPath = "/media/bios.txt";
