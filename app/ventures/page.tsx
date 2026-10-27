import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { PendingBadge } from "@/components/PendingBadge";
import { SectionHeading } from "@/components/SectionHeading";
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

export default function VenturesPage() {
  const ventures = getVentures();
  const groups = order.map((c) => ({ c, items: ventures.filter((v) => v.category === c) })).filter((g) => g.items.length);

  return (
    <>
      <PageHeader eyebrow="Ventures & initiatives" title="Who the work was with, and in what capacity">
        Employers, partners and Paul&apos;s own projects are kept apart. Appearing on this page does not mean Paul owns or leads an organisation unless it says so.
      </PageHeader>
      <Container className="py-16">
        {groups.map(({ c, items }, gi) => (
          <section key={c} className="mb-16" aria-labelledby={`g-${c}`}>
            <SectionHeading index={String(gi + 1).padStart(2, "0")} eyebrow="Category" title={ventureCategoryLabels[c].title} id={`g-${c}`}>
              {ventureCategoryLabels[c].blurb}
            </SectionHeading>
            <ul className="grid gap-6 md:grid-cols-2">
              {items.map((v) => (
                <li key={v.slug} className="flex flex-col border border-rule bg-surface p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-serif text-2xl">{v.name}</h3>
                    <PendingBadge approval={v.approval} />
                  </div>
                  <p className="mt-3 flex-1 leading-relaxed text-ink-muted">{v.description}</p>
                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-rule pt-4 text-sm">
                    <div><dt className="text-ink-muted">Paul&apos;s involvement</dt><dd className="mt-1 font-medium">{v.involvement}</dd></div>
                    <div><dt className="text-ink-muted">Stage</dt><dd className="mt-1 font-medium">{v.stage}</dd></div>
                  </dl>
                  {v.projectSlug && (
                    <Link href={`/work/${v.projectSlug}`} className="mt-4 text-sm font-medium text-forest underline underline-offset-2">
                      Read the case study<span className="sr-only">: {v.name}</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </Container>
    </>
  );
}
