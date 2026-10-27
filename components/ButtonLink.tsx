import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  primary: "bg-forest-700 text-ivory hover:bg-forest-900",
  outline: "border border-forest-700 text-forest-700 hover:bg-forest-700 hover:text-ivory",
  gold: "bg-gold-lite text-forest-950 hover:bg-ivory",
  ghostLight: "border border-ivory/40 text-ivory hover:border-gold-lite hover:text-gold-lite",
} as const;

export function ButtonLink({ href, children, variant = "primary", className = "" }: { href: string; children: ReactNode; variant?: keyof typeof variants; className?: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-7 py-3 text-[0.95rem] font-semibold tracking-wide transition-colors ${variants[variant]} ${className}`}
    >
      {children}
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
    </Link>
  );
}
