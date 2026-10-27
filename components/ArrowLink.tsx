import Link from "next/link";
import type { ReactNode } from "react";

export function ArrowLink({ href, children, external = false, className = "" }: { href: string; children: ReactNode; external?: boolean; className?: string }) {
  const content = (
    <>
      <span className="link-underline">{children}</span>
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
        {external ? "↗" : "→"}
      </span>
    </>
  );
  const cls = `group inline-flex items-center gap-2 font-medium text-forest ${className}`;
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {content}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  ) : (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
