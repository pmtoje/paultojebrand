import Link from "next/link";
import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ButtonLink";
import { ArrowLink } from "@/components/ArrowLink";
import { SectionIntro } from "@/components/SectionIntro";
import { WritingCard, WritingCover } from "@/components/WritingCard";
import { Timeline } from "@/components/Timeline";
import { JsonLd } from "@/components/JsonLd";
import { SocialIcon } from "@/components/SocialIcon";
import { PortraitSlot } from "@/components/PortraitSlot";
import { AgentNetworkArt } from "@/components/ProjectCover";
import { BrowserFrame, PhoneFrame } from "@/components/visuals/Devices";
import { NigeriaMap } from "@/components/visuals/NigeriaMap";
import { IntersectionDiagram } from "@/components/visuals/IntersectionDiagram";
import { areasOfWork, portrait, site, socialProfiles } from "@/content/site";
import { categoryLabels, gosaScreens, statusLabels } from "@/content/projects";
import { getProject } from "@/lib/content";
import { getWriting } from "@/lib/writing";
import { pageMetadata, personJsonLd } from "@/lib/seo";
import type { Project } from "@/lib/types";

export const metadata = {
  ...pageMetadata({ title: `${site.name} — ${site.positioning}`, description: site.description, path: "/" }),
  title: { absolute: `${site.name} — ${site.positioning}` },
};

function Meta({ project, dark = false }: { project: Project; dark?: boolean }) {
  const items = [categoryLabels[project.category], project.period, statusLabels[project.status]];
  return (
    <ul className={`flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.12em] ${dark ? "text-gold-lite" : "text-gold-ink"}`}>
      {items.map((i) => (
        <li key={i} className={`rounded-full border px-3 py-1.5 ${dark ? "border-gold-lite/40" : "border-gold-line/60"}`}>
          {i}
        </li>
      ))}
    </ul>
  );
}

