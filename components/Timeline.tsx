import Link from "next/link";
import { milestones } from "@/content/site";

/** Verified milestones: horizontal rail on desktop, vertical on mobile. */
export function Timeline({ dark = false }: { dark?: boolean }) {
  return (
    <div className="relative">
      <div aria-hidden="true" className={`absolute left-[5px] top-2 h-[calc(100%-1rem)] w-px md:left-0 md:top-[5px] md:h-px md:w-full ${dark ? "bg-gold-lite/40" : "bg-gold-line/60"}`} />
    <ol className="relative grid gap-12 md:grid-cols-4 md:gap-8">
      {milestones.map((m) => (
        <li key={m.href} className="relative pl-10 md:pl-0 md:pt-12">
          <span aria-hidden="true" className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-clay ring-4 ring-clay/20 md:top-0" />
          <p className={`headline text-6xl tabular-nums leading-none md:text-7xl ${dark ? "text-ivory" : "text-forest-700"}`}>{m.year}</p>
          <p className={`mt-4 text-xs font-semibold uppercase tracking-[0.14em] ${dark ? "text-gold-lite" : "text-gold-ink"}`}>
            {m.date} · {m.kind}
          </p>
          <h3 className="headline mt-3 text-2xl">
            <Link href={m.href} className="link-underline">
              {m.title}
            </Link>
          </h3>
          <p className={`mt-2 leading-relaxed ${dark ? "text-ivory/75" : "text-ink-soft"}`}>{m.body}</p>
        </li>
      ))}
    </ol>
    </div>
  );
}
