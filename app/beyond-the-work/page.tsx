import { JsonLd } from "@/components/JsonLd";
import { PendingBadge } from "@/components/PendingBadge";
import { Photo, hasPhotos } from "@/components/Photo";
import { ArrowLink } from "@/components/ui";
import { draftCopy } from "@/content/site";
import { isVisible } from "@/lib/visibility";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Beyond the Work",
  description: "Beyond the Work: culture, quieter moments, the coast and shared experiences. The personal side of Paul Toje, told through photography.",
  path: "/beyond-the-work",
});

const ids = ["paul-coffee-portrait", "paul-cultural-portrait", "paul-coastal-reflection", "paul-personal-history", "paul-professional-relationships"];
const cultureSequence = ["paul-white-kaftan", "paul-black-agbada", "paul-celebration"];
const onTheMove = ["paul-travel", "paul-lounge", "paul-poolside"];

export default function BeyondPage() {
  const any = hasPhotos(ids);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Beyond the Work", path: "/beyond-the-work" }])} />

      <section aria-labelledby="beyond-title" className="border-b border-rule">
        <div className="wrap grid gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:pb-24">
          <div className="flex flex-col lg:col-span-5">
            <p className="folio">Beyond the Work</p>
            <h1 id="beyond-title" className="display mt-8 text-[length:var(--text-h1)]">
              There is more to life <em>than work.</em>
            </h1>
            {isVisible(draftCopy.beyond) && (
              <div className="mt-10 max-w-md">
                <p className="lead text-ink-soft">{draftCopy.beyond.paragraphs[0]}</p>
                <div className="mt-5">
                  <PendingBadge approval={draftCopy.beyond.approval} label="Draft for Paul's approval" />
                </div>
              </div>
            )}
            {!any && <p className="lead mt-10 max-w-md text-ink-soft">This part of the site is being prepared with Paul, from photographs he has chosen to share.</p>}
          </div>
          {any && (
            <div className="-mx-4 sm:mx-0 lg:col-span-6 lg:col-start-7">
              <Photo id="paul-coffee-portrait" aspect="4 / 5" priority sizes="(min-width: 1024px) 48vw, 100vw" plate="Pl. 01 · The quieter moments" caption={false} zoom />
            </div>
          )}
        </div>
      </section>

      {any && (
        <>
          <section aria-labelledby="culture" className="section">
            <div className="wrap grid items-end gap-12 lg:grid-cols-12">
              <Photo id="paul-cultural-portrait" aspect="4 / 5" sizes="(min-width: 1024px) 42vw, 100vw" plate="Pl. 02" className="lg:col-span-5" zoom />
              <div className="reveal lg:col-span-5 lg:col-start-8 lg:pb-16">
                <p className="folio">Culture and identity</p>
                <h2 id="culture" className="headline mt-6 text-[length:var(--text-h2)]">
                  Rooted, <em>and outward-looking.</em>
                </h2>
                <p className="mt-6 max-w-md text-ink-soft">Paul will describe the attire and the occasion in his own words. Nothing here is inferred from clothing alone.</p>
                <div className="mt-5">
                  <PendingBadge approval="pending" label="Paul's words to come" />
                </div>
              </div>
            </div>
          </section>

          {hasPhotos(cultureSequence) && (
            <section aria-label="Culture and identity, continued" className="pb-[clamp(4.5rem,2.5rem+7vw,10rem)]">
              <div className="wrap grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-12">
                <Photo id="paul-white-kaftan" aspect="3 / 4" sizes="(min-width: 1024px) 30vw, 50vw" plate="Pl. 02a" className="lg:col-span-4" zoom />
                <Photo id="paul-black-agbada" aspect="3 / 4" sizes="(min-width: 1024px) 30vw, 50vw" plate="Pl. 02b" className="lg:col-span-4 lg:mt-24" zoom />
                <Photo id="paul-celebration" aspect="1 / 1" sizes="(min-width: 1024px) 30vw, 100vw" plate="Pl. 02c" className="col-span-2 lg:col-span-4 lg:mt-48" zoom />
              </div>
            </section>
          )}

          <section aria-labelledby="perspective" className="section-tight bg-paper">
            <div className="wrap grid items-end gap-12 lg:grid-cols-12">
              <div className="reveal order-2 lg:order-1 lg:col-span-5 lg:pb-20">
                <p className="folio">A different perspective</p>
                <h2 id="perspective" className="headline mt-6 text-[clamp(1.75rem,1.35rem+1.6vw,3rem)]">
                  Distance from the desk is <em>where the clearest thinking happens.</em>
                </h2>
              </div>
              <Photo id="paul-coastal-reflection" aspect="3 / 4" sizes="(min-width: 1024px) 42vw, 100vw" plate="Pl. 03 · By the coast" caption={false} className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8" zoom />
            </div>
          </section>

          {hasPhotos(onTheMove) && (
            <section aria-labelledby="move" className="section">
              <div className="wrap">
                <div className="grid gap-6 lg:grid-cols-12">
                  <p className="folio lg:col-span-3">On the move</p>
                  <h2 id="move" className="headline max-w-2xl text-[clamp(1.6rem,1.3rem+1.2vw,2.5rem)] lg:col-span-8">
                    Departure halls, quiet corners, <em>and the time in between.</em>
                  </h2>
                </div>
                <div className="mt-14 grid gap-6 sm:gap-8 lg:grid-cols-12">
                  <Photo id="paul-travel" aspect="6 / 5" sizes="(min-width: 1024px) 58vw, 100vw" plate="Pl. 04" className="lg:col-span-7" zoom />
                  <div className="grid grid-cols-2 gap-4 sm:gap-8 lg:col-span-5">
                    <Photo id="paul-lounge" aspect="3 / 4" sizes="(min-width: 1024px) 20vw, 50vw" plate="Pl. 05" zoom />
                    <Photo id="paul-poolside" aspect="3 / 4" sizes="(min-width: 1024px) 20vw, 50vw" plate="Pl. 06" className="mt-16" zoom />
                  </div>
                </div>
              </div>
            </section>
          )}

          <section aria-labelledby="people" className="section inverse">
            <div className="wrap">
              <p className="folio">People and shared experiences</p>
              <h2 id="people" className="headline mt-6 max-w-3xl text-[length:var(--text-h2)]">
                Nobody builds <em>alone.</em>
              </h2>
              <div className="mt-14 grid gap-8 md:grid-cols-12">
                <Photo id="paul-personal-history" aspect="4 / 3" sizes="(min-width: 768px) 50vw, 100vw" plate="Pl. 07" className="md:col-span-6" zoom />
                <Photo id="paul-professional-relationships" aspect="4 / 3" sizes="(min-width: 768px) 42vw, 100vw" plate="Pl. 08" className="md:col-span-5 md:col-start-8 md:mt-24" zoom />
              </div>
              <p className="caption mt-10 max-w-xl">Other people in these photographs are not named, and the photographs publish only with their consent.</p>
            </div>
          </section>
        </>
      )}

      <section aria-labelledby="notes" className="section-tight border-t border-rule">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <p className="folio lg:col-span-3">Personal notes</p>
          <div className="lg:col-span-7">
            <h2 id="notes" className="headline text-[length:var(--text-h3)]">
              Books, travel, sport and the things that hold his curiosity.
            </h2>
            <p className="mt-5 max-w-xl text-ink-soft">Paul will publish short reflections here as Perspectives in the “Reflection” format. Only interests he confirms will appear.</p>
            <p className="mt-8">
              <ArrowLink href="/perspectives">Read Perspectives</ArrowLink>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
