import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { PendingBadge } from "@/components/PendingBadge";
import { ArrowLink } from "@/components/ArrowLink";
import { ButtonLink } from "@/components/ButtonLink";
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
      <PageHero eyebrow="Principles" title={<>How the work <em className="text-gold-lite">gets done.</em></>}>
        Each principle points to the project or essay it comes from.
      </PageHero>
      <Container className="py-16 lg:py-24">
        {principles.length > 0 ? (
          <ol>
            {principles.map((p, i) => (
              <li key={p.title} className="grid gap-6 border-t border-rule py-14 lg:grid-cols-12">
                <p aria-hidden="true" className="display text-[clamp(4.5rem,3rem+5vw,9rem)] leading-none text-gold-line lg:col-span-3">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-4">
                    <h2 className="headline text-[length:var(--text-h3)] lg:text-5xl">{p.title}</h2>
                    <PendingBadge approval={p.approval} />
                  </div>
                  <p className="prose-editorial mt-6 text-ink-soft">{p.body}</p>
                </div>
                <p className="text-sm lg:col-span-3 lg:pt-4">
                  <span className="eyebrow mb-3 flex">Seen in</span>
                  <ArrowLink href={p.evidence.href} className="text-forest-700">{p.evidence.label}</ArrowLink>
                </p>
              </li>
            ))}
          </ol>
        ) : (
          <div className="grid gap-10 lg:grid-cols-12">
            <p className="headline text-[length:var(--text-h2)] lg:col-span-8">
              This page is being written with Paul.
            </p>
            <div className="lg:col-span-4 lg:pt-4">
              <p className="lead text-ink-soft">Until then, his essays and case studies are the best guide to how he works.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <ButtonLink href="/writing">Read the writing</ButtonLink>
                <ButtonLink href="/work" variant="outline">See the work</ButtonLink>
              </div>
            </div>
          </div>
        )}
      </Container>
    </>
  );
}
