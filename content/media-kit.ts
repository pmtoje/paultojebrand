import type { Approval } from "@/lib/types";

/**
 * Speaking & media kit additions. Biographies live in content/bio.ts and
 * topics in content/site.ts. Anything Paul has not decided stays `pending`.
 */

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

/**
 * Past speaking engagements and media appearances. Add one only with evidence
 * (a programme, recording or article) and record it in research/claim-register.md.
 */
export const appearances: { date: string; title: string; event: string; url?: string; approval: Approval }[] = [];

export const mediaKitPath = "/speaking/media-kit.txt";
