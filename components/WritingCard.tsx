import Link from "next/link";
import type { WritingEntry } from "@/lib/types";
import { formatDate, writingCategories } from "@/lib/writing-meta";
import { PendingBadge } from "./PendingBadge";

export function WritingCard({ entry, headingLevel = "h3" }: { entry: WritingEntry; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="relative grid gap-2 border-t border-rule py-6 md:grid-cols-12 md:gap-6">
      <div className="text-sm text-ink-muted md:col-span-3">
        <time dateTime={entry.date}>{formatDate(entry.date)}</time>
        <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold">{writingCategories[entry.category]}</p>
      </div>
      <div className="md:col-span-9">
        <Heading className="font-serif text-2xl leading-snug">
          <Link href={`/writing/${entry.slug}`} className="after:absolute after:inset-0">
            <span className="link-underline">{entry.title}</span>
          </Link>
        </Heading>
        <p className="mt-2 leading-relaxed text-ink-muted">{entry.summary}</p>
        <p className="mt-3 flex flex-wrap items-center gap-3 text-sm text-ink-muted">
          {entry.canonical ? <span>Published on {entry.canonical.platform}</span> : <span>{entry.readingMinutes} min read</span>}
          <PendingBadge approval={entry.approval} />
        </p>
      </div>
    </article>
  );
}
