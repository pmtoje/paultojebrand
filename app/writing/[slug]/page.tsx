import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import { ArrowLink } from "@/components/ArrowLink";
import { JsonLd } from "@/components/JsonLd";
import { PendingBadge } from "@/components/PendingBadge";
import { ShareLinks } from "@/components/ShareLinks";
import { WritingCard, WritingCover } from "@/components/WritingCard";
import { formatDate, getWriting, getWritingEntry, relatedWriting, writingCategories } from "@/lib/writing";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site-url";
import { site } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getWriting().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const entry = getWritingEntry((await params).slug);
  if (!entry) return {};
  const meta = pageMetadata({
    title: entry.title,
    description: entry.summary,
    path: `/writing/${entry.slug}`,
    type: "article",
    canonical: entry.canonical?.url,
  });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: entry.date, authors: [site.name], tags: entry.tags } };
}

export default async function WritingEntryPage({ params }: { params: Promise<{ slug: string }> }) {
  const entry = getWritingEntry((await params).slug);
  if (!entry) notFound();
  const related = relatedWriting(entry, getWriting());
  const url = absoluteUrl(`/writing/${entry.slug}`);

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: entry.title,
          datePublished: entry.date,
          author: { "@type": "Person", name: site.name, url: absoluteUrl("/") },
          description: entry.summary,
          url: entry.canonical?.url ?? url,
          keywords: entry.tags.join(", "),
          ...(entry.canonical ? { publisher: { "@type": "Organization", name: entry.canonical.platform } } : {}),
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Writing", path: "/writing" },
          { name: entry.title, path: `/writing/${entry.slug}` },
        ])}
      />
      <header className="on-dark bg-forest-900 text-ivory">
        <Container className="grid gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="mb-12 text-sm text-ivory/70">
              <ol className="flex flex-wrap gap-2">
                <li><Link href="/writing" className="link-underline">Writing</Link> <span aria-hidden="true">/</span></li>
                <li>
                  <Link href={`/writing/category/${entry.category}`} className="link-underline">{writingCategories[entry.category]}</Link>
                </li>
              </ol>
            </nav>
            <h1 className="display text-[length:var(--text-h1)]">{entry.title}</h1>
            <p className="lead mt-8 max-w-2xl text-ivory/80">{entry.summary}</p>
            <p className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ivory/75">
              <span>By {site.name}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={entry.date}>{formatDate(entry.date)}</time>
              {entry.readingMinutes && (<><span aria-hidden="true">·</span><span>{entry.readingMinutes} min read</span></>)}
              <PendingBadge approval={entry.approval} />
            </p>
          </div>
          <div className="aspect-[4/3] lg:col-span-5">
            <WritingCover entry={entry} size="lg" />
          </div>
        </Container>
      </header>

      <Container className="py-16 lg:py-24">
        <div className="mx-auto max-w-3xl">
          {entry.html ? (
            <div className="prose-editorial dropcap" dangerouslySetInnerHTML={{ __html: entry.html }} />
          ) : entry.canonical ? (
            <div className="bg-paper p-8 sm:p-12">
              <p className="eyebrow">Originally published on {entry.canonical.platform}</p>
              <p className="headline mt-6 text-[clamp(1.5rem,1.2rem+1vw,2.1rem)] leading-snug">
                The full essay lives on {entry.canonical.platform}, under Paul&apos;s own account.
              </p>
              <p className="mt-8">
                <ArrowLink href={entry.canonical.url} external className="text-lg text-forest-700">
                  Read on {entry.canonical.platform}
                </ArrowLink>
              </p>
            </div>
          ) : null}

          {entry.tags.length > 0 && (
            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Tags">
              {entry.tags.map((t) => <li key={t} className="rounded-full border border-rule px-4 py-1.5 text-sm">{t}</li>)}
            </ul>
          )}

          <div className="mt-12 border-t border-rule pt-8">
            <ShareLinks url={entry.canonical?.url ?? url} title={entry.title} />
          </div>
        </div>
      </Container>

      {related.length > 0 && (
        <section aria-labelledby="related" className="bg-paper py-16 lg:py-20">
          <Container>
            <h2 id="related" className="eyebrow mb-4">Related writing</h2>
            <ul>{related.map((r) => <li key={r.slug}><WritingCard entry={r} layout="row" /></li>)}</ul>
          </Container>
        </section>
      )}
    </article>
  );
}
