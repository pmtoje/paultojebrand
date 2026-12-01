import Link from "next/link";
import { nav, site, socialProfiles } from "@/content/site";
import { SocialIcon } from "./SocialIcon";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-forest-950 text-ivory">
      <div className="node-line" aria-hidden="true" />
      <div className="wrap grid gap-14 py-20 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="display text-[clamp(3rem,2rem+5vw,6.5rem)]">Paul Toje</p>
          <p className="headline mt-5 max-w-md text-2xl italic text-gold-lite">{site.positioning}</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="eyebrow mb-5">Explore</h2>
          <ul className="space-y-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline text-ivory/85 hover:text-ivory">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/media" className="link-underline text-ivory/85 hover:text-ivory">
                Media kit
              </Link>
            </li>
            <li>
              <a href="/feed.xml" type="application/atom+xml" className="link-underline text-ivory/85 hover:text-ivory">
                Writing feed
              </a>
            </li>
            <li>
              <Link href="/privacy" className="link-underline text-ivory/85 hover:text-ivory">
                Privacy
              </Link>
            </li>
          </ul>
        </nav>
        <div className="md:col-span-3">
          <h2 className="eyebrow mb-5">Elsewhere</h2>
          <ul className="space-y-3">
            {socialProfiles.map((s) => (
              <li key={s.platform}>
                <a href={s.url} rel="me noopener noreferrer" target="_blank" className="group inline-flex items-center gap-3 text-ivory/85 hover:text-ivory">
                  <SocialIcon platform={s.platform} className="h-4 w-4 text-gold-lite" />
                  <span className="link-underline">{s.platform}</span>
                  <span className="text-sm text-ivory/60">{s.handle}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <p className="wrap py-6 text-xs text-ivory/65">
          © {new Date().getFullYear()} Paul Toje · Every claim on this site is sourced · No tracking cookies
        </p>
      </div>
    </footer>
  );
}
