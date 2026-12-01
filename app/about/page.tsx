import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PendingBadge } from "@/components/PendingBadge";
import { Photo, hasPhotos } from "@/components/Photo";
import { Monogram } from "@/components/brand/Monogram";
import { ArrowLink, Button } from "@/components/ui";
import { NigeriaMap } from "@/components/visuals/NigeriaMap";
import { bio, pendingBioFacts } from "@/content/bio";
import { draftCopy, milestones } from "@/content/site";
import { getPrinciples } from "@/lib/content";
import { isVisible, visible } from "@/lib/visibility";
import { breadcrumbJsonLd, pageMetadata, profilePageJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description: "About Paul Toje: a Nigerian banking, technology and product professional. Agency banking, community work, writing on innovation, and software for member institutions.",
  path: "/about",
  type: "profile",
});

function Chapter({ num, label, id, children, className = "" }: { num: string; label: string; id: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`section ${className}`}>
      <div className="wrap">
        <h2 id={`${id}-h`} className="folio reveal">
          <span className="num">{num}</span>
          <span>{label}</span>
        </h2>
        {children}
      </div>
    </section>
  );
}

export default function AboutPage() {
  const facts = visible(pendingBioFacts);
  const principles = getPrinciples();
  const [firstPara, ...restParas] = bio.extended;
  const showBecoming = hasPhotos(["paul-2016-archive"]);
  const beyondIds = ["paul-coffee-portrait", "paul-cultural-portrait", "paul-coastal-reflection"];

  let n = 1;
  const next = () => String(n++).padStart(2, "0");

  return (
    <>
      <JsonLd data={profilePageJsonLd()} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />

      {/* The person behind the work */}
      <section aria-labelledby="about-title" className="border-b border-rule">
        <div className="wrap grid gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-24">
          <div className="-mx-4 sm:mx-0 lg:col-span-6">
            <Photo
              id="paul-professional-candid"
              aspect="4 / 5"
              priority
              sizes="(min-width: 1024px) 48vw, 100vw"
              plate="Pl. 01"
              zoom
              fallback={
                <div className="aspect-[4/5] bg-paper p-8 text-forest">
                  <NigeriaMap highlight={["lagos", "abuja", "jigawa"]} label="Map of Nigeria marking Lagos, Abuja and Jigawa State" className="h-full w-full" />
                </div>
              }
            />
          </div>
          <div className="flex flex-col lg:col-span-5 lg:col-start-8 lg:pt-10">
            <p className="folio">About</p>
            <h1 id="about-title" className="display mt-8 text-[length:var(--text-h1)]">
              The person <em>behind the work.</em>
            </h1>
            <p className="lead mt-10 text-ink-soft">{firstPara}</p>
            <p className="headline mt-auto pt-12 text-[clamp(1.35rem,1.15rem+0.8vw,1.85rem)] italic text-forest">{bio.thesis}</p>
          </div>
        </div>
      </section>

      {/* How I think */}
      {isVisible(draftCopy.howIThink) && (
        <Chapter num={next()} label="How I think" id="how-i-think">
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <PendingBadge approval={draftCopy.howIThink.approval} label="Draft for Paul's approval" />
            </div>
            <div className="space-y-8 lg:col-span-8">
              {draftCopy.howIThink.paragraphs.map((p, i) => (
                <p key={p.slice(0, 20)} className={`reveal ${i === 0 ? "statement text-[clamp(1.6rem,1.2rem+1.8vw,2.75rem)]" : "max-w-2xl text-[1.0625rem] leading-[1.8] text-ink-soft lg:ml-[25%]"}`}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </Chapter>
      )}

      {/* The professional journey */}
      <Chapter num={next()} label="The professional journey" id="journey" className="bg-paper">
        <div className="mt-12 grid gap-14 lg:grid-cols-12">
          <div className="prose-plain text-[1.0625rem] leading-[1.8] lg:col-span-6">
            {restParas.map((p) => (
              <p key={p.slice(0, 24)} className="reveal">
                {p}
              </p>
            ))}
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <ol className="border-l border-rule">
              {milestones.map((m) => (
                <li key={m.title} className="relative pb-10 pl-8 last:pb-0">
                  <span aria-hidden="true" className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full border border-bronze bg-paper" />
                  <p className="font-serif text-xl tabular-nums text-bronze-ink">{m.date}</p>
                  <h3 className="headline mt-1 text-[1.5rem]">
                    <Link href={m.href} className="hover:underline hover:decoration-1 hover:underline-offset-4">
                      {m.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-[0.9375rem] text-ink-soft">{m.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
        {hasPhotos(["paul-early-career", "paul-professional-relationships"]) && (
          <div className="mt-20 grid gap-8 md:grid-cols-12">
            <Photo id="paul-early-career" aspect="4 / 5" sizes="(min-width: 768px) 33vw, 100vw" plate="Pl. 02" className="md:col-span-4" />
            <Photo id="paul-professional-relationships" aspect="3 / 2" sizes="(min-width: 768px) 58vw, 100vw" plate="Pl. 03" className="md:col-span-7 md:col-start-6 md:mt-24" />
          </div>
        )}
        {facts.length > 0 && (
          <dl className="mt-20 grid gap-8 border-t border-ink pt-8 md:grid-cols-2 lg:ml-[25%]">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="flex flex-wrap items-center gap-3 label text-ink-soft">
                  {f.label} <PendingBadge approval={f.approval} />
                </dt>
                <dd className="headline mt-3 text-2xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </Chapter>

      {/* What I believe */}
      {principles.length > 0 && (
        <Chapter num={next()} label="What I believe" id="beliefs">
          <ol className="mt-12 lg:ml-[25%]">
            {principles.map((p, i) => (
              <li key={p.title} className="reveal grid gap-4 border-t border-rule py-10 md:grid-cols-12 md:gap-8">
                <span className="font-serif text-3xl italic text-bronze-ink md:col-span-1">{i + 1}</span>
                <div className="md:col-span-11">
                  <h3 className="headline flex flex-wrap items-center gap-4 text-[clamp(1.6rem,1.3rem+1vw,2.25rem)]">
                    {p.title} <PendingBadge approval={p.approval} />
                  </h3>
                  <p className="mt-4 max-w-2xl text-[1.0625rem] leading-[1.8] text-ink-soft">{p.body}</p>
                  <p className="caption mt-4">
                    Grounded in:{" "}
                    <Link href={p.evidence.href} className="link">
                      {p.evidence.label}
                    </Link>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Chapter>
      )}

      {/* Becoming Paul */}
      {showBecoming && (
        <Chapter num={next()} label="Becoming Paul" id="becoming" className="inverse">
          <div className="mt-12 grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="bg-paper p-3 sm:p-4">
                <Photo id="paul-2016-archive" aspect="1 / 1" sizes="(min-width: 1024px) 40vw, 100vw" caption={false} zoom />
              </div>
              <p className="caption mt-3">From the archive · Instagram, 2 November 2016</p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <blockquote>
                <p className="statement italic">“Can&apos;t wait to tell the world my story.”</p>
                <footer className="caption mt-5">Paul Toje, on Instagram, 2 November 2016</footer>
              </blockquote>
              {isVisible(draftCopy.becoming) && (
                <>
                  <div className="mt-10 space-y-5 text-inverse-soft">
                    {draftCopy.becoming.paragraphs.map((p) => (
                      <p key={p.slice(0, 20)}>{p}</p>
                    ))}
                  </div>
                  <div className="mt-6">
                    <PendingBadge approval={draftCopy.becoming.approval} label="Draft for Paul's approval" />
                  </div>
                </>
              )}
            </div>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:ml-[25%]">
            <Photo id="paul-2016-monday" aspect="1 / 1" sizes="(min-width: 640px) 36vw, 100vw" plate="From the archive" zoom />
            <Photo id="paul-personal-history" aspect="4 / 3" sizes="(min-width: 640px) 36vw, 100vw" plate="Shared experiences" />
          </div>
        </Chapter>
      )}

      {/* Beyond professional titles */}
      {hasPhotos(beyondIds) && (
        <Chapter num={next()} label="Beyond professional titles" id="beyond">
          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-12">
            <Photo id="paul-coffee-portrait" aspect="4 / 5" sizes="(min-width: 1024px) 30vw, 50vw" plate="Pl. 07" className="lg:col-span-4" />
            <Photo id="paul-cultural-portrait" aspect="4 / 5" sizes="(min-width: 1024px) 30vw, 50vw" plate="Pl. 08" className="lg:col-span-4 lg:mt-16" />
            <div className="col-span-2 flex flex-col justify-end lg:col-span-3 lg:col-start-10">
              <p className="text-ink-soft">The person is more than the job title: culture, family, quieter moments and the places that restore perspective.</p>
              <p className="mt-6">
                <ArrowLink href="/beyond-the-work">Beyond the Work</ArrowLink>
              </p>
            </div>
          </div>
        </Chapter>
      )}

      {/* What comes next */}
      {isVisible(draftCopy.whatsNext) && (
        <Chapter num={next()} label="What comes next" id="next" className="bg-paper">
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <PendingBadge approval={draftCopy.whatsNext.approval} label="Draft for Paul's approval" />
            </div>
            <div className="space-y-6 lg:col-span-7">
              {draftCopy.whatsNext.paragraphs.map((p, i) => (
                <p key={p.slice(0, 20)} className={i === 0 ? "headline text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)]" : "max-w-2xl text-[1.0625rem] leading-[1.8] text-ink-soft"}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </Chapter>
      )}

      {/* Downloads */}
      <section aria-labelledby="downloads" className="section-tight border-t border-rule">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Monogram className="h-12 w-12 text-forest" />
          </div>
          <div className="lg:col-span-8">
            <h2 id="downloads" className="headline text-[length:var(--text-h3)]">
              Biographies and résumé
            </h2>
            <p className="mt-4 max-w-2xl text-ink-soft">Approved biographies in 50, 100 and 250 words are ready to copy or download. A résumé is available on request while Paul prepares an approved version for publication.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
              <a href="/speaking/media-kit.txt" download className="btn btn-primary">
                Download the media kit <span className="text-sm font-normal opacity-80">(text)</span>
              </a>
              <Button href="/speaking" variant="ghost">
                Speaking &amp; media kit
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
