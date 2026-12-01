import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PerspectiveExplorer } from "@/components/PerspectiveExplorer";
import { Masthead } from "@/components/ui";
import { getPerspectives, perspectiveCategories } from "@/lib/perspectives";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Perspectives",
  description: "Essays, notes and commentary by Paul Toje on banking, fintech, credit, product strategy, financial inclusion and institutions in Africa.",
  path: "/perspectives",
});

export default function PerspectivesPage() {
  const entries = getPerspectives();
  const used = [...new Set(entries.map((e) => e.category))];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Perspectives", path: "/perspectives" }])} />
      <Masthead label="Perspectives" title={<>Thinking <em>out loud.</em></>}>
        The central archive of Paul&apos;s ideas: original essays, and pieces first published on Medium, LinkedIn and X, with their original titles, dates and links.
      </Masthead>
      <div className="wrap py-14 lg:py-20">
        <nav aria-label="Perspective categories" className="mb-12 flex flex-wrap items-center gap-x-8 gap-y-3">
          {used.map((c) => (
            <Link key={c} href={`/perspectives/category/${c}`} className="link inline-flex min-h-11 items-center text-[0.9375rem]">
              {perspectiveCategories[c]}
            </Link>
          ))}
          <a href="/feed.xml" type="application/atom+xml" className="link ml-auto inline-flex min-h-11 items-center gap-2 text-[0.9375rem]">
            <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-current">
              <circle cx="3" cy="13" r="2" />
              <path d="M1 7a8 8 0 0 1 8 8H7a6 6 0 0 0-6-6zm0-5.5A13.5 13.5 0 0 1 14.5 15h-2A11.5 11.5 0 0 0 1 3.5z" />
            </svg>
            Subscribe by feed
          </a>
        </nav>
          <PerspectiveExplorer entries={entries} />
      </div>
    </>
  );
}
