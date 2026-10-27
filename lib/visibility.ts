import type { Approval } from "./types";

export type SiteMode = "production" | "preview";

export function siteMode(env: Record<string, string | undefined> = process.env): SiteMode {
  return env.SITE_MODE === "production" ? "production" : "preview";
}

export function isVisible(item: { approval: Approval }, mode: SiteMode = siteMode()): boolean {
  return mode === "preview" || item.approval === "approved";
}

export function visible<T extends { approval: Approval }>(items: readonly T[], mode: SiteMode = siteMode()): T[] {
  return items.filter((item) => isVisible(item, mode));
}
