"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { nav, site, socialProfiles } from "@/content/site";
import { Wordmark } from "./brand/Wordmark";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  const pathname = usePathname();
  // The drawer belongs to the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (next: boolean | ((o: boolean) => boolean)) => setOpenOn((typeof next === "function" ? next(open) : next) ? pathname : null);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOn(null);
        buttonRef.current?.focus();
      }
      // Keep keyboard focus inside the open drawer.
      if (e.key === "Tab" && panel) {
        const items = [buttonRef.current, ...panel.querySelectorAll<HTMLElement>("a, button")].filter(Boolean) as HTMLElement[];
        const first = items[0]!;
        const last = items[items.length - 1]!;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const primary = nav.filter((n) => n.href !== "/contact");

  // The drawer is a sibling of <header>, not a child: the header's backdrop-filter would
  // otherwise become the containing block for the drawer's fixed positioning.
  return (
    <>
    <header role="banner" className="sticky top-0 z-50 border-b border-rule bg-canvas/92 text-ink backdrop-blur-md supports-[backdrop-filter]:bg-canvas/80">
      <div className="wrap flex h-[4.25rem] items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.name}, home`} className="relative z-10 -my-2 py-2">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-8 text-[0.9rem]">
            {primary.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative inline-flex min-h-11 items-center transition-colors after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:bg-current after:transition-transform ${
                    isActive(item.href) ? "text-ink after:scale-x-100" : "text-ink-soft after:scale-x-0 hover:text-ink hover:after:scale-x-100"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="flex items-center gap-3">
              <Link href="/contact" aria-current={isActive("/contact") ? "page" : undefined} className="btn btn-ghost min-h-11 px-5 py-2">
                Contact
              </Link>
              <ThemeToggle />
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-1 xl:hidden">
          <ThemeToggle />
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((o) => !o)}
            className="relative z-10 inline-flex min-h-11 items-center gap-3 px-2 text-sm font-semibold"
          >
            <span>{open ? "Close" : "Menu"}</span>
            <span aria-hidden="true" className="relative block h-3 w-6">
              <span className={`absolute left-0 h-px w-6 bg-current transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-6 bg-current transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

    </header>
      <div
        ref={panelRef}
        id={menuId}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[4.25rem] z-[45] overflow-y-auto border-t border-rule bg-canvas xl:hidden"
      >
        <nav aria-label="Main mobile" className="wrap flex min-h-full flex-col justify-between gap-12 py-10">
          <ol className="space-y-1">
            {nav.map((item, i) => (
              <li key={item.href} className="border-b border-rule">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex min-h-16 items-baseline gap-5 py-3"
                >
                  <span aria-hidden="true" className="label w-6 text-bronze-ink tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`headline text-[2rem] ${isActive(item.href) ? "italic" : ""}`}>{item.label}</span>
                </Link>
              </li>
            ))}
          </ol>
          <div>
            <p className="label text-ink-soft">Elsewhere</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {socialProfiles.map((s) => (
                <li key={s.platform}>
                  <a href={s.url} rel="me noopener noreferrer" target="_blank" className="link inline-flex min-h-11 items-center">
                    {s.platform}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
        </>
  );
}
