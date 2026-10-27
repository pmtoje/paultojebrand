"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { nav, site, socialProfiles } from "@/content/site";
import { SocialIcon } from "./SocialIcon";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const primary = nav.filter((n) => n.href !== "/contact");

  return (
    <header className="on-dark sticky top-0 z-40 border-b border-ivory/10 bg-forest-950 text-ivory">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" className="group flex items-baseline gap-2" aria-label={`${site.name}, home`}>
          <span className="headline text-[1.6rem] leading-none">Paul Toje</span>
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-clay transition-transform group-hover:scale-150" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9 text-[0.95rem]">
            {primary.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`link-underline py-2 transition-colors ${isActive(item.href) ? "text-gold-lite" : "text-ivory/80 hover:text-ivory"}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                aria-current={isActive("/contact") ? "page" : undefined}
                className="inline-flex min-h-11 items-center rounded-full bg-gold-lite px-5 font-semibold text-forest-950 transition-colors hover:bg-ivory"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex min-h-12 items-center gap-3 rounded-full border border-ivory/25 px-5 text-sm font-semibold lg:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((o) => !o)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span aria-hidden="true" className="flex w-5 flex-col gap-1.5">
            <span className={`h-px bg-ivory transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px bg-ivory transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <div id={menuId} hidden={!open} className="fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto bg-forest-950 lg:hidden">
        <nav aria-label="Main mobile" className="wrap flex min-h-full flex-col justify-between py-8">
          <ol className="space-y-1">
            {nav.map((item, i) => (
              <li key={item.href} className="border-b border-ivory/10">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex items-baseline gap-5 py-4 ${isActive(item.href) ? "text-gold-lite" : "text-ivory"}`}
                >
                  <span aria-hidden="true" className="w-8 text-sm tabular-nums text-ivory/60">
                    0{i + 1}
                  </span>
                  <span className="headline text-[2.6rem] leading-none">{item.label}</span>
                </Link>
              </li>
            ))}
          </ol>
          <ul className="mt-10 flex gap-3">
            {socialProfiles.map((s) => (
              <li key={s.platform}>
                <a href={s.url} target="_blank" rel="me noopener noreferrer" className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/25 text-ivory hover:border-gold-lite">
                  <SocialIcon platform={s.platform} />
                  <span className="sr-only">{s.platform} (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
