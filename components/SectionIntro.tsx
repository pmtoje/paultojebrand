import type { ReactNode } from "react";

/** Numbered section opener: index + eyebrow on the left, oversized headline on the right. */
export function SectionIntro({
  index,
  eyebrow,
  title,
  id,
  children,
  dark = false,
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  id?: string;
  children?: ReactNode;
  dark?: boolean;
}) {
  return (
    <header className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12">
      <div className="md:col-span-4 lg:col-span-3">
        {index && (
          <p aria-hidden="true" className={`headline text-6xl tabular-nums md:text-7xl ${dark ? "text-gold-lite/80" : "text-gold-line"}`}>
            {index}
          </p>
        )}
        <p className="eyebrow mt-3">{eyebrow}</p>
      </div>
      <div className="md:col-span-8 lg:col-span-9">
        <h2 id={id} className="headline max-w-4xl text-[length:var(--text-h2)]">
          {title}
        </h2>
        {children && <div className={`lead mt-6 max-w-2xl ${dark ? "text-ivory/80" : "text-ink-soft"}`}>{children}</div>}
      </div>
    </header>
  );
}
