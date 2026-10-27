import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ButtonLink";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <Container className="py-24 sm:py-32">
      <p className="eyebrow">Error 404</p>
      <h1 className="display mt-5 text-5xl sm:text-6xl">This page isn&apos;t here.</h1>
      <p className="mt-6 max-w-xl text-lg text-ink-muted">
        The link may be out of date, or the page may have moved. These are good places to continue:
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <ButtonLink href="/">Home</ButtonLink>
        <ButtonLink href="/work" variant="secondary">Work</ButtonLink>
        <ButtonLink href="/writing" variant="secondary">Writing</ButtonLink>
      </div>
    </Container>
  );
}
