import Link from "next/link";
import type { WritingEntry } from "@/lib/types";
import { formatDate, writingCategories } from "@/lib/writing-meta";
import { PendingBadge } from "./PendingBadge";

const coverTone: Record<WritingEntry["category"], string> = {
  "innovation-and-development": "bg-forest-700 text-ivory",
  "institutions-and-organisations": "bg-[#2b2a26] text-ivory",
  "financial-inclusion": "bg-[#7a3f27] text-ivory",
  "technology-and-systems": "bg-[#1d3a4a] text-ivory",
};

/** Typographic cover: the real title, set large. No stock imagery. */
export function WritingCover({ entry, size = "md" }: { entry: WritingEntry; size?: "md" | "lg" }) {
  return (
    <div aria-hidden="true" className={`relative flex h-full flex-col justify-between overflow-hidden p-7 sm:p-9 ${coverTone[entry.category]}`}>
      <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold-lite">{writingCategories[entry.category]}</span>
      <span className={`headline ${size === "lg" ? "text-[clamp(2.25rem,1.6rem+2.6vw,4rem)]" : "text-3xl"} leading-[1.02]`}>{entry.title}</span>
      <span className="absolute -bottom-10 -right-4 select-none font-[family-name:var(--font-display)] text-[12rem] leading-none text-white/5">“</span>
    </div>
  );
}

export function WritingCard({ entry, headingLevel = "h3", layout = "stack" }: { entry: WritingEntry; headingLevel?: "h2" | "h3"; layout?: "stack" | "row" }) {
  const Heading = headingLevel;
  return (
    <article className={`group relative grid gap-6 ${layout === "row" ? "border-t border-rule py-10 md:grid-cols-12 md:gap-10" : ""}`}>
      <div className={`${layout === "row" ? "aspect-[4/3] md:col-span-4" : "aspect-[4/3]"} overflow-hidden transition-transform duration-500 group-hover:-translate-y-1`}>
        <WritingCover entry={entry} />
      </div>
      <div className={layout === "row" ? "md:col-span-8 md:pt-2" : ""}>
        <p className="flex flex-wrap items-center gap-3 text-sm text-ink-soft">
          <time dateTime={entry.date}>{formatDate(entry.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{entry.canonical ? `Published on ${entry.canonical.platform}` : `${entry.readingMinutes} min read`}</span>
          <PendingBadge approval={entry.approval} />
        </p>
        <Heading className="headline mt-3 text-[length:var(--text-h3)]">
          <Link href={`/writing/${entry.slug}`} className="after:absolute after:inset-0">
            <span className="link-underline">{entry.title}</span>
          </Link>
        </Heading>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{entry.summary}</p>
      </div>
    </article>
  );
}
