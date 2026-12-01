import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SectionIntro } from "@/components/SectionIntro";
import { PendingBadge } from "@/components/PendingBadge";
import { PortraitSlot } from "@/components/PortraitSlot";
import { Timeline } from "@/components/Timeline";
import { JsonLd } from "@/components/JsonLd";
import { SocialIcon } from "@/components/SocialIcon";
import { ButtonLink } from "@/components/ButtonLink";
import { NigeriaMap } from "@/components/visuals/NigeriaMap";
import { IntersectionDiagram } from "@/components/visuals/IntersectionDiagram";
import { bio, pendingBioFacts } from "@/content/bio";
import { portrait, socialProfiles } from "@/content/site";
import { siteMode, visible } from "@/lib/visibility";
import { breadcrumbJsonLd, pageMetadata, personJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description: "Biography of Paul Toje: agency banking, community initiatives, writing on innovation, and software for member institutions.",
  path: "/about",
  type: "profile",
});

export default function AboutPage() {
  const facts = visible(pendingBioFacts);
  const showPortraitSlot = Boolean(portrait) || siteMode() !== "production";

  return (
    <>
      <JsonLd data={personJsonLd()} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />

      <PageHero
        eyebrow="About Paul"
        title={
          <>
            Practical systems for people <em className="text-gold-lite">and institutions.</em>
          </>
        }
        aside={
          showPortraitSlot ? (
            <PortraitSlot priority sizes="(min-width: 1024px) 36vw, 90vw" className="aspect-[4/5] w-full" />
          ) : (
            <NigeriaMap tone="dark" highlight={["lagos", "abuja", "jigawa"]} label="Map of Nigeria marking Lagos, Abuja and Jigawa State" className="w-full" />
          )
        }
      >
        {bio.short}
      </PageHero>

      {/* Biography */}
      <section aria-labelledby="bio" className="section">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Biography</p>
            <h2 id="bio" className="sr-only">
              Biography
            </h2>
            <p className="headline mt-8 text-[clamp(1.75rem,1.3rem+1.6vw,2.75rem)] italic leading-tight text-forest-700 lg:sticky lg:top-28">{bio.thesis}</p>
          </div>
          <div className="prose-editorial dropcap lg:col-span-7 lg:col-start-6">
            {bio.extended.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Container>
      </section>

      {/* How it connects */}
      <section aria-labelledby="connects" className="bg-paper py-20 lg:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <IntersectionDiagram className="mx-auto w-full max-w-md" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow">How it connects</p>
            <h2 id="connects" className="headline mt-6 text-[length:var(--text-h2)]">
              Four fields, one practical question.
            </h2>
            <p className="lead mt-6 text-ink-soft">
              Banking, software, governance and community work look like separate careers. In Paul&apos;s work they meet at the same point: making something reliable enough that people can depend on it.
            </p>
          </div>
        </Container>
      </section>

      {/* Timeline */}
      <section aria-labelledby="milestones" className="on-dark section bg-forest-900 text-ivory">
        <Container>
          <SectionIntro dark eyebrow="Milestones" title="Documented milestones." id="milestones">
            Only dated, sourced events appear here. Roles and outcomes still being confirmed are marked on each case study.
          </SectionIntro>
          <Timeline dark />
        </Container>
      </section>

      {facts.length > 0 && (
        <section aria-labelledby="background" className="section">
          <Container>
            <SectionIntro eyebrow="Background" title="Education and roles." id="background" />
            <dl className="grid gap-8 md:grid-cols-2 lg:ml-[25%]">
              {facts.map((f) => (
                <div key={f.label} className="border-t-2 border-forest-700 pt-5">
                  <dt className="flex flex-wrap items-center gap-3 font-semibold">
                    {f.label} <PendingBadge approval={f.approval} />
                  </dt>
                  <dd className="headline mt-3 text-2xl">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      )}

      {/* Media */}
      <section aria-labelledby="media" className="section bg-paper">
        <Container>
          <SectionIntro eyebrow="For media and organisers" title="Biographies to use." id="media">
            Ready to copy for event programmes, articles and introductions.
          </SectionIntro>
          <div className="grid gap-8 lg:ml-[25%] lg:grid-cols-2">
            <figure className="flex flex-col bg-ivory p-8">
              <figcaption className="eyebrow mb-5">Short · {bio.short.split(" ").length} words</figcaption>
              <p className="headline text-xl leading-relaxed">{bio.short}</p>
            </figure>
            <figure className="flex flex-col bg-forest-900 p-8 text-ivory">
              <figcaption className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-lite">Media · {bio.media.split(" ").length} words</figcaption>
              <p className="headline text-xl leading-relaxed">{bio.media}</p>
            </figure>
          </div>
          <div className="mt-16 lg:ml-[25%]">
            <h3 className="eyebrow mb-6">Verified profiles</h3>
            <ul className="flex flex-wrap gap-4">
              {socialProfiles.map((s) => (
                <li key={s.platform}>
                  <a href={s.url} rel="me noopener noreferrer" target="_blank" className="group flex min-h-14 items-center gap-4 rounded-full border border-rule bg-ivory py-2 pl-2 pr-6 hover:border-forest-700">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-700 text-ivory">
                      <SocialIcon platform={s.platform} className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block font-semibold">{s.platform}</span>
                      <span className="block text-sm text-ink-soft">{s.handle}</span>
                    </span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-16 flex flex-wrap gap-4 lg:ml-[25%]">
            <ButtonLink href="/media">Full media kit</ButtonLink>
            <ButtonLink href="/contact" variant="outline">Get in touch</ButtonLink>
          </p>
        </Container>
      </section>
    </>
  );
}
