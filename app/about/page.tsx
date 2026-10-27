import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { ArrowLink } from "@/components/ArrowLink";
import { PendingBadge } from "@/components/PendingBadge";
import { JsonLd } from "@/components/JsonLd";
import { bio, pendingBioFacts } from "@/content/bio";
import { socialProfiles } from "@/content/site";
import { getProjects } from "@/lib/content";
import { visible } from "@/lib/visibility";
import { categoryLabels } from "@/content/projects";
import { breadcrumbJsonLd, pageMetadata, personJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description: "Biography of Paul Toje: agency banking, community initiatives, writing on innovation, and software for member institutions.",
  path: "/about",
  type: "profile",
});

export default function AboutPage() {
  const timeline = getProjects().sort((a, b) => a.year - b.year);
  const facts = visible(pendingBioFacts);

  return (
    <>
      <JsonLd data={personJsonLd()} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <PageHeader eyebrow="About" title="Practical systems for people and institutions">
        {bio.short}
      </PageHeader>

      <Container className="py-20">
        <SectionHeading index="01" eyebrow="Biography" title="The story so far" />
        <div className="grid gap-10 md:grid-cols-12">
          <div className="prose-editorial md:col-span-7 md:col-start-4">
            {bio.extended.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
      </Container>

      <Container className="py-12">
        <SectionHeading index="02" eyebrow="Timeline" title="Documented milestones" />
        <ol className="relative ml-2 border-l border-gold-line md:ml-[25%]">
          {timeline.map((p) => (
            <li key={p.slug} className="relative mb-10 pl-8 last:mb-0">
              <span aria-hidden="true" className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-gold-line" />
              <p className="text-sm font-semibold tabular-nums text-gold">{p.period}</p>
              <h3 className="mt-1 font-serif text-2xl">{p.title}</h3>
              <p className="mt-1 text-sm text-ink-muted">
                {categoryLabels[p.category]} · {p.organisation}
              </p>
              <p className="mt-3">
                <ArrowLink href={`/work/${p.slug}`}>Case study</ArrowLink>
              </p>
            </li>
          ))}
        </ol>
      </Container>

      {facts.length > 0 && (
        <Container className="py-12">
          <SectionHeading index="03" eyebrow="Background" title="Education and roles" />
          <dl className="grid gap-6 md:ml-[25%] md:grid-cols-2">
            {facts.map((f) => (
              <div key={f.label} className="border-t border-rule pt-4">
                <dt className="flex items-center gap-3 text-sm font-semibold">
                  {f.label} <PendingBadge approval={f.approval} />
                </dt>
                <dd className="mt-2 text-ink-muted">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      )}

      <Container className="py-12">
        <SectionHeading index={facts.length ? "04" : "03"} eyebrow="For media and organisers" title="Biographies to use" />
        <div className="grid gap-8 md:ml-[25%] md:grid-cols-2">
          <figure className="border border-rule bg-surface p-6">
            <figcaption className="eyebrow mb-3">Short biography</figcaption>
            <p className="leading-relaxed">{bio.short}</p>
          </figure>
          <figure className="border border-rule bg-surface p-6">
            <figcaption className="eyebrow mb-3">Media biography</figcaption>
            <p className="leading-relaxed">{bio.media}</p>
          </figure>
        </div>
        <p className="mt-8 md:ml-[25%]">
          Verified profiles:{" "}
          {socialProfiles.map((s, i) => (
            <span key={s.platform}>
              <a href={s.url} rel="me noopener noreferrer" target="_blank" className="underline underline-offset-2">
                {s.platform}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              {i < socialProfiles.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
      </Container>
    </>
  );
}
