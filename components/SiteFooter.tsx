import Link from "next/link";
import { nav, site, socialProfiles } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mt-32 bg-panel text-on-panel">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-serif text-3xl">Paul Toje</p>
          <p className="mt-3 max-w-sm font-serif text-lg italic opacity-90">{site.positioning}</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] opacity-80">Explore</h2>
          <ul className="space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy" className="link-underline">
                Privacy
              </Link>
            </li>
          </ul>
        </nav>
        <div className="md:col-span-4">
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] opacity-80">Elsewhere</h2>
          <ul className="space-y-2 text-sm">
            {socialProfiles.map((s) => (
              <li key={s.platform}>
                <a href={s.url} rel="me noopener noreferrer" target="_blank" className="link-underline">
                  {s.platform} <span className="opacity-75">· {s.handle}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs opacity-80 sm:px-8">
          © {new Date().getFullYear()} Paul Toje. Every claim on this site is sourced. No tracking cookies.
        </p>
      </div>
    </footer>
  );
}
