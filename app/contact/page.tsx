import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { collaboration, socialProfiles } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact and collaboration",
  description: "Get in touch with Paul Toje about consulting, partnerships, speaking, technology projects, media requests or professional connections.",
  path: "/contact",
});

export default function ContactPage() {
  const linkedin = socialProfiles.find((s) => s.platform === "LinkedIn")!;
  return (
    <>
      <PageHeader eyebrow="Contact" title="Start a conversation">
        For consulting enquiries, partnerships, speaking, technology projects, media requests or professional connections.
      </PageHeader>
      <Container className="py-16">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <ContactForm linkedinUrl={linkedin.url} />
          </div>
          <aside className="md:col-span-4 md:col-start-9" aria-labelledby="ways">
            <h2 id="ways" className="eyebrow mb-6">Good reasons to write</h2>
            <ul className="space-y-6">
              {collaboration.map((c) => (
                <li key={c.title} className="border-l-2 border-gold-line pl-4">
                  <h3 className="font-serif text-lg">{c.title}</h3>
                  <p className="mt-1 text-sm text-ink-muted">{c.body}</p>
                </li>
              ))}
            </ul>
            <h2 className="eyebrow mb-3 mt-12">Elsewhere</h2>
            <ul className="space-y-2 text-sm">
              {socialProfiles.map((s) => (
                <li key={s.platform}>
                  <a href={s.url} rel="me noopener noreferrer" target="_blank" className="underline underline-offset-2">
                    {s.platform}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>{" "}
                  <span className="text-ink-muted">{s.handle}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Container>
    </>
  );
}
