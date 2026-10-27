import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import { ArrowLink } from "@/components/ArrowLink";
import { JsonLd } from "@/components/JsonLd";
import { PendingBadge } from "@/components/PendingBadge";
import { ShareLinks } from "@/components/ShareLinks";
import { WritingCard } from "@/components/WritingCard";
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
      <header className="border-b border-rule">
        <Container narrow className="py-16 sm:py-20">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-ink-muted">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/writing" className="link-underline">Writing</Link> <span aria-hidden="true">/</span></li>
              <li>
                <Link href={`/writing/category/${entry.category}`} className="link-underline">{writingCategories[entry.category]}</Link>
              </li>
            </ol>
          </nav>
          <h1 className="display text-4xl sm:text-5xl">{entry.title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-ink-muted">{entry.summary}</p>
          <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-muted">
            <span>By {site.name}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={entry.date}>{formatDate(entry.date)}</time>
            {entry.readingMinutes && (<><span aria-hidden="true">·</span><span>{entry.readingMinutes} min read</span></>)}
            <PendingBadge approval={entry.approval} />
          </p>
        </Container>
      </header>

      <Container narrow className="py-12">
        {entry.html ? (
          <div className="prose-editorial" dangerouslySetInnerHTML={{ __html: entry.html }} />
        ) : entry.canonical ? (
          <div className="border-l-4 border-forest bg-surface p-6 sm:p-8">
            <p className="font-serif text-xl leading-relaxed">
              This essay was first published on {entry.canonical.platform}. The full text lives there, under Paul&apos;s own account.
            </p>
            <p className="mt-6">
              <ArrowLink href={entry.canonical.url} external>
                Read on {entry.canonical.platform}
              </ArrowLink>
            </p>
          </div>
        ) : null}

        {entry.tags.length > 0 && (
          <ul className="mt-10 flex flex-wrap gap-2" aria-label="Tags">
            {entry.tags.map((t) => <li key={t} className="border border-rule px-3 py-1 text-sm">{t}</li>)}
          </ul>
        )}

        <div className="mt-12 border-t border-rule pt-8">
          <ShareLinks url={entry.canonical?.url ?? url} title={entry.title} />
        </div>
      </Container>

      {related.length > 0 && (
        <Container narrow className="pb-8">
          <h2 className="eyebrow mb-2 border-t border-rule pt-6">Related writing</h2>
          <ul>{related.map((r) => <li key={r.slug}><WritingCard entry={r} /></li>)}</ul>
        </Container>
      )}
    </article>
  );
}
