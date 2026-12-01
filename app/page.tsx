import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PendingBadge } from "@/components/PendingBadge";
import { Photo, hasPhotos } from "@/components/Photo";
import { ProjectCover } from "@/components/ProjectCover";
import { ArrowLink, Button, SectionHead, StatusTag } from "@/components/ui";
import { Monogram } from "@/components/brand/Monogram";
import { draftCopy, engagements, fields, hero, introduction, milestones, speakingTopics } from "@/content/site";
import { getProjects } from "@/lib/content";
import { featuredPerspective, formatDate, getPerspectives, perspectiveCategories, perspectiveKinds } from "@/lib/perspectives";
import { getPhotoEntry, heroPortraitId } from "@/lib/photos";
import { isVisible } from "@/lib/visibility";
import { personJsonLd, websiteJsonLd } from "@/lib/seo";

export default function HomePage() {
  const projects = getProjects();
  const approvedWork = projects.filter((p) => p.approval === "approved");
  const [lead, ...rest] = approvedWork;
  const candidates = projects.filter((p) => p.approval === "pending");
  const perspectives = getPerspectives();
  const featured = featuredPerspective(perspectives);
  const more = perspectives.filter((p) => p.slug !== featured?.slug).slice(0, 4);
  const portraitId = heroPortraitId();
  const heroMagnify = getPhotoEntry(portraitId).heroMagnify ?? 1;

  // The 2016 post itself is verified (photo and caption); only the first-person reflection awaits approval.
  const showBecoming = hasPhotos(["paul-2016-archive"]);
  const beyondIds = ["paul-coffee-portrait", "paul-cultural-portrait", "paul-coastal-reflection"];
  const showBeyond = hasPhotos(beyondIds);
  const impactIds = ["mangu-relief-gathering", "mangu-relief-unloading"];

  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={personJsonLd()} />

      {/* 02 — Hero */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden">
        <div className="wrap grid gap-10 pb-14 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:pb-16 lg:pt-16">
          <div className="flex flex-col lg:col-span-8 lg:pr-4 lg:pb-8">
            <p className="label text-bronze-ink hero-fade">Paul Toje</p>
            <h1 id="hero-title" className="display mt-7 text-[length:var(--text-hero)] sm:mt-10">
              {hero.lines.map((line, i) => (
                <span key={line} className={`hero-line block ${i === 2 ? "italic text-forest" : ""}`}>
                  {i === 2 ? <em>{line}</em> : line}
                </span>
              ))}
            </h1>
            <div className="hero-fade mt-auto pt-10 lg:pt-14">
              <p className="lead max-w-xl text-ink-soft">{hero.body}</p>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
                <Button href={hero.primary.href}>{hero.primary.label}</Button>
                <ArrowLink href={hero.secondary.href}>{hero.secondary.label}</ArrowLink>
              </div>
            </div>
          </div>
          <div className="relative -mx-4 sm:mx-0 lg:col-span-4">
            <Photo
              id={portraitId}
              aspect="3 / 4"
              magnify={heroMagnify}
              priority
              sizes="(min-width: 1024px) 33vw, 100vw"
              plate="Pl. 01"
              className="lg:sticky lg:top-24"
              frameClassName="w-full"
              fallback={
                <div className="inverse flex aspect-[4/5] w-full flex-col justify-between p-8 sm:p-10">
                  <Monogram className="h-16 w-16 text-inverse-accent" />
                  <p className="headline text-[clamp(1.5rem,1.2rem+1.2vw,2.2rem)] italic text-inverse-soft">Banking. Technology. Product. Institutions.</p>
                </div>
              }
            />
          </div>
        </div>
        <div className="wrap hidden pb-8 lg:block">
          <a href="#introduction" className="scroll-cue label text-ink-soft hover:text-ink">
            Scroll
          </a>
        </div>
      </section>

      {/* 03 — Introduction */}
      <section id="introduction" aria-labelledby="intro-title" className="section border-t border-rule">
        <div className="wrap">
          <p className="folio reveal">
            <span className="num">01</span>
            <span>Introduction</span>
          </p>
          <h2 id="intro-title" className="statement reveal mt-10 max-w-[22ch] lg:ml-[25%]">
            Good ideas matter. <em>Building systems that make them work matters even more.</em>
          </h2>
          <div className="mt-14 grid gap-10 lg:ml-[25%] lg:grid-cols-2 lg:gap-14">
            {introduction.paragraphs.map((p) => (
              <p key={p.slice(0, 20)} className="reveal text-[1.0625rem] leading-[1.8] text-ink-soft">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-20 grid gap-10 lg:mt-28 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <h3 className="label text-ink-soft">The record so far</h3>
              <p className="caption mt-3 max-w-[16rem]">Dated and sourced. Roles still being confirmed are marked on each case study.</p>
            </div>
            <ol className="border-t border-ink lg:col-span-9">
              {milestones.map((m) => (
                <li key={m.title} className="border-b border-rule">
                  <Link href={m.href} className="group grid grid-cols-[4.5rem_1fr_auto] items-baseline gap-x-4 gap-y-1 py-5 sm:grid-cols-[6rem_1fr_9rem_auto] sm:gap-x-8">
                    <span className="font-serif text-2xl tabular-nums text-bronze-ink">{m.year}</span>
                    <span>
                      <span className="headline block text-[1.35rem] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{m.title}</span>
                      <span className="mt-1 block text-[0.9375rem] text-ink-soft">{m.body}</span>
                    </span>
                    <span className="label hidden text-ink-soft sm:block">{m.kind}</span>
                    <span aria-hidden="true" className="text-ink-soft transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-12 text-[0.9375rem] leading-relaxed text-ink-soft lg:ml-[25%]">
            <span className="label mr-3 text-bronze-ink">Fields</span>
            {fields.join(" · ")}
          </p>
        </div>
      </section>

      {/* 04 — Selected work */}
      <section aria-labelledby="work-title" className="section border-t border-rule">
        <div className="wrap">
          <SectionHead num="02" label="Selected work" title={<>Ideas into <em>institutions.</em></>} id="work-title">
            Products, networks and community work, each labelled with what it is: a live product, a past contribution or a proposal still taking shape.
          </SectionHead>

          {lead && (
            <article className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-12">
              <Link href={`/work/${lead.slug}`} className="group block aspect-[16/11] overflow-hidden lg:col-span-7" tabIndex={-1} aria-hidden="true">
                <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.015]">
                  <ProjectCover project={lead} />
                </div>
              </Link>
              <div className="reveal flex flex-col lg:col-span-5 lg:pt-2">
                <StatusTag status={lead.status} className="text-ink-soft" />
                <h3 className="headline mt-5 text-[length:var(--text-h3)]">
                  <Link href={`/work/${lead.slug}`} className="hover:underline hover:decoration-1 hover:underline-offset-4">
                    {lead.title}
                  </Link>
                </h3>
                <p className="mt-5 text-ink-soft">{lead.tagline}</p>
                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-rule pt-6 text-[0.9375rem]">
                  <div>
                    <dt className="label text-ink-soft">Period</dt>
                    <dd className="mt-1">{lead.period}</dd>
                  </div>
                  <div>
                    <dt className="label text-ink-soft">Role</dt>
                    <dd className="mt-1">{lead.role}</dd>
                  </div>
                </dl>
                <p className="mt-auto pt-8">
                  <ArrowLink href={`/work/${lead.slug}`}>Read the case study</ArrowLink>
                </p>
              </div>
            </article>
          )}

          <div className="mt-20 grid gap-16 md:grid-cols-2 md:gap-10 lg:mt-28">
            {rest.slice(0, 2).map((p, i) => (
              <article key={p.slug} className={`reveal ${i === 1 ? "md:mt-24" : ""}`}>
                <Link href={`/work/${p.slug}`} tabIndex={-1} aria-hidden="true" className="block aspect-[4/3] overflow-hidden">
                  <ProjectCover project={p} compact />
                </Link>
                <StatusTag status={p.status} className="mt-6 text-ink-soft" />
                <h3 className="headline mt-4 text-[1.75rem]">
                  <Link href={`/work/${p.slug}`} className="hover:underline hover:decoration-1 hover:underline-offset-4">
                    {p.title}
                  </Link>
                </h3>
                <p className="mt-3 max-w-lg text-ink-soft">{p.summary}</p>
                <p className="caption mt-4">{p.period} · {p.organisation}</p>
              </article>
            ))}
          </div>

          {candidates.length > 0 && (
            <div className="mt-24 border-t border-ink pt-8">
              <div className="flex flex-wrap items-center gap-4">
                <h3 className="label">On the workbench</h3>
                <PendingBadge approval="pending" />
              </div>
              <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
                {candidates.map((c) => (
                  <li key={c.slug} className="border-b border-rule py-4">
                    <Link href={`/work/${c.slug}`} className="group flex items-baseline justify-between gap-4">
                      <span className="headline text-xl group-hover:italic">{c.title}</span>
                      <span className="label shrink-0 text-ink-soft">{c.stage}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="mt-16">
            <ArrowLink href="/work">All work</ArrowLink>
          </p>
        </div>
      </section>

      {/* 05 — Perspectives */}
      {featured && (
        <section aria-labelledby="perspectives-title" className="section bg-paper">
          <div className="wrap">
            <SectionHead num="03" label="Perspectives" title={<>Thinking <em>out loud.</em></>} id="perspectives-title">
              Essays and notes on banking, credit, product and the institutions that shape economic opportunity.
            </SectionHead>
            <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-12">
              <article className="reveal lg:col-span-7">
                <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="label text-bronze-ink">Featured · {perspectiveCategories[featured.category]}</span>
                  <PendingBadge approval={featured.approval} />
                </p>
                <h3 className="display mt-6 text-[clamp(2.25rem,1.5rem+3.2vw,4.5rem)]">
                  <Link href={`/perspectives/${featured.slug}`} className="hover:underline hover:decoration-1 hover:underline-offset-[0.12em]">
                    {featured.title}
                  </Link>
                </h3>
                <p className="lead mt-6 max-w-xl text-ink-soft">{featured.summary}</p>
                <p className="caption mt-6">
                  <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                  {featured.readingMinutes ? ` · ${featured.readingMinutes} min read` : ""} · {featured.canonical ? `Originally on ${featured.canonical.platform}` : perspectiveKinds[featured.kind]}
                </p>
                <p className="mt-8">
                  <ArrowLink href={`/perspectives/${featured.slug}`}>Read the piece</ArrowLink>
                </p>
              </article>
              <ol className="border-t border-ink lg:col-span-5">
                {more.map((p, i) => (
                  <li key={p.slug} className="border-b border-rule">
                    <Link href={`/perspectives/${p.slug}`} className="group grid grid-cols-[2.5rem_1fr] gap-4 py-6">
                      <span className="font-serif text-lg italic text-bronze-ink">{String(i + 2).padStart(2, "0")}</span>
                      <span>
                        <span className="label text-ink-soft">{perspectiveCategories[p.category]}</span>
                        <span className="headline mt-2 block text-[1.45rem] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{p.title}</span>
                        <span className="caption mt-2 block">
                          {formatDate(p.date)}
                          {p.readingMinutes ? ` · ${p.readingMinutes} min read` : ""}
                          {p.canonical ? ` · ${p.canonical.platform}` : ""}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
                <li className="pt-8">
                  <ArrowLink href="/perspectives">All perspectives</ArrowLink>
                </li>
              </ol>
            </div>
          </div>
        </section>
      )}

      {/* 06 — Impact */}
      <section aria-labelledby="impact-title" className="inverse section">
        <div className="wrap">
          <SectionHead num="04" label="Impact" title={<>Opportunity should <em>travel further.</em></>} id="impact-title">
            Financial services and community work share one test: whether they reach the people who were furthest from them.
          </SectionHead>
          <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12">
            {hasPhotos(impactIds) && (
              <>
                <Photo id="mangu-relief-gathering" aspect="4 / 3" sizes="(min-width: 1024px) 58vw, 100vw" plate="Pl. 02 · Mission to Mangu" className="lg:col-span-7" />
                <Photo id="mangu-relief-unloading" aspect="3 / 4" sizes="(min-width: 1024px) 33vw, 100vw" plate="Pl. 03" className="lg:col-span-4 lg:col-start-9 lg:mt-32" />
              </>
            )}
            <div className="grid gap-12 md:grid-cols-3 lg:col-span-12 lg:mt-12">
              <article className="reveal border-t border-inverse-rule pt-6">
                <p className="label text-inverse-accent">Plateau State · 2023</p>
                <h3 className="headline mt-4 text-[1.75rem]">Mission to Mangu</h3>
                <p className="mt-4 text-inverse-soft">Paul organised and led a donation drive across five cities for families displaced by the 2023 crisis in Mangu, then took relief materials to an IDP camp with his team.</p>
                <p className="mt-6">
                  <ArrowLink href="/work/mission-to-mangu">The story</ArrowLink>
                </p>
              </article>
              <article className="reveal border-t border-inverse-rule pt-6">
                <p className="label text-inverse-accent">Jigawa State · August 2021</p>
                <h3 className="headline mt-4 text-[1.75rem]">A rural project in Bordo Village</h3>
                <p className="mt-4 text-inverse-soft">Paul took part in a rural transformation project in Bordo Village, carried out with the maternal-health social enterprise HelpMum.</p>
                <p className="mt-6">
                  <ArrowLink href="/work/bordo-village-rural-transformation">The project</ArrowLink>
                </p>
              </article>
              <article className="reveal border-t border-inverse-rule pt-6">
                <p className="label text-inverse-accent">Financial inclusion · from 2017</p>
                <h3 className="headline mt-4 text-[1.75rem]">Banking beyond the branch</h3>
                <p className="mt-4 text-inverse-soft">Agency banking lets a bank serve customers through local agents. Paul worked on developing such a network for a non-interest bank.</p>
                <p className="mt-6">
                  <ArrowLink href="/impact">More on impact</ArrowLink>
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 07 — Becoming Paul */}
      {showBecoming && (
        <section aria-labelledby="becoming-title" className="section overflow-hidden">
          <div className="wrap">
            <p className="folio reveal">
              <span className="num">05</span>
              <span>Becoming Paul</span>
            </p>
            <div className="mt-12 grid items-center gap-14 lg:grid-cols-12">
              <div className="lg:col-span-6 lg:col-start-1">
                <div className="bg-paper p-3 shadow-[0_40px_80px_-50px_rgb(0_0_0/0.5)] sm:p-5">
                  <Photo id="paul-2016-archive" aspect="1 / 1" sizes="(min-width: 1024px) 45vw, 100vw" caption={false} zoom />
                  <p className="caption mt-3 flex justify-between gap-4">
                    <span className="plate-no">From the archive</span>
                    <span>Instagram · 2 November 2016</span>
                  </p>
                </div>
              </div>
              <div className="lg:col-span-5 lg:col-start-8">
                <h2 id="becoming-title" className="sr-only">
                  Becoming Paul
                </h2>
                <blockquote className="reveal">
                  <p className="statement italic">“Can&apos;t wait to tell the world my story.”</p>
                  <footer className="caption mt-6">Paul Toje, on Instagram, 2 November 2016</footer>
                </blockquote>
                {isVisible(draftCopy.becoming) && (
                  <>
                    <div className="mt-10 flex flex-wrap items-center gap-4">
                      <PendingBadge approval={draftCopy.becoming.approval} label="Draft for Paul's approval" />
                    </div>
                    <p className="mt-6 max-w-md text-ink-soft">{draftCopy.becoming.paragraphs[0]}</p>
                  </>
                )}
                <p className="mt-8">
                  <ArrowLink href="/about#becoming">The story so far</ArrowLink>
                </p>
              </div>
            </div>
            <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-8 lg:mt-24 lg:grid-cols-12">
              <Photo id="paul-early-career" aspect="4 / 5" sizes="(min-width: 1024px) 25vw, 50vw" plate="Pl. 04" className="lg:col-span-3" />
              <Photo id="paul-professional-relationships" aspect="3 / 2" sizes="(min-width: 1024px) 40vw, 50vw" plate="Pl. 05" className="lg:col-span-5 lg:mt-20" />
              <Photo id="paul-personal-history" aspect="4 / 5" sizes="(min-width: 1024px) 25vw, 100vw" plate="Pl. 06" className="col-span-2 lg:col-span-3 lg:col-start-10" />
            </div>
          </div>
        </section>
      )}

      {/* 08 — Beyond the Work */}
      {showBeyond && (
        <section aria-labelledby="beyond-title" className="section border-t border-rule">
          <div className="wrap">
            <SectionHead num="06" label="Beyond the Work" title={<>There is more to life <em>than work.</em></>} id="beyond-title" />
            <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-8 lg:mt-24 lg:grid-cols-12">
              <div className="col-span-2 lg:col-span-5">
                <Photo id="paul-coffee-portrait" aspect="4 / 5" sizes="(min-width: 1024px) 38vw, 100vw" plate="Pl. 07" />
                <div className="reveal mt-10 max-w-md">
                  <p className="text-ink-soft">The person is more than the job title: culture, quieter mornings, the coast, and the people who share the road.</p>
                  <p className="mt-6">
                    <ArrowLink href="/beyond-the-work">Beyond the Work</ArrowLink>
                  </p>
                </div>
              </div>
              <Photo id="paul-cultural-portrait" aspect="3 / 4" sizes="(min-width: 1024px) 25vw, 50vw" plate="Pl. 08" className="lg:col-span-3 lg:mt-28" />
              <Photo id="paul-coastal-reflection" aspect="3 / 4" sizes="(min-width: 1024px) 25vw, 50vw" plate="Pl. 09" className="lg:col-span-3 lg:col-start-10 lg:mt-56" />
            </div>
          </div>
        </section>
      )}

      {/* 09 — Speaking and collaboration */}
      <section aria-labelledby="speaking-title" className="section bg-paper">
        <div className="wrap">
          <SectionHead num="07" label="Speaking & collaboration" title={<>Let&apos;s have a <em>meaningful conversation.</em></>} id="speaking-title">
            Paul welcomes invitations and conversations in these areas. The topics below are subjects he is available to discuss, not a list of past appearances.
          </SectionHead>
          <div className="mt-16 grid gap-14 lg:mt-20 lg:grid-cols-12">
            <ul className="lg:col-span-4 lg:col-start-4">
              {engagements.map((e) => (
                <li key={e.title} className="border-t border-rule py-5">
                  <h3 className="font-semibold">{e.title}</h3>
                  <p className="mt-1 text-[0.9375rem] text-ink-soft">{e.body}</p>
                </li>
              ))}
            </ul>
            <div className="lg:col-span-5">
              <h3 className="label text-bronze-ink">Topics available for discussion</h3>
              <ol className="mt-5 space-y-4">
                {speakingTopics.map((t, i) => (
                  <li key={t.title} className="grid grid-cols-[2rem_1fr] gap-3">
                    <span className="font-serif italic text-bronze-ink">{i + 1}.</span>
                    <span className="headline text-[1.3rem]">{t.title}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
                <Button href="/contact">Start a conversation</Button>
                <ArrowLink href="/speaking">Speaking &amp; media kit</ArrowLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
