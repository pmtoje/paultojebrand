import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Masthead } from "@/components/ui";
import { formatDate, getPerspectives, perspectiveCategories } from "@/lib/perspectives";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import type { PerspectiveCategory } from "@/lib/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...new Set(getPerspectives().map((e) => e.category))].map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const c = (await params).category as PerspectiveCategory;
  const label = perspectiveCategories[c];
  if (!label) return {};
  return pageMetadata({ title: `${label} — Perspectives`, description: `Perspectives by Paul Toje on ${label.toLowerCase()}.`, path: `/perspectives/category/${c}` });
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const c = (await params).category as PerspectiveCategory;
  const label = perspectiveCategories[c];
  if (!label) notFound();
  const entries = getPerspectives().filter((e) => e.category === c);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Perspectives", path: "/perspectives" }, { name: label, path: `/perspectives/category/${c}` }])} />
      <Masthead
        label="Perspectives · Category"
        title={label}
        breadcrumb={
          <nav aria-label="Breadcrumb" className="mb-10 text-sm text-ink-soft">
            <Link href="/perspectives" className="link">
              Perspectives
            </Link>{" "}
            <span aria-hidden="true">/</span> {label}
          </nav>
        }
      />
      <div className="wrap py-14 lg:py-20">
        <ol className="border-t border-ink">
          {entries.map((e) => (
            <li key={e.slug} className="border-b border-rule py-8">
              <p className="caption">{formatDate(e.date)}</p>
              <h2 className="headline mt-2 text-[clamp(1.6rem,1.3rem+1vw,2.25rem)]">
                <Link href={`/perspectives/${e.slug}`} className="hover:underline hover:decoration-1 hover:underline-offset-4">
                  {e.title}
                </Link>
              </h2>
              <p className="mt-3 max-w-2xl text-ink-soft">{e.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
