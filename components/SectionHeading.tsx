import type { ReactNode } from "react";

export function SectionHeading({ index, eyebrow, title, id, children }: { index?: string; eyebrow: string; title: string; id?: string; children?: ReactNode }) {
  return (
    <header className="mb-10 grid gap-4 border-t border-rule pt-6 md:grid-cols-12">
      <p className="eyebrow md:col-span-3">
        {index && <span className="mr-3 tabular-nums">{index}</span>}
        {eyebrow}
      </p>
      <div className="md:col-span-9">
        <h2 id={id} className="display text-3xl sm:text-4xl">
          {title}
        </h2>
        {children && <div className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-muted">{children}</div>}
      </div>
    </header>
  );
}
