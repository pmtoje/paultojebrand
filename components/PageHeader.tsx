import type { ReactNode } from "react";
import { Container } from "./Container";

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="border-b border-rule">
      <Container className="py-16 sm:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display mt-5 max-w-4xl text-4xl sm:text-6xl">{title}</h1>
        {children && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">{children}</div>}
      </Container>
    </div>
  );
}
