import type { Approval } from "@/lib/types";

/** Shown on draft content in preview builds. Production never renders pending items. */
export function PendingBadge({ approval, label = "Awaiting confirmation" }: { approval: Approval; label?: string }) {
  if (approval !== "pending") return null;
  return (
    <span className="inline-flex items-center gap-2 bg-pending-bg px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-pending-ink">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}
