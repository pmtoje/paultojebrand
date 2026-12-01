import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { SectionIntro } from "@/components/SectionIntro";
import { PendingBadge } from "@/components/PendingBadge";
import { PortraitSlot } from "@/components/PortraitSlot";
import { CopyButton } from "@/components/CopyButton";
import { ButtonLink } from "@/components/ButtonLink";
import { JsonLd } from "@/components/JsonLd";
import { SocialIcon } from "@/components/SocialIcon";
import { bio } from "@/content/bio";
import { bioDownloadPath, mediaTopics, photoTerms } from "@/content/media-kit";
import { portrait, socialProfiles } from "@/content/site";
import { isVisible, siteMode } from "@/lib/visibility";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Media kit",
  description: "Biographies, photographs, topics and verified profiles for journalists, event organisers and anyone introducing Paul Toje.",
  path: "/media",
});

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

export default function MediaKitPage() {
  const extended = bio.extended.join("\n\n");
  const bios = [
    { key: "short", name: "Short", use: "Programmes, panels and author notes.", text: bio.short },
    { key: "media", name: "Media", use: "Articles and press introductions.", text: bio.media },
    { key: "extended", name: "Extended", use: "Profiles, long introductions and speaker packs.", text: extended },
  ];
  const showTerms = isVisible(photoTerms);
  const preview = siteMode() !== "production";

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Media kit", path: "/media" }])} />

      <PageHero
        eyebrow="Media kit"
        title={
          <>
            Everything you need to <em className="text-gold-lite">introduce Paul.</em>
          </>
        }
      >
        Approved biographies in three lengths, photographs and the topics Paul writes and speaks about. Every sentence here is sourced, so it can be used as written.
      </PageHero>

      {/* Biographies */}
      <section aria-labelledby="bios" className="section">
        <Container>
          <SectionIntro index="01" eyebrow="Biographies" title="Three lengths, ready to copy." id="bios">
            Use them as written, or shorten them. Please don&apos;t add titles, numbers or claims that aren&apos;t here.
          </SectionIntro>
          <div className="space-y-10 lg:ml-[25%]">
            {bios.map((b, i) => {
              const dark = i === 1;
              return (
                <figure key={b.key} className={`p-8 sm:p-10 ${dark ? "on-dark bg-forest-900 text-ivory" : "bg-paper"}`}>
                  <figcaption className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
                    <span>
                      <span className="eyebrow">
                        {b.name} · {words(b.text)} words
                      </span>
                      <span className={`mt-2 block text-sm ${dark ? "text-ivory/75" : "text-ink-soft"}`}>{b.use}</span>
                    </span>
                    <CopyButton text={b.text} label={`${b.name.toLowerCase()} biography`} dark={dark} />
                  </figcaption>
                  <div className={b.key === "extended" ? "prose-editorial" : "headline text-xl leading-relaxed"}>
                    {b.text.split("\n\n").map((p) => (
                      <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                  </div>
                </figure>
              );
            })}
            <p>
              <a href={bioDownloadPath} download className="inline-flex min-h-12 items-center gap-3 rounded-full border border-forest-700 px-7 py-3 font-semibold text-forest-700 hover:bg-forest-700 hover:text-ivory">
                Download all biographies <span className="text-sm font-normal">(plain text)</span>
              </a>
            </p>
          </div>
        </Container>
      </section>

      {/* Photographs */}
      <section aria-labelledby="photos" className="on-dark section bg-forest-900 text-ivory">
        <Container>
          <SectionIntro dark index="02" eyebrow="Photographs" title="Photographs of Paul." id="photos">
            {portrait
              ? "Download the full-resolution file below."
              : "Approved photographs are being prepared. Until then, ask through the contact page and Paul will send one directly."}
          </SectionIntro>
          <div className="grid gap-12 lg:ml-[25%] lg:grid-cols-2">
            {(portrait || preview) && (
              <div>
                <PortraitSlot sizes="(min-width: 1024px) 34vw, 90vw" className="aspect-[4/5] w-full" />
                {portrait && (
                  <p className="mt-6">
                    <a href={portrait.src} download className="link-underline font-semibold text-gold-lite">
                      Download portrait ({portrait.width} × {portrait.height}px)
                    </a>
                  </p>
                )}
              </div>
            )}
            {showTerms && (
              <div>
                <h3 className="flex flex-wrap items-center gap-3 font-semibold">
                  Terms of use <PendingBadge approval={photoTerms.approval} />
                </h3>
                <ul className="mt-6 space-y-4">
                  {photoTerms.items.map((t) => (
                    <li key={t} className="border-t border-ivory/15 pt-4 text-ivory/85">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Topics */}
      <section aria-labelledby="topics" className="section">
        <Container>
          <SectionIntro index="03" eyebrow="Topics" title="What Paul writes and speaks about." id="topics">
            Each topic comes from his published work and documented projects.
          </SectionIntro>
          <ul className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:ml-[25%]">
            {mediaTopics.map((t) => (
              <li key={t.title} className="border-t-2 border-forest-700 pt-5">
                <h3 className="headline text-2xl">{t.title}</h3>
                <p className="mt-3 text-ink-soft">{t.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Profiles and contact */}
      <section aria-labelledby="profiles" className="section bg-paper">
        <Container>
          <SectionIntro index="04" eyebrow="Verify and contact" title="Verified profiles." id="profiles">
            These are the only accounts that belong to Paul. For interviews, events or photographs, use the contact page and choose “Media request” or “Speaking engagement”.
          </SectionIntro>
          <ul className="flex flex-wrap gap-4 lg:ml-[25%]">
            {socialProfiles.map((s) => (
              <li key={s.platform}>
                <a href={s.url} rel="me noopener noreferrer" target="_blank" className="flex min-h-14 items-center gap-4 rounded-full border border-rule bg-ivory py-2 pl-2 pr-6 hover:border-forest-700">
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
          <p className="mt-14 lg:ml-[25%]">
            <ButtonLink href="/contact">Contact Paul</ButtonLink>
          </p>
        </Container>
      </section>
    </>
  );
}
