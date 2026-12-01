import Link from "next/link";
import type { ReactNode } from "react";
import { statusLabels } from "@/content/projects";
import type { WorkStatus } from "@/lib/types";

/** Section opener: folio ("02 — Selected work"), headline and optional standfirst. */
export function SectionHead({
  num,
  label,
  title,
  id,
  children,
  className = "",
  as: Tag = "h2",
  wide = false,
}: {
  num?: string;
  label: string;
  title: ReactNode;
  id?: string;
  children?: ReactNode;
  className?: string;
  as?: "h1" | "h2";
  wide?: boolean;
}) {
  return (
    <header className={`reveal grid gap-6 lg:grid-cols-12 ${className}`}>
      <p className="folio self-start lg:col-span-3 lg:pt-[0.9em]">
        {num && <span className="num">{num}</span>}
        <span>{label}</span>
      </p>
      <div className={wide ? "lg:col-span-9" : "lg:col-span-8"}>
        <Tag id={id} className={`headline ${Tag === "h1" ? "text-[length:var(--text-h1)]" : "text-[length:var(--text-h2)]"}`}>
          {title}
        </Tag>
        {children && <div className="lead mt-6 max-w-2xl text-ink-soft">{children}</div>}
      </div>
    </header>
  );
}

export function ArrowLink({ href, children, external = false, className = "" }: { href: string; children: ReactNode; external?: boolean; className?: string }) {
  const inner = (
    <>
      {children}
      <span aria-hidden="true" className="arrow">
        {external ? "↗" : "→"}
      </span>
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`arrow-link ${className}`}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={`arrow-link ${className}`}>
      {inner}
    </Link>
  );
}

export function Button({ href, children, variant = "primary", className = "" }: { href: string; children: ReactNode; variant?: "primary" | "ghost"; className?: string }) {
  return (
    <Link href={href} className={`btn btn-${variant} ${className}`}>
      {children}
      <span aria-hidden="true" className="arrow">
        →
      </span>
    </Link>
  );
}

/** Work status, always visible so visitors can tell a live product from a proposal. */
export function StatusTag({ status, className = "" }: { status: WorkStatus; className?: string }) {
  const tone = status === "live" || status === "initiative" ? "bg-forest" : status === "historical" ? "bg-muted" : "bg-bronze";
  return (
    <span className={`label inline-flex items-center gap-2 ${className}`}>
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${tone}`} />
      {statusLabels[status]}
    </span>
  );
}

/** Inner-page masthead: compact, typographic, with an optional visual to the right. */
export function Masthead({ label, title, children, aside, breadcrumb }: { label: string; title: ReactNode; children?: ReactNode; aside?: ReactNode; breadcrumb?: ReactNode }) {
  return (
    <section className="border-b border-rule">
      <div className={`wrap grid gap-12 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-12 ${aside ? "items-end" : ""}`}>
        <div className={aside ? "lg:col-span-7" : "lg:col-span-10"}>
          {breadcrumb}
          <p className="folio">{label}</p>
          <h1 className="display mt-8 text-[length:var(--text-h1)]">{title}</h1>
          {children && <div className="lead mt-8 max-w-2xl text-ink-soft">{children}</div>}
        </div>
        {aside && <div className="lg:col-span-5">{aside}</div>}
      </div>
    </section>
  );
}
