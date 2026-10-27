import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { PendingBadge } from "@/components/PendingBadge";
import { ventureCategoryLabels } from "@/content/ventures";
import { getVentures } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import type { VentureCategory } from "@/lib/types";

export const metadata = pageMetadata({
  title: "Ventures and initiatives",
  description: "Organisations and initiatives Paul Toje has worked with, each labelled with his actual involvement.",
  path: "/ventures",
});

const order: VentureCategory[] = ["founded", "active", "professional", "community", "concept"];
const accent: Record<VentureCategory, string> = {
  founded: "bg-clay",
  active: "bg-forest-500",
  professional: "bg-gold-line",
  community: "bg-[#5d7f9a]",
  concept: "bg-ink-soft",
};

export default function VenturesPage() {
  const ventures = getVentures();
  const groups = order.map((c) => ({ c, items: ventures.filter((v) => v.category === c) })).filter((g) => g.items.length);

  return (
    <>
      <PageHero eyebrow="Ventures & initiatives" title={<>Who the work was with, <em className="text-gold-lite">and in what capacity.</em></>}>
        Employers, partners and Paul&apos;s own projects are kept apart. Being listed here does not mean Paul owns or leads an organisation unless it says so.
      </PageHero>

      <Container className="py-16 lg:py-24">
        <ul aria-label="Legend" className="mb-16 flex flex-wrap gap-x-8 gap-y-3 text-sm text-ink-soft">
          {groups.map(({ c }) => (
            <li key={c} className="flex items-center gap-2">
              <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${accent[c]}`} />
              {ventureCategoryLabels[c].title}
            </li>
          ))}
        </ul>

        {groups.map(({ c, items }, gi) => (
          <section key={c} className="mb-20 last:mb-0" aria-labelledby={`g-${c}`}>
            <header className="mb-8 grid gap-4 md:grid-cols-12">
              <p aria-hidden="true" className="headline text-6xl tabular-nums text-gold-line md:col-span-2">
                {String(gi + 1).padStart(2, "0")}
              </p>
              <div className="md:col-span-10">
                <h2 id={`g-${c}`} className="headline text-[length:var(--text-h3)] lg:text-5xl">
                  {ventureCategoryLabels[c].title}
                </h2>
                <p className="mt-2 text-ink-soft">{ventureCategoryLabels[c].blurb}</p>
              </div>
            </header>
            <ul className="divide-y divide-rule border-y border-rule md:ml-[16.66%]">
              {items.map((v) => (
                <li key={v.slug} className="group relative grid gap-4 py-8 md:grid-cols-12 md:gap-8">
                  <div className="flex items-start gap-4 md:col-span-5">
                    <span aria-hidden="true" className={`mt-3 h-3 w-3 shrink-0 rounded-full ${accent[c]}`} />
                    <div>
                      <h3 className="headline text-3xl">
                        {v.projectSlug ? (
                          <Link href={`/work/${v.projectSlug}`} className="after:absolute after:inset-0">
                            <span className="link-underline">{v.name}</span>
                          </Link>
                        ) : (
                          v.name
                        )}
                      </h3>
                      <div className="mt-3"><PendingBadge approval={v.approval} /></div>
                    </div>
                  </div>
                  <p className="leading-relaxed text-ink-soft md:col-span-4">{v.description}</p>
                  <div className="text-sm md:col-span-3">
                    <dl className="space-y-3">
                      <div><dt className="text-ink-soft">Paul&apos;s involvement</dt><dd className="font-semibold">{v.involvement}</dd></div>
                      <div><dt className="text-ink-soft">Stage</dt><dd className="font-semibold">{v.stage}</dd></div>
                    </dl>
                    {v.projectSlug && <p aria-hidden="true" className="mt-3 font-semibold text-forest-700">Case study →</p>}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </Container>
    </>
  );
}
