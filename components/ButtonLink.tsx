import Link from "next/link";
import type { ReactNode } from "react";

export function ButtonLink({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "secondary" }) {
  const styles =
    variant === "primary"
      ? "bg-forest text-on-forest hover:bg-forest-soft"
      : "border border-forest text-forest hover:bg-forest hover:text-on-forest";
  return (
    <Link href={href} className={`inline-flex min-h-11 items-center justify-center px-6 py-3 text-sm font-semibold tracking-wide transition-colors ${styles}`}>
      {children}
    </Link>
  );
}
