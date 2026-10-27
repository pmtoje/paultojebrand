import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PendingBadge } from "@/components/PendingBadge";
import { ArrowLink } from "@/components/ArrowLink";
import { JsonLd } from "@/components/JsonLd";
import { ProjectCard } from "@/components/ProjectCard";
import { categoryLabels, sectionHeadings, statusLabels } from "@/content/projects";
import { getProject, getProjects, undocumentedSections } from "@/lib/content";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import type { Project } from "@/lib/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata({ title: project.title, description: project.summary, path: `/work/${project.slug}`, type: "article" });
}

const order: (keyof Project["sections"])[] = [
  "overview", "problem", "context", "role", "organisation", "constraints", "execution", "delivered", "outcomes", "lessons", "status",
];

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const missing = undocumentedSections(project);
  const others = getProjects().filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <article>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: project.title, path: `/work/${project.slug}` },
        ])}
      />
      <header className="border-b border-rule">
        <Container className="py-16 sm:py-20">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-ink-muted">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/" className="link-underline">Home</Link> <span aria-hidden="true">/</span></li>
              <li><Link href="/work" className="link-underline">Work</Link> <span aria-hidden="true">/</span></li>
              <li aria-current="page" className="text-ink">{project.title}</li>
            </ol>
          </nav>
          <div className="flex flex-wrap items-center gap-3">
            <p className="eyebrow">{categoryLabels[project.category]}</p>
            <PendingBadge approval={project.approval} />
          </div>
          <h1 className="display mt-5 max-w-4xl text-4xl sm:text-6xl">{project.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">{project.summary}</p>

          <dl className="mt-12 grid gap-6 border-t border-rule pt-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div><dt className="text-ink-muted">Period</dt><dd className="mt-1 font-medium">{project.period}</dd></div>
            <div><dt className="text-ink-muted">Organisation</dt><dd className="mt-1 font-medium">{project.organisation}</dd></div>
            <div><dt className="text-ink-muted">Paul&apos;s role</dt><dd className="mt-1 font-medium">{project.role}</dd></div>
            <div><dt className="text-ink-muted">Status</dt><dd className="mt-1 font-medium">{statusLabels[project.status]}</dd></div>
          </dl>
        </Container>
      </header>

      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-8">
            {order.map((key) => {
              const body = project.sections[key];
              if (!body) return null;
              const asList = key === "delivered" && body.length > 1;
              return (
                <section key={key} aria-labelledby={`s-${key}`} className="mb-12">
                  <h2 id={`s-${key}`} className="eyebrow mb-4">{sectionHeadings[key]}</h2>
                  {asList ? (
                    <ul className="prose-editorial space-y-3">
                      {body.map((b) => <li key={b.slice(0, 32)}>{b}</li>)}
                    </ul>
                  ) : (
                    <div className="prose-editorial">{body.map((b) => <p key={b.slice(0, 32)}>{b}</p>)}</div>
                  )}
                </section>
              );
            })}

            <section aria-labelledby="s-evidence" className="mb-12">
              <h2 id="s-evidence" className="eyebrow mb-4">Evidence and references</h2>
              <ul className="space-y-4">
                {project.evidence.map((e) => (
                  <li key={e.label} className="border-l-2 border-gold-line pl-4">
                    {e.url ? <ArrowLink href={e.url} external>{e.label}</ArrowLink> : <span className="font-medium">{e.label}</span>}
                    <p className="mt-1 text-sm text-ink-muted">{e.note}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="md:col-span-4" aria-label="Documentation status">
            {missing.length > 0 && (
              <div className="border border-dashed border-gold-line bg-surface p-6 md:sticky md:top-24">
                <h2 className="font-serif text-xl">Still being documented</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  These parts of the case study will be added once they can be verified and cleared for publication:
                </p>
                <ul className="mt-4 space-y-1 text-sm">
                  {missing.map((m) => <li key={m}>— {sectionHeadings[m]}</li>)}
                </ul>
              </div>
            )}
            {project.tags.length > 0 && (
              <div className="mt-8">
                <h2 className="eyebrow mb-3">Topics</h2>
                <ul className="flex flex-wrap gap-2">
                  {project.tags.map((t) => <li key={t} className="border border-rule px-3 py-1 text-sm">{t}</li>)}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </Container>

      {others.length > 0 && (
        <Container className="pb-8">
          <h2 className="eyebrow mb-6 border-t border-rule pt-6">More work</h2>
          <ul className="grid gap-6 md:grid-cols-2">
            {others.map((p) => <li key={p.slug}><ProjectCard project={p} /></li>)}
          </ul>
        </Container>
      )}
    </article>
  );
}
