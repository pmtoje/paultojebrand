import Link from "next/link";
import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ButtonLink";
import { ArrowLink } from "@/components/ArrowLink";
import { Monogram } from "@/components/Monogram";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { WritingCard } from "@/components/WritingCard";
import { JsonLd } from "@/components/JsonLd";
import { areasOfWork, collaboration, site } from "@/content/site";
import { bio } from "@/content/bio";
import { getProjects } from "@/lib/content";
import { getWriting } from "@/lib/writing";
import { pageMetadata, personJsonLd } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({ title: `${site.name} — ${site.positioning}`, description: site.description, path: "/" }),
  title: { absolute: `${site.name} — ${site.positioning}` },
};

export default function HomePage() {
  const projects = getProjects();
  const writing = getWriting().slice(0, 3);

  return (
    <>
      <JsonLd data={personJsonLd()} />

      {/* Hero */}
      <section aria-labelledby="hero-title" className="border-b border-rule">
        <Container className="grid items-end gap-12 py-16 sm:py-24 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow">{site.eyebrow}</p>
            <h1 id="hero-title" className="display mt-6 text-5xl sm:text-6xl lg:text-7xl">
              Paul Toje
            </h1>
            <p className="display mt-6 max-w-xl text-2xl italic text-forest sm:text-3xl">{site.positioning}</p>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-muted">{bio.short}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/work">Explore my work</ButtonLink>
              <ButtonLink href="/writing" variant="secondary">
                Read my thinking
              </ButtonLink>
            </div>
            <p className="mt-6 text-sm">
              <ArrowLink href="/contact">Get in touch</ArrowLink>
            </p>
          </div>
          <div className="md:col-span-5">
            <Monogram className="mx-auto max-w-sm md:max-w-none" />
          </div>
        </Container>
      </section>

      {/* Areas of work */}
      <section aria-labelledby="areas" className="py-20">
        <Container>
          <SectionHeading index="01" eyebrow="Areas of work" title="Where finance, technology and institutions meet" id="areas" />
          <ul className="grid gap-px overflow-hidden border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {areasOfWork.map((a) => (
              <li key={a.title} className="bg-ground p-6">
                <h3 className="font-serif text-xl leading-snug">{a.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{a.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Selected work */}
      <section aria-labelledby="selected-work" className="py-20">
        <Container>
          <SectionHeading index="02" eyebrow="Selected work" title="Evidence, not adjectives" id="selected-work">
            Each project is labelled for what it is: employer work, a community initiative or a technology build. Details are published only once they can be verified.
          </SectionHeading>
          <ul className="grid gap-6 md:grid-cols-3">
            {projects.slice(0, 3).map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <ArrowLink href="/work">All projects and case studies</ArrowLink>
          </p>
        </Container>
      </section>

      {/* Story */}
      <section aria-labelledby="story" className="bg-surface py-20">
        <Container>
          <SectionHeading index="03" eyebrow="The story so far" title="From the last mile to the operating system" id="story" />
          <div className="grid gap-10 md:grid-cols-12">
            <div className="prose-editorial md:col-span-7 md:col-start-4">
              {bio.extended.slice(0, 2).map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <p className="mt-6 font-sans text-base">
                <ArrowLink href="/about">Read the full biography</ArrowLink>
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Writing */}
      <section aria-labelledby="writing" className="py-20">
        <Container>
          <SectionHeading index="04" eyebrow="Writing" title="Recent thinking" id="writing" />
          <ul>
            {writing.map((w) => (
              <li key={w.slug}>
                <WritingCard entry={w} />
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <ArrowLink href="/writing">All writing</ArrowLink>
          </p>
        </Container>
      </section>

      {/* Collaboration */}
      <section aria-labelledby="collaborate" className="py-20">
        <Container>
          <SectionHeading index="05" eyebrow="Work together" title="Ways to collaborate" id="collaborate" />
          <ul className="grid gap-8 sm:grid-cols-2">
            {collaboration.map((c) => (
              <li key={c.title} className="border-l-2 border-gold-line pl-5">
                <h3 className="font-serif text-xl">{c.title}</h3>
                <p className="mt-2 text-ink-muted">{c.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-col items-start gap-4 bg-panel p-8 text-on-panel sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <p className="font-serif text-2xl">Have a project or question in mind?</p>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center bg-on-panel px-6 py-3 text-sm font-semibold text-panel transition-opacity hover:opacity-90"
            >
              Start a conversation
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