export default function HomePage() {
  const gosa = getProject("gosa-cooperative-operating-system");
  const agency = getProject("agency-banking-network-development");
  const bordo = getProject("bordo-village-rural-transformation");
  const writing = getWriting();
  const [leadEssay, ...otherEssays] = writing;

  return (
    <>
      <JsonLd data={personJsonLd()} />

      {/* ───────────── Hero ───────────── */}
      <section aria-labelledby="hero-title" className="on-dark relative overflow-hidden bg-forest-900 text-ivory">
        <NigeriaMap tone="dark" showNeighbours={false} className="pointer-events-none absolute -right-[8%] top-[18%] hidden w-[58%] opacity-30 lg:block" />
        <Container className="relative pb-14 pt-12 sm:pt-16 lg:pb-20 lg:pt-16">
          <p className="eyebrow">{site.eyebrow}</p>
          <h1 id="hero-title" className="display mt-6 text-[clamp(4rem,1rem+12vw,12rem)] sm:whitespace-nowrap">
            Paul Toje<span className="text-clay">.</span>
          </h1>
          <div className="mt-10 grid gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <p className="headline text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] italic leading-[1.1] text-gold-lite">{site.positioning}</p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/80">{site.intro}</p>
              <div className="mt-9 flex flex-wrap gap-4">
                <ButtonLink href="/work" variant="gold">
                  Explore my work
                </ButtonLink>
                <ButtonLink href="/writing" variant="ghostLight">
                  Read my thinking
                </ButtonLink>
              </div>
            </div>

            <div className="relative lg:col-span-7">
              {portrait ? (
                <PortraitSlot priority sizes="(min-width: 1024px) 50vw, 90vw" className="aspect-[4/3] w-full" />
              ) : (
                <figure className="reveal relative pb-4 lg:pl-[12%]">
                  <BrowserFrame image={gosaScreens.today} priority sizes="(min-width: 1024px) 50vw, 90vw" className="frame-shadow" />
                  <PhoneFrame image={gosaScreens.member} priority sizes="(min-width: 1024px) 13vw, 32vw" className="frame-shadow absolute -bottom-6 left-0 w-[30%] lg:w-[24%]" />
                  <figcaption className="ml-[34%] mt-6 text-sm leading-relaxed text-ivory/70 lg:ml-[40%]">
                    <span className="font-semibold text-ivory">Recent work:</span> the GOSA cooperative operating system.{" "}
                    <Link href="/work/gosa-cooperative-operating-system" className="underline decoration-gold-lite underline-offset-4">
                      See the case study
                    </Link>
                    . Demo data, all fictional.
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
        </Container>

        <div className="node-line" aria-hidden="true" />
        <Container>
          <ul className="grid grid-cols-2 divide-ivory/10 py-8 md:grid-cols-4 md:divide-x">
            {areasOfWork.map((a, i) => (
              <li key={a.key} className="flex items-baseline gap-3 py-2 md:px-6 md:first:pl-0">
                <span className="text-xs tabular-nums text-gold-lite">0{i + 1}</span>
                <span className="headline text-xl sm:text-2xl">{a.title}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ───────────── Intersection ───────────── */}
      <section aria-labelledby="intersection" className="section">
        <Container className="grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">What Paul works on</p>
            <h2 id="intersection" className="headline mt-6 text-[length:var(--text-h2)]">
              From the last mile <em className="text-forest-500">to the operating system.</em>
            </h2>
            <p className="lead mt-8 max-w-2xl text-ink-soft">
              Agency networks, community projects and cooperative software are different kinds of work. They share one question: how do you build the networks, rules and tools that let services reach people and let institutions earn trust?
            </p>
            <dl className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {areasOfWork.map((a, i) => (
                <div key={a.key} className="border-t border-rule pt-5">
                  <dt className="flex items-baseline gap-3">
                    <span className="text-xs font-semibold tabular-nums text-gold-ink">0{i + 1}</span>
                    <span className="headline text-2xl">{a.title}</span>
                  </dt>
                  <dd className="mt-2 leading-relaxed text-ink-soft">{a.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-5">
            <IntersectionDiagram className="mx-auto w-full max-w-md" />
          </div>
        </Container>
      </section>

      {/* ───────────── Selected work ───────────── */}
      <section aria-labelledby="selected-work">
        <Container className="pb-16">
          <SectionIntro index="01" eyebrow="Selected work" title="Proof of work, labelled honestly." id="selected-work">
            Three projects of three different kinds. Each says what Paul&apos;s role was and what can be verified.
          </SectionIntro>
        </Container>

        {/* Feature: GOSA — dark, image-heavy */}
        {gosa && (
          <article aria-labelledby="f-gosa" className="on-dark overflow-hidden bg-forest-800 text-ivory">
            <Container className="grid gap-16 py-20 lg:grid-cols-12 lg:py-28">
              <div className="lg:col-span-5">
                <Meta project={gosa} dark />
                <h3 id="f-gosa" className="headline mt-8 text-[length:var(--text-h2)]">
                  {gosa.title}
                </h3>
                <p className="lead mt-6 text-ivory/80">{gosa.tagline}</p>
                <p className="mt-4 text-ivory/70">
                  <span className="font-semibold text-ivory">Role:</span> {gosa.role}
                </p>
                {gosa.facts && (
                  <>
                    <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-ivory/15 pt-8">
                      {gosa.facts.items.map((f) => (
                        <div key={f.label}>
                          <dt className="sr-only">{f.label}</dt>
                          <dd>
                            <span className="display block text-[clamp(2.75rem,2rem+2.5vw,4.25rem)] text-gold-lite">{f.value}</span>
                            <span className="mt-2 block text-sm leading-snug text-ivory/75">{f.label}</span>
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-6 text-xs leading-relaxed text-ivory/60">Source: project documentation. These describe the software, not adoption or impact.</p>
                  </>
                )}
                <div className="mt-10">
                  <ButtonLink href={`/work/${gosa.slug}`} variant="gold">
                    Read the case study
                  </ButtonLink>
                </div>
              </div>
              <div className="relative lg:col-span-7">
                <BrowserFrame image={gosaScreens.policies} sizes="(min-width: 1024px) 55vw, 95vw" className="frame-shadow" />
                <div className="mt-8 grid grid-cols-2 gap-6 lg:absolute lg:-bottom-16 lg:left-[-6%] lg:mt-0 lg:w-[62%]">
                  <PhoneFrame image={gosaScreens.liquidity} sizes="(min-width: 1024px) 16vw, 45vw" className="frame-shadow" />
                  <PhoneFrame image={gosaScreens.offer} sizes="(min-width: 1024px) 16vw, 45vw" className="frame-shadow lg:translate-y-12" />
                </div>
              </div>
            </Container>
          </article>
        )}

        {/* Feature: agency banking — artwork left, text right */}
        {agency && (
          <article aria-labelledby="f-agency" className="bg-paper">
            <Container className="grid items-center gap-14 py-20 lg:grid-cols-12 lg:py-28">
              <div className="overflow-hidden rounded-sm lg:col-span-7">
                <AgentNetworkArt className="aspect-[3/2] w-full" />
              </div>
              <div className="lg:col-span-5">
                <Meta project={agency} />
                <h3 id="f-agency" className="headline mt-8 text-[length:var(--text-h2)]">
                  {agency.title}
                </h3>
                <p className="lead mt-6 text-ink-soft">{agency.tagline}</p>
                <p className="mt-4 text-ink-soft">
                  <span className="font-semibold text-ink">Organisation:</span> {agency.organisation}
                </p>
                <p className="mt-8">
                  <ArrowLink href={`/work/${agency.slug}`} className="text-forest-700">
                    How agency banking works, and Paul&apos;s part in it
                  </ArrowLink>
                </p>
              </div>
            </Container>
          </article>
        )}

        {/* Feature: Bordo — map right */}
        {bordo && (
          <article aria-labelledby="f-bordo" className="on-dark bg-[#1a2c22] text-ivory">
            <Container className="grid items-center gap-14 py-20 lg:grid-cols-12 lg:py-24">
              <div className="lg:col-span-5">
                <Meta project={bordo} dark />
                <h3 id="f-bordo" className="headline mt-8 text-[length:var(--text-h2)]">
                  {bordo.title}
                </h3>
                <p className="lead mt-6 text-ivory/80">{bordo.summary}</p>
                <p className="mt-8">
                  <ArrowLink href={`/work/${bordo.slug}`} className="text-gold-lite">
                    Read the case study
                  </ArrowLink>
                </p>
              </div>
              <div className="lg:col-span-7">
                <NigeriaMap tone="dark" highlight={["jigawa", "lagos"]} label="Map of Nigeria marking Jigawa State in the north and Lagos in the south-west" className="w-full" />
              </div>
            </Container>
          </article>
        )}
      </section>

      {/* ───────────── Story ───────────── */}
      <section aria-labelledby="story" className="section">
        <Container>
          <SectionIntro index="02" eyebrow="The story so far" title="Nine years, one thread." id="story">
            Every date below is documented. Where the record is still thin, the site says so instead of filling the gap.
          </SectionIntro>
          <Timeline />
          <p className="mt-16">
            <ButtonLink href="/about" variant="outline">
              Read the full biography
            </ButtonLink>
          </p>
        </Container>
      </section>

      {/* ───────────── Thinking ───────────── */}
      {leadEssay && (
        <section aria-labelledby="thinking" className="section bg-paper">
          <Container>
            <SectionIntro index="03" eyebrow="Writing" title="Thinking in public." id="thinking" />
            <div className="grid gap-12 lg:grid-cols-12">
              <article className="group relative lg:col-span-7">
                <div className="aspect-[16/10] overflow-hidden transition-transform duration-500 group-hover:-translate-y-1">
                  <WritingCover entry={leadEssay} size="lg" />
                </div>
                <p className="mt-6 text-sm text-ink-soft">
                  <time dateTime={leadEssay.date}>{new Date(`${leadEssay.date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>
                  {leadEssay.canonical && <> · Published on {leadEssay.canonical.platform}</>}
                </p>
                <h3 className="headline mt-2 text-[length:var(--text-h3)]">
                  <Link href={`/writing/${leadEssay.slug}`} className="after:absolute after:inset-0">
                    <span className="link-underline">{leadEssay.title}</span>
                  </Link>
                </h3>
                <p className="mt-3 max-w-xl text-ink-soft">{leadEssay.summary}</p>
              </article>
              <div className="lg:col-span-5">
                <ul className="space-y-12">
                  {otherEssays.map((w) => (
                    <li key={w.slug}>
                      <WritingCard entry={w} />
                    </li>
                  ))}
                </ul>
                <p className="mt-12">
                  <ArrowLink href="/writing" className="text-forest-700">
                    All writing
                  </ArrowLink>
                </p>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* ───────────── Closing ───────────── */}
      <section aria-labelledby="closing" className="on-dark relative overflow-hidden bg-forest-700 text-ivory">
        <AgentNetworkArt className="pointer-events-none absolute inset-0 h-full w-full opacity-25 mix-blend-luminosity" />
        <Container className="relative py-24 sm:py-32">
          <p className="eyebrow">Work together</p>
          <h2 id="closing" className="display mt-8 max-w-5xl text-[length:var(--text-h1)]">
            Have a system worth building<span className="text-gold-lite">?</span>
          </h2>
          <p className="lead mt-8 max-w-2xl text-ivory/85">
            Cooperatives and member organisations, financial-inclusion partners, and anyone working out how to make an institution run on clear rules: Paul would like to hear from you.
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <ButtonLink href="/contact" variant="gold">
              Start a conversation
            </ButtonLink>
            <ul className="flex gap-3">
              {socialProfiles.map((s) => (
                <li key={s.platform}>
                  <a href={s.url} target="_blank" rel="me noopener noreferrer" className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/30 hover:border-gold-lite hover:text-gold-lite">
                    <SocialIcon platform={s.platform} />
                    <span className="sr-only">{s.platform} (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
