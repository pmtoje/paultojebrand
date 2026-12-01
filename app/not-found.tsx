import { Monogram } from "@/components/brand/Monogram";
import { ArrowLink, Button } from "@/components/ui";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="wrap grid gap-12 py-24 sm:py-36 lg:grid-cols-12">
      <div className="lg:col-span-3">
        <Monogram className="h-16 w-16 text-forest" />
      </div>
      <div className="lg:col-span-8">
        <p className="folio">Error 404</p>
        <h1 className="display mt-8 max-w-4xl text-[length:var(--text-h1)]">This page isn&apos;t here.</h1>
        <p className="lead mt-8 max-w-xl text-ink-soft">The link may be out of date, or the page may have moved. These are good places to continue:</p>
        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
          <Button href="/">Home</Button>
          <ArrowLink href="/work">Work</ArrowLink>
          <ArrowLink href="/perspectives">Perspectives</ArrowLink>
        </div>
      </div>
    </section>
  );
}
