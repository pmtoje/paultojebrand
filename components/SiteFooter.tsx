import Link from "next/link";
import { nav, site, socialProfiles } from "@/content/site";
import { Monogram } from "./brand/Monogram";

/** The colophon: closes every page like the last page of a well-made publication. */
export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="inverse">
      <div className="wrap pb-10 pt-20 sm:pt-28">
        <div className="grid gap-14 border-b border-inverse-rule pb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Monogram className="h-14 w-14 text-inverse-accent" />
            <p className="display mt-10 text-[clamp(3rem,1.6rem+7vw,8.5rem)]">Paul Toje</p>
            <p className="headline mt-6 max-w-xl text-[clamp(1.25rem,1.1rem+0.6vw,1.6rem)] italic text-inverse-soft">{site.positioning}</p>
          </div>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-5 lg:pt-4">
            <nav aria-label="Footer">
              <h2 className="label text-inverse-accent">Index</h2>
              <ul className="mt-5 space-y-2.5">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="link">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/speaking" className="link">
                    Speaking &amp; media
                  </Link>
                </li>
              </ul>
            </nav>
            <div>
              <h2 className="label text-inverse-accent">Elsewhere</h2>
              <ul className="mt-5 space-y-2.5">
                {socialProfiles.map((s) => (
                  <li key={s.platform}>
                    <a href={s.url} rel="me noopener noreferrer" target="_blank" className="link">
                      {s.platform}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a href="/feed.xml" type="application/atom+xml" className="link">
                    Writing feed
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="label text-inverse-accent">Correspond</h2>
              <p className="mt-5 text-inverse-soft">For speaking, partnerships and opportunities.</p>
              <p className="mt-4">
                <Link href="/contact" className="arrow-link">
                  Write to Paul <span aria-hidden="true" className="arrow">→</span>
                </Link>
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 pt-8 text-[0.8125rem] text-inverse-soft sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Paul Toje. Every claim on this site is sourced.</p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy" className="link">
              Privacy
            </Link>
            <span>No tracking cookies</span>
            <span>Set in Newsreader &amp; Inter</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
