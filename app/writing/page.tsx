import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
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
      <PageHero eyebrow="Writing" title={<>Ideas on innovation, institutions <em className="text-gold-lite">and development.</em></>}>
        Essays Paul has published, with their original titles and dates. Pieces first published elsewhere link to the original.
      </PageHero>
      <Container className="py-16 lg:py-24">
        <nav aria-label="Writing categories" className="mb-12">
          <ul className="flex flex-wrap gap-3 text-sm">
            {used.map((c) => (
              <li key={c}>
                <Link href={`/writing/category/${c}`} className="inline-flex min-h-11 items-center rounded-full border border-rule px-5 font-medium hover:border-forest-700 hover:text-forest-700">
                  {writingCategories[c]}
                </Link>
              </li>
            ))}
            <li className="sm:ml-auto">
              <a href="/feed.xml" type="application/atom+xml" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-rule px-5 font-medium hover:border-forest-700 hover:text-forest-700">
                <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-current"><circle cx="3" cy="13" r="2" /><path d="M1 7a8 8 0 0 1 8 8H7a6 6 0 0 0-6-6zm0-5.5A13.5 13.5 0 0 1 14.5 15h-2A11.5 11.5 0 0 0 1 3.5z" /></svg>
                Subscribe by feed
              </a>
            </li>
          </ul>
        </nav>
        <WritingExplorer entries={entries} categories={writingCategories} />
      </Container>
    </>
  );
}
