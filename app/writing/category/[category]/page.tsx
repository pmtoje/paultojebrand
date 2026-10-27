import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { WritingCard } from "@/components/WritingCard";
import { ArrowLink } from "@/components/ArrowLink";
import { getWriting, writingCategories } from "@/lib/writing";
import { pageMetadata } from "@/lib/seo";
import type { WritingCategory } from "@/lib/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...new Set(getWriting().map((e) => e.category))].map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const label = writingCategories[category as WritingCategory];
  if (!label) return {};
  return pageMetadata({ title: `${label}: writing`, description: `Paul Toje's writing on ${label.toLowerCase()}.`, path: `/writing/category/${category}` });
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const label = writingCategories[category as WritingCategory];
  const entries = getWriting().filter((e) => e.category === category);
  if (!label || entries.length === 0) notFound();
  return (
    <>
      <PageHeader eyebrow="Writing · Category" title={label} />
      <Container className="py-16">
        <ul>
          {entries.map((e) => <li key={e.slug}><WritingCard entry={e} headingLevel="h2" /></li>)}
        </ul>
        <p className="mt-10"><ArrowLink href="/writing">All writing</ArrowLink></p>
      </Container>
    </>
  );
}
