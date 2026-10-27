import type { Approval } from "@/lib/types";

/** Shown on draft content in preview mode. Production never renders pending items. */
export function PendingBadge({ approval }: { approval: Approval }) {
  if (approval !== "pending") return null;
  return (
    <span className="inline-flex items-center rounded-sm bg-pending-bg px-2 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wider text-pending-ink">
      Awaiting confirmation
    </span>
  );
}
