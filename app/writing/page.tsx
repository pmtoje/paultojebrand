import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { WritingExplorer } from "@/components/WritingExplorer";
import { getWriting, writingCategories } from "@/lib/writing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Writing and ideas",
  description: "Essays by Paul Toje on innovation, Nigeria's development, and how organisations really work.",
  path: "/writing",
});

export default function WritingPage() {
  const entries = getWriting();
  const used = [...new Set(entries.map((e) => e.category))];
  return (
    <>
      <PageHeader eyebrow="Writing" title="Ideas on innovation, institutions and development">
        Essays Paul has published, listed with their original titles and dates. Pieces first published elsewhere link to the original.
      </PageHeader>
      <Container className="py-16">
        <nav aria-label="Writing categories" className="mb-10">
          <ul className="flex flex-wrap gap-2 text-sm">
            {used.map((c) => (
              <li key={c}>
                <Link href={`/writing/category/${c}`} className="inline-flex min-h-11 items-center border border-rule px-4 hover:border-forest hover:text-forest">
                  {writingCategories[c]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <WritingExplorer entries={entries} categories={writingCategories} />
      </Container>
    </>
  );
}
