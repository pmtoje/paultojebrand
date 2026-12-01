import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PendingBadge } from "@/components/PendingBadge";
import { ShareLinks } from "@/components/ShareLinks";
import { Monogram } from "@/components/brand/Monogram";
import { ArrowLink } from "@/components/ui";
import { bio } from "@/content/bio";
import { site } from "@/content/site";
import { formatDate, getPerspective, getPerspectives, perspectiveCategories, perspectiveKinds, publishStateLabels, relatedPerspectives } from "@/lib/perspectives";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site-url";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPerspectives().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const entry = getPerspective((await params).slug);
  if (!entry) return {};
  const meta = pageMetadata({ title: entry.title, description: entry.summary, path: `/perspectives/${entry.slug}`, type: "article", canonical: entry.canonical?.url });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: "article", publishedTime: entry.date, modifiedTime: entry.updated ?? entry.date, authors: [site.name], tags: entry.tags },
  };
}

export default async function PerspectivePage({ params }: { params: Promise<{ slug: string }> }) {
  const entry = getPerspective((await params).slug);
  if (!entry) notFound();
  const related = relatedPerspectives(entry, getPerspectives());
  const url = absoluteUrl(`/perspectives/${entry.slug}`);
  const shareUrl = entry.canonical?.url ?? url;

  return (
    <article>
      {entry.html && <div className="reading-progress" aria-hidden="true" />}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: entry.title,
          datePublished: entry.date,
          dateModified: entry.updated ?? entry.date,
          author: { "@type": "Person", "@id": `${absoluteUrl("/")}#person`, name: site.name, url: absoluteUrl("/") },
          description: entry.summary,
          url: entry.canonical?.url ?? url,
          mainEntityOfPage: url,
          articleSection: perspectiveCategories[entry.category],
          keywords: entry.tags.join(", "),
          ...(entry.citations.length ? { citation: entry.citations.map((c) => c.url ?? c.label) } : {}),
          ...(entry.canonical ? { publisher: { "@type": "Organization", name: entry.canonical.platform } } : {}),
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Perspectives", path: "/perspectives" },
          { name: entry.title, path: `/perspectives/${entry.slug}` },
        ])}
      />

      <header className="border-b border-rule">
        <div className="wrap pb-14 pt-10 sm:pb-20 sm:pt-14">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link href="/perspectives" className="link">
                  Perspectives
                </Link>{" "}
                <span aria-hidden="true">/</span>
              </li>
              <li>
                <Link href={`/perspectives/category/${entry.category}`} className="link">
                  {perspectiveCategories[entry.category]}
                </Link>
              </li>
            </ol>
          </nav>
          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <p className="folio lg:col-span-3 lg:pt-5">{perspectiveKinds[entry.kind]}</p>
            <div className="lg:col-span-9">
              <h1 className="display max-w-[20ch] text-[length:var(--text-h1)]">{entry.title}</h1>
              <p className="lead mt-8 max-w-2xl text-ink-soft">{entry.summary}</p>
              <p className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-soft">
                <span>By {site.name}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={entry.date}>{formatDate(entry.date)}</time>
                {entry.updated && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      Updated <time dateTime={entry.updated}>{formatDate(entry.updated)}</time>
                    </span>
                  </>
                )}
                {entry.readingMinutes && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{entry.readingMinutes} min read</span>
                  </>
                )}
                <PendingBadge approval={entry.approval} label={`${publishStateLabels[entry.state]} · Awaiting confirmation`} />
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="wrap grid gap-14 py-14 lg:grid-cols-12 lg:py-20">
        <aside className="order-2 lg:order-1 lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <ShareLinks url={shareUrl} title={entry.title} />
            {entry.tags.length > 0 && (
              <div className="mt-10">
                <h2 className="label text-ink-soft">Tags</h2>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-soft" aria-label="Tags">
                  {entry.tags.map((t) => (
                    <li key={t}>#{t.replace(/\s+/g, "")}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>

        <div className="order-1 max-w-[42rem] lg:order-2 lg:col-span-7">
          {entry.html ? (
            <div className="prose-article" dangerouslySetInnerHTML={{ __html: entry.html }} />
          ) : entry.canonical ? (
            <div className="border-l-2 border-bronze py-2 pl-6 sm:pl-8">
              <p className="label text-bronze-ink">Originally published on {entry.canonical.platform}</p>
              <p className="headline mt-5 text-[clamp(1.5rem,1.2rem+1vw,2.1rem)]">The full piece lives on {entry.canonical.platform}, under Paul&apos;s own account.</p>
              <p className="mt-8">
                <ArrowLink href={entry.canonical.url} external>
                  Read on {entry.canonical.platform}
                </ArrowLink>
              </p>
            </div>
          ) : null}

          {entry.citations.length > 0 && (
            <section aria-labelledby="sources" className="mt-16 border-t border-rule pt-8">
              <h2 id="sources" className="label text-ink-soft">
                Sources
              </h2>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-[0.9375rem] text-ink-soft marker:text-bronze-ink">
                {entry.citations.map((c) => (
                  <li key={c.label}>
                    {c.url ? (
                      <a href={c.url} target="_blank" rel="noopener noreferrer" className="link">
                        {c.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      c.label
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section aria-label="About the author" className="mt-16 grid grid-cols-[3.5rem_1fr] gap-5 border-t border-ink pt-8">
            <Monogram className="h-14 w-14 text-forest" />
            <div>
              <p className="font-semibold">{site.name}</p>
              <p className="mt-2 text-[0.9375rem] text-ink-soft">{bio.short}</p>
              <p className="mt-4">
                <ArrowLink href="/about">About Paul</ArrowLink>
              </p>
            </div>
          </section>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related" className="bg-paper py-16 lg:py-24">
          <div className="wrap">
            <h2 id="related" className="folio">
              Related perspectives
            </h2>
            <ul className="mt-10 grid gap-10 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug} className="border-t border-ink pt-5">
                  <p className="label text-bronze-ink">{perspectiveCategories[r.category]}</p>
                  <h3 className="headline mt-3 text-[1.5rem]">
                    <Link href={`/perspectives/${r.slug}`} className="hover:underline hover:decoration-1 hover:underline-offset-4">
                      {r.title}
                    </Link>
                  </h3>
                  <p className="caption mt-3">{formatDate(r.date)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
