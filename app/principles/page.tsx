import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { PendingBadge } from "@/components/PendingBadge";
import { ArrowLink } from "@/components/ArrowLink";
import { getPrinciples } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Principles and perspective",
  description: "The working principles behind Paul Toje's work, each tied to a documented project or essay.",
  path: "/principles",
});

export default function PrinciplesPage() {
  const principles = getPrinciples();
  return (
    <>
      <PageHeader eyebrow="Principles" title="How the work gets done">
        Each principle points to the project or essay it comes from.
      </PageHeader>
      <Container className="py-16">
        {principles.length > 0 ? (
          <ol className="divide-y divide-rule border-y border-rule">
            {principles.map((p, i) => (
              <li key={p.title} className="grid gap-4 py-10 md:grid-cols-12">
                <p className="display text-5xl text-gold-line md:col-span-2" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <div className="md:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-serif text-3xl">{p.title}</h2>
                    <PendingBadge approval={p.approval} />
                  </div>
                  <p className="prose-editorial mt-4">{p.body}</p>
                </div>
                <p className="text-sm md:col-span-3 md:pt-3">
                  <span className="block text-ink-muted">Seen in</span>
                  <ArrowLink href={p.evidence.href}>{p.evidence.label}</ArrowLink>
                </p>
              </li>
            ))}
          </ol>
        ) : (
          <div className="max-w-2xl border-l-4 border-gold-line bg-surface p-8">
            <p className="font-serif text-2xl">This page is being written with Paul.</p>
            <p className="mt-3 text-ink-muted">Until then, his essays are the best guide to how he thinks.</p>
            <p className="mt-6"><ArrowLink href="/writing">Read the writing</ArrowLink></p>
          </div>
        )}
      </Container>
    </>
  );
}
