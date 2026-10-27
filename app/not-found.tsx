import { ButtonLink } from "@/components/ButtonLink";
import { NigeriaMap } from "@/components/visuals/NigeriaMap";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="on-dark relative overflow-hidden bg-forest-900 text-ivory">
      <NigeriaMap tone="dark" showNeighbours={false} className="pointer-events-none absolute -right-[10%] top-0 h-full opacity-25" />
      <div className="wrap relative py-24 sm:py-36">
        <p className="eyebrow">Error 404</p>
        <h1 className="display mt-8 max-w-4xl text-[length:var(--text-h1)]">This page isn&apos;t here.</h1>
        <p className="lead mt-8 max-w-xl text-ivory/80">The link may be out of date, or the page may have moved. These are good places to continue:</p>
        <div className="mt-12 flex flex-wrap gap-4">
          <ButtonLink href="/" variant="gold">Home</ButtonLink>
          <ButtonLink href="/work" variant="ghostLight">Work</ButtonLink>
          <ButtonLink href="/writing" variant="ghostLight">Writing</ButtonLink>
        </div>
      </div>
    </section>
  );
}
