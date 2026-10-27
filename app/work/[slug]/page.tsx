import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PendingBadge } from "@/components/PendingBadge";
import { ArrowLink } from "@/components/ArrowLink";
import { JsonLd } from "@/components/JsonLd";
import { ProjectCover } from "@/components/ProjectCover";
import { DeviceFigure } from "@/components/visuals/Devices";
import { AgencyDiagram } from "@/components/visuals/AgencyDiagram";
import { NigeriaMap } from "@/components/visuals/NigeriaMap";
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

type Key = keyof Project["sections"];
const order: Key[] = ["overview", "problem", "context", "role", "organisation", "constraints", "execution", "delivered", "outcomes", "lessons", "status"];

function Section({ id, title, body }: { id: Key; title: string; body: string[] }) {
  const asList = id === "delivered" && body.length > 1;
  return (
    <section id={id} aria-labelledby={`h-${id}`} className="grid gap-4 border-t border-rule py-12 md:grid-cols-12 md:gap-8">
      <h2 id={`h-${id}`} className="eyebrow self-start md:col-span-3 md:pt-2">
        {title}
      </h2>
      <div className="md:col-span-9">
        {asList ? (
          <ul className="prose-editorial">{body.map((b) => <li key={b.slice(0, 32)}>{b}</li>)}</ul>
        ) : (
          <div className="prose-editorial">{body.map((b) => <p key={b.slice(0, 32)}>{b}</p>)}</div>
        )}
      </div>
    </section>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const all = getProjects();
  const missing = undocumentedSections(project);
  const documented = order.filter((k) => project.sections[k]);
  const next = all[(all.findIndex((p) => p.slug === project.slug) + 1) % all.length];

  return (
    <article>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: project.title, path: `/work/${project.slug}` },
        ])}
      />

      {/* Hero */}
      <header className="on-dark bg-forest-900 text-ivory">
        <Container className="pb-14 pt-12 sm:pt-16">
          <nav aria-label="Breadcrumb" className="mb-12 text-sm text-ivory/70">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/" className="link-underline">Home</Link> <span aria-hidden="true">/</span></li>
              <li><Link href="/work" className="link-underline">Work</Link> <span aria-hidden="true">/</span></li>
              <li aria-current="page" className="text-ivory">{project.title}</li>
            </ol>
          </nav>
          <div className="flex flex-wrap items-center gap-4">
            <p className="eyebrow">{categoryLabels[project.category]}</p>
            <PendingBadge approval={project.approval} />
          </div>
          <h1 className="display mt-6 max-w-5xl text-[length:var(--text-h1)]">{project.title}</h1>
          <p className="headline mt-8 max-w-3xl text-[clamp(1.4rem,1.1rem+1vw,2rem)] italic text-gold-lite">{project.tagline}</p>

          <dl className="mt-14 grid gap-8 border-t border-ivory/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Period", project.period],
              ["Organisation", project.organisation],
              ["Paul's role", project.role],
              ["Status", statusLabels[project.status]],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ivory/60">{k}</dt>
                <dd className="mt-2 text-lg leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </header>

      {/* Lead visual */}
      {project.cover === "gosa" && (
        <div className="bg-forest-800">
          <Container className="pb-0 pt-4">
            <div className="aspect-[4/3] max-h-[44rem] w-full sm:aspect-[16/8]">
              <ProjectCover project={project} priority />
            </div>
          </Container>
        </div>
      )}
      {project.cover === "agency" && (
        <section aria-label="How agency banking works" className="on-dark bg-forest-950 py-20 text-ivory">
          <Container>
            <AgencyDiagram />
          </Container>
        </section>
      )}
      {project.cover === "bordo" && (
        <section aria-label="Location" className="on-dark bg-[#1a2c22] py-14 text-ivory">
          <Container className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <NigeriaMap tone="dark" highlight={["jigawa", "lagos"]} label="Map of Nigeria marking Jigawa State in the north and Lagos in the south-west" className="w-full" />
            </div>
            <p className="text-sm leading-relaxed text-ivory/75 lg:col-span-4">
              Bordo Village is in Jigawa State, in the far north of Nigeria. The marker shows the state capital, Dutse. Bordo&apos;s exact location is not given in the sources.
            </p>
          </Container>
        </section>
      )}

      {/* Facts strip */}
      {project.facts && (
        <section aria-labelledby="facts" className="bg-paper">
          <Container className="py-14">
            <h2 id="facts" className="sr-only">Documented facts</h2>
            <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
              {project.facts.items.map((f) => (
                <div key={f.label} className="border-l-2 border-gold-line pl-5">
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <span className="display block text-[clamp(2.75rem,2rem+3vw,5rem)] text-forest-700">{f.value}</span>
                    <span className="mt-2 block leading-snug text-ink-soft">{f.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-sm text-ink-soft">Source: {project.facts.source}</p>
          </Container>
        </section>
      )}

      {/* Body */}
      <Container className="grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <aside className="lg:col-span-3" aria-label="On this page">
          <nav className="lg:sticky lg:top-28">
            <p className="eyebrow mb-5">On this page</p>
            <ol className="space-y-2 text-sm">
              {documented.map((k) => (
                <li key={k}>
                  <a href={`#${k}`} className="link-underline text-ink-soft hover:text-ink">{sectionHeadings[k]}</a>
                </li>
              ))}
              {project.gallery && <li><a href="#gallery" className="link-underline text-ink-soft hover:text-ink">Screens</a></li>}
              <li><a href="#sources" className="link-underline text-ink-soft hover:text-ink">Sources</a></li>
            </ol>
          </nav>
        </aside>

        <div className="lg:col-span-9">
          {documented.map((k) => (
            <Section key={k} id={k} title={sectionHeadings[k]} body={project.sections[k]!} />
          ))}

          {project.gallery && (
            <section id="gallery" aria-labelledby="h-gallery" className="border-t border-rule py-12">
              <h2 id="h-gallery" className="eyebrow mb-10">Screens from the system</h2>
              <div className="grid items-center gap-x-8 gap-y-14 md:grid-cols-6">
                {project.gallery.map((img, i) => (
                  <DeviceFigure
                    key={img.src}
                    image={img}
                    sizes={img.device === "desktop" ? "(min-width: 1024px) 45vw, 95vw" : "(min-width: 1024px) 20vw, 70vw"}
                    className={img.device === "mobile" ? "md:col-span-2" : i >= project.gallery!.length - 2 ? "md:col-span-3" : "md:col-span-4"}
                  />
                ))}
              </div>
            </section>
          )}

          <section id="sources" aria-labelledby="h-sources" className="grid gap-8 border-t border-rule py-12 md:grid-cols-2">
            <div>
              <h2 id="h-sources" className="eyebrow mb-6">Evidence and sources</h2>
              <ul className="space-y-5">
                {project.evidence.map((e) => (
                  <li key={e.label} className="border-l-2 border-forest-700 pl-4">
                    {e.url ? <ArrowLink href={e.url} external className="text-forest-700">{e.label}</ArrowLink> : <span className="font-semibold">{e.label}</span>}
                    <p className="mt-1 text-sm text-ink-soft">{e.note}</p>
                  </li>
                ))}
              </ul>
            </div>
            {missing.length > 0 && (
              <div className="bg-paper p-7" role="complementary" aria-label="Documentation status">
                <h2 className="headline text-2xl">Still being documented</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  These parts of the story will be added once they can be verified and cleared for publication:
                </p>
                <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
                  {missing.map((m) => (
                    <li key={m} className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-clay" />
                      {sectionHeadings[m]}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        </div>
      </Container>

      {/* Next project */}
      {next && next.slug !== project.slug && (
        <Link href={`/work/${next.slug}`} className="on-dark group block bg-forest-950 text-ivory">
          <Container className="grid items-center gap-8 py-16 md:grid-cols-12 lg:py-20">
            <div className="md:col-span-8">
              <p className="eyebrow">Next project</p>
              <p className="headline mt-5 text-[length:var(--text-h2)]">
                <span className="link-underline">{next.title}</span>
              </p>
            </div>
            <p aria-hidden="true" className="display text-right text-8xl text-gold-lite transition-transform group-hover:translate-x-2 md:col-span-4">→</p>
          </Container>
        </Link>
      )}
    </article>
  );
}
