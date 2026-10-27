import type { ReactNode } from "react";
import { Container } from "./Container";

/** Dark, full-bleed opener for inner pages. */
export function PageHero({ eyebrow, title, children, aside, breadcrumb }: { eyebrow: string; title: ReactNode; children?: ReactNode; aside?: ReactNode; breadcrumb?: ReactNode }) {
  return (
    <section className="on-dark relative overflow-hidden bg-forest-900 text-ivory">
      <Container className="relative grid items-end gap-12 pb-16 pt-14 sm:pb-24 sm:pt-20 lg:grid-cols-12">
        <div className={aside ? "lg:col-span-7" : "lg:col-span-10"}>
          {breadcrumb}
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display mt-6 text-[length:var(--text-h1)]">{title}</h1>
          {children && <div className="lead mt-8 max-w-2xl text-ivory/80">{children}</div>}
        </div>
        {aside && <div className="lg:col-span-5">{aside}</div>}
      </Container>
      <div className="node-line" aria-hidden="true" />
    </section>
  );
}
