import { JsonLd } from "@/components/JsonLd";
import { ContactForm } from "@/components/ContactForm";
import { CopyButton } from "@/components/CopyButton";
import { PendingBadge } from "@/components/PendingBadge";
import { Photo } from "@/components/Photo";
import { SectionHead } from "@/components/ui";
import { bio, wordCount } from "@/content/bio";
import { appearances, mediaKitPath, photoTerms } from "@/content/media-kit";
import { fields, socialProfiles, speakingTopics } from "@/content/site";
import { heroPortraitId, getPhotoEntry, largestSrc, photoState, photos } from "@/lib/photos";
import { isVisible, visible } from "@/lib/visibility";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Speaking & media",
  description: "Speaking and media kit for Paul Toje: approved biographies in three lengths, topics available for discussion, press photographs and an enquiry form.",
  path: "/speaking",
});

export default function SpeakingPage() {
  const extended = bio.extended.join("\n\n");
  const bios = [
    { key: "short", name: "About 50 words", use: "Programmes, panels and author notes.", text: bio.short },
    { key: "medium", name: "About 100 words", use: "Articles and introductions.", text: bio.medium },
    { key: "extended", name: "About 250 words", use: "Profiles and speaker packs.", text: extended },
  ];
  const press = photos.filter((p) => p.category === "portraits" && photoState(p) === "ready");
  const linkedin = socialProfiles.find((s) => s.platform === "LinkedIn")!;
  const shownAppearances = visible(appearances);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Speaking & media", path: "/speaking" }])} />

      <section aria-labelledby="speaking-title" className="border-b border-rule">
        <div className="wrap grid gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:pb-24">
          <div className="flex flex-col lg:col-span-7">
            <p className="folio">Speaking &amp; media</p>
            <h1 id="speaking-title" className="display mt-8 text-[length:var(--text-h1)]">
              On banking, technology <em>and institutions.</em>
            </h1>
            <p className="lead mt-8 max-w-xl text-ink-soft">For conference organisers, podcast hosts, journalists and partners: approved biographies, topics, photographs and a direct line for invitations.</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <a href="#enquire" className="btn btn-primary">
                Send an invitation <span aria-hidden="true" className="arrow">→</span>
              </a>
              <a href={mediaKitPath} download className="arrow-link">
                Download the media kit <span className="text-sm font-normal text-ink-soft">(text)</span>
              </a>
            </div>
          </div>
          <div className="-mx-4 sm:mx-0 lg:col-span-4 lg:col-start-9">
            <Photo id={heroPortraitId()} aspect="4 / 5" priority sizes="(min-width: 1024px) 32vw, 100vw" plate="Approved portrait" />
          </div>
        </div>
      </section>

      {/* Biographies */}
      <section aria-labelledby="bios" className="section">
        <div className="wrap">
          <SectionHead num="01" label="Biographies" title="Three lengths, ready to use." id="bios">
            Use them as written, or shorten them. Please don&apos;t add titles, numbers or claims that aren&apos;t here.
          </SectionHead>
          <div className="mt-14 lg:ml-[25%]">
            {bios.map((b) => (
              <figure key={b.key} className="border-t border-ink py-10">
                <figcaption className="flex flex-wrap items-start justify-between gap-4">
                  <span>
                    <span className="label block text-bronze-ink">
                      {b.name} · {wordCount(b.text)} words
                    </span>
                    <span className="caption mt-1 block">{b.use}</span>
                  </span>
                  <CopyButton text={b.text} label={`${b.name.toLowerCase()} biography`} />
                </figcaption>
                <div className={`mt-6 max-w-3xl space-y-4 ${b.key === "short" ? "headline text-[clamp(1.35rem,1.15rem+0.7vw,1.75rem)]" : "text-[1.0625rem] leading-[1.8]"}`}>
                  {b.text.split("\n\n").map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Topics and expertise */}
      <section aria-labelledby="topics" className="section inverse">
        <div className="wrap">
          <SectionHead num="02" label="Topics" title={<>Available <em>for discussion.</em></>} id="topics">
            Subjects Paul is ready to speak and comment on. They are not a record of past talks.
          </SectionHead>
          <ol className="mt-14 grid gap-x-12 md:grid-cols-2 lg:ml-[25%]">
            {speakingTopics.map((t, i) => (
              <li key={t.title} className="reveal grid grid-cols-[2.5rem_1fr] gap-3 border-t border-inverse-rule py-7">
                <span className="font-serif text-xl italic text-inverse-accent">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="headline block text-[1.6rem]">{t.title}</span>
                  <span className="mt-2 block text-inverse-soft">{t.body}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-14 lg:ml-[25%]">
            <h3 className="label text-inverse-accent">Expertise and interests</h3>
            <p className="mt-4 max-w-3xl text-inverse-soft">{fields.join(" · ")}</p>
          </div>
        </div>
      </section>

      {/* Appearances, photographs, terms */}
      <section aria-labelledby="press" className="section">
        <div className="wrap">
          <SectionHead num="03" label="Press" title="Photographs and appearances." id="press" />
          <div className="mt-14 grid gap-14 lg:ml-[25%] lg:grid-cols-2">
            <div>
              <h3 className="label text-ink-soft">Press photographs</h3>
              {press.length ? (
                <ul className="mt-6 grid grid-cols-2 gap-4">
                  {press.map((p) => (
                    <li key={p.id}>
                      <Photo id={p.id} aspect="4 / 5" sizes="20vw" caption={false} />
                      <a href={largestSrc(getPhotoEntry(p.id))} download className="link mt-2 inline-flex min-h-11 items-center text-sm">
                        Download ({p.width} × {p.height})
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 max-w-md text-ink-soft">
                  High-resolution press photographs are being prepared. Until they are published, request one through the form below and Paul will send it directly.
                </p>
              )}
              {isVisible(photoTerms) && (
                <div className="mt-10">
                  <h4 className="flex flex-wrap items-center gap-3 font-semibold">
                    Terms of use <PendingBadge approval={photoTerms.approval} />
                  </h4>
                  <ul className="mt-4 space-y-3 text-[0.9375rem] text-ink-soft">
                    {photoTerms.items.map((t) => (
                      <li key={t} className="border-t border-rule pt-3">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <div>
              <h3 className="label text-ink-soft">Previous appearances</h3>
              {shownAppearances.length ? (
                <ul className="mt-6">
                  {shownAppearances.map((a) => (
                    <li key={a.title} className="border-t border-rule py-4">
                      {a.date} · {a.title}, {a.event}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 max-w-md text-ink-soft">Appearances are listed here only with a programme, recording or article to show for them. None is listed yet.</p>
              )}
              <h3 className="label mt-12 text-ink-soft">Verify</h3>
              <ul className="mt-4 space-y-2">
                {socialProfiles.map((s) => (
                  <li key={s.platform}>
                    <a href={s.url} target="_blank" rel="me noopener noreferrer" className="link">
                      {s.platform} · {s.handle}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquire" aria-labelledby="enquire-title" className="section bg-paper">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="folio">
              <span className="num">04</span>
              <span>Invitations</span>
            </p>
            <h2 id="enquire-title" className="headline mt-6 text-[length:var(--text-h2)]">
              Invite Paul.
            </h2>
            <p className="mt-6 max-w-sm text-ink-soft">Share the event, audience, date and format. Interview and media requests are welcome through the same form.</p>
          </div>
          <div className="border-t border-ink bg-canvas p-6 sm:p-10 lg:col-span-7 lg:col-start-6">
              <ContactForm linkedinUrl={linkedin.url} defaultTopic="speaking" />
          </div>
        </div>
      </section>
    </>
  );
}
