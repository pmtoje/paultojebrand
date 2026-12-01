import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PendingBadge } from "@/components/PendingBadge";
import { ProjectCover } from "@/components/ProjectCover";
import { Photo } from "@/components/Photo";
import { getPhotoEntry } from "@/lib/photos";
import { StatusTag } from "@/components/ui";
import { DeviceFigure } from "@/components/visuals/Devices";
import { AgencyDiagram } from "@/components/visuals/AgencyDiagram";
import { sectionHeadings } from "@/content/projects";
import { getProject, getProjects, undocumentedSections } from "@/lib/content";
import { getPerspectives } from "@/lib/perspectives";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site-url";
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

const isPortrait = (id: string) => {
  const e = getPhotoEntry(id);
  return (e.height ?? 1) > (e.width ?? 1);
};

/** Documentary photos after the cover, in pairs (a landscape beside a portrait where possible); a leftover sits alone, centred. */
function fieldRows(ids: string[]): string[][] {
  const rest = ids.slice(1);
  const rows: string[][] = [];
  for (let i = 0; i < rest.length; i += 2) rows.push(rest.slice(i, i + 2));
  return rows;
}
const order: Key[] = ["context", "challenge", "insight", "contribution", "approach", "delivered", "outcome", "lessons"];

function Section({ id, n, body }: { id: Key; n: number; body: string[] }) {
  const asList = id === "delivered" && body.length > 1;
  return (
    <section id={id} aria-labelledby={`h-${id}`} className="reveal grid gap-4 border-t border-rule py-12 md:grid-cols-12 md:gap-8 lg:py-16">
      <h2 id={`h-${id}`} className="folio self-start md:col-span-3 md:pt-1.5">
        <span className="num">{String(n).padStart(2, "0")}</span>
        <span>{sectionHeadings[id]}</span>
      </h2>
      <div className="md:col-span-8 lg:col-span-7">
        {asList ? (
          <ul className="space-y-4">
            {body.map((b) => {
              const [head, ...tail] = b.split(": ");
              return (
                <li key={b.slice(0, 32)} className="grid grid-cols-[1.25rem_1fr] text-[1.0625rem] leading-relaxed">
                  <span aria-hidden="true" className="text-bronze-ink">—</span>
                  <span>
                    {tail.length ? (
                      <>
                        <strong className="font-semibold">{head}:</strong> {tail.join(": ")}
                      </>
                    ) : (
                      b
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className={`prose-plain ${id === "insight" ? "headline text-[clamp(1.4rem,1.2rem+0.8vw,1.9rem)] italic" : "text-[1.0625rem] leading-[1.8]"}`}>
            {body.map((b) => (
              <p key={b.slice(0, 32)}>{b}</p>
            ))}
          </div>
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
  const related = getPerspectives().filter((p) => project.related?.includes(p.slug));

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.summary,
          url: absoluteUrl(`/work/${project.slug}`),
          creator: { "@type": "Person", "@id": `${absoluteUrl("/")}#person`, name: "Paul Toje" },
          about: project.tags,
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: project.title, path: `/work/${project.slug}` },
        ])}
      />

      <header className="border-b border-rule">
        <div className="wrap pb-12 pt-10 sm:pt-14">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link href="/work" className="link">
                  Work
                </Link>{" "}
                <span aria-hidden="true">/</span>
              </li>
              <li aria-current="page">{project.title}</li>
            </ol>
          </nav>
          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 lg:col-span-3 lg:flex-col lg:items-start lg:pt-5">
              <StatusTag status={project.status} className="text-ink-soft" />
              <PendingBadge approval={project.approval} />
            </div>
            <div className="lg:col-span-9">
              <h1 className="display max-w-[18ch] text-[length:var(--text-h1)]">{project.title}</h1>
              <p className="lead mt-8 max-w-2xl text-ink-soft">{project.tagline}</p>
            </div>
          </div>
          <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-ink pt-6 text-[0.9375rem] md:grid-cols-5 lg:ml-[25%]">
            {[
              ["Status", project.stage],
              ["Industry", project.industry],
              ["Period", project.period],
              ["Organisation", project.organisation],
              ["Paul's role", project.role],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="label text-ink-soft">{k}</dt>
                <dd className="mt-1.5">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {project.cover !== "type" && (
        <div className="wrap pt-10 lg:pt-14">
          <div className="aspect-[16/9] overflow-hidden lg:aspect-[21/9]">
            <ProjectCover project={project} priority />
          </div>
          {project.cover === "gosa" && <p className="caption mt-3">Demo data: all people and figures in these screenshots are fictional.</p>}
        </div>
      )}

      {project.facts && (
        <section aria-labelledby="facts" className="wrap pt-14">
          <h2 id="facts" className="sr-only">
            The work in numbers
          </h2>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-10 lg:ml-[25%] lg:grid-cols-4">
            {project.facts.items.map((f) => (
              <div key={f.label} className="flex flex-col-reverse border-t border-rule pt-4">
                <dt className="caption">{f.label}</dt>
                <dd className="display text-[clamp(2.5rem,2rem+2vw,4rem)] text-forest">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="caption mt-6 max-w-2xl lg:ml-[25%]">Source: {project.facts.source}</p>
        </section>
      )}

      <div className="wrap py-10 lg:py-16">
        {documented.map((k, i) => (
          <Section key={k} id={k} n={i + 1} body={project.sections[k]!} />
        ))}

        {project.slug === "agency-banking-network-development" && (
          <section aria-label="How agency banking works" className="inverse -mx-4 my-12 px-6 py-16 sm:mx-0 sm:px-12">
            <AgencyDiagram />
          </section>
        )}

        {(project.photos?.length || project.video) && (
          <section aria-labelledby="field" className="border-t border-rule py-14">
            <h2 id="field" className="folio">
              From the field
            </h2>
            <div className="mt-10 space-y-10 lg:space-y-14">
              {fieldRows(project.photos ?? []).map((row, r) => (
                <div key={row.join()} className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
                  {row.map((id, i) => {
                    const e = getPhotoEntry(id);
                    const portrait = (e.height ?? 1) > (e.width ?? 1);
                    const span =
                      row.length === 1 ? "lg:col-span-8 lg:col-start-3" : portrait ? "lg:col-span-5" : row.some((x) => isPortrait(x)) ? "lg:col-span-7" : "lg:col-span-6";
                    return (
                      <Photo
                        key={id}
                        id={id}
                        aspect={portrait ? "3 / 4" : "4 / 3"}
                        sizes={portrait ? "(min-width: 1024px) 38vw, 100vw" : "(min-width: 1024px) 55vw, 100vw"}
                        plate={`Pl. ${String(r * 2 + i + 1).padStart(2, "0")}`}
                        zoom
                        className={span}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
            {project.video && (
              <figure className="mt-16 lg:ml-[25%] lg:w-[66%]">
                <video
                  controls
                  preload="none"
                  playsInline
                  poster={project.video.poster}
                  aria-label={project.video.label}
                  className="aspect-video w-full bg-plate"
                >
                  <source src={project.video.src} type="video/mp4" />
                </video>
                <figcaption className="caption mt-3">{project.video.caption}</figcaption>
              </figure>
            )}
          </section>
        )}

        {project.gallery && (
          <section aria-labelledby="gallery" className="border-t border-rule py-14">
            <h2 id="gallery" className="folio">
              Inside the product
            </h2>
            <div className="mt-10 grid gap-x-10 gap-y-16 md:grid-cols-2">
              {project.gallery.map((img, i) => (
                <DeviceFigure key={img.src} image={img} sizes="(min-width: 768px) 45vw, 100vw" className={i % 2 ? "md:mt-20" : ""} />
              ))}
            </div>
          </section>
        )}

        {project.credits.length > 0 && (
          <section aria-labelledby="credits" className="grid gap-4 border-t border-rule py-12 md:grid-cols-12 md:gap-8">
            <h2 id="credits" className="folio md:col-span-3">
              Credits
            </h2>
            <ul className="space-y-2 text-ink-soft md:col-span-8">
              {project.credits.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>
        )}

        {missing.length > 0 && (
          <section aria-labelledby="undocumented" className="grid gap-4 border-t border-rule py-12 md:grid-cols-12 md:gap-8">
            <h2 id="undocumented" className="folio md:col-span-3">
              Still being documented
            </h2>
            <div className="md:col-span-8">
              <p className="text-ink-soft">These parts of the story will be added once Paul confirms them. Nothing is filled in by guesswork.</p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {missing.map((k) => (
                  <li key={k} className="label text-ink-soft">
                    {sectionHeadings[k]}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section aria-labelledby="evidence" className="grid gap-4 border-t border-rule py-12 md:grid-cols-12 md:gap-8">
          <h2 id="evidence" className="folio md:col-span-3">
            Evidence
          </h2>
          <ul className="space-y-5 md:col-span-8">
            {project.evidence.map((e) => (
              <li key={e.label}>
                {e.url ? (
                  <a href={e.url} target="_blank" rel="noopener noreferrer" className="link font-semibold">
                    {e.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <span className="font-semibold">{e.label}</span>
                )}
                <p className="mt-1 text-[0.9375rem] text-ink-soft">{e.note}</p>
              </li>
            ))}
          </ul>
        </section>

        {related.length > 0 && (
          <section aria-labelledby="related" className="grid gap-4 border-t border-rule py-12 md:grid-cols-12 md:gap-8">
            <h2 id="related" className="folio md:col-span-3">
              Related perspectives
            </h2>
            <ul className="space-y-4 md:col-span-8">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/perspectives/${r.slug}`} className="headline text-2xl hover:underline hover:decoration-1 hover:underline-offset-4">
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {next && next.slug !== project.slug && (
        <Link href={`/work/${next.slug}`} className="group block bg-paper">
          <div className="wrap flex flex-wrap items-end justify-between gap-6 py-14 lg:py-20">
            <span>
              <span className="label text-ink-soft">Next</span>
              <span className="headline mt-3 block text-[clamp(1.75rem,1.4rem+1.6vw,3rem)] group-hover:italic">{next.title}</span>
            </span>
            <span aria-hidden="true" className="text-3xl transition-transform group-hover:translate-x-2">
              →
            </span>
          </div>
        </Link>
      )}
    </article>
  );
}
