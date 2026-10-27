import { Container } from "@/components/Container";
import { ContactForm } from "@/components/ContactForm";
import { SocialIcon } from "@/components/SocialIcon";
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
    <div className="grid lg:min-h-[calc(100dvh-4.5rem)] lg:grid-cols-2">
      <section aria-labelledby="contact-title" className="on-dark relative overflow-hidden bg-forest-900 text-ivory">
        <div className="wrap lg:!max-w-none lg:!pr-16 flex h-full flex-col justify-between gap-16 py-16 lg:py-24">
          <div>
            <p className="eyebrow">Contact</p>
            <h1 id="contact-title" className="display mt-8 text-[length:var(--text-h1)]">
              Let&apos;s talk<span className="text-clay">.</span>
            </h1>
            <p className="lead mt-8 max-w-lg text-ivory/80">
              For consulting enquiries, partnerships, speaking, technology projects, media requests or professional connections.
            </p>
          </div>
          <div>
            <h2 className="eyebrow mb-6">Good reasons to write</h2>
            <ul className="grid gap-6 sm:grid-cols-2">
              {collaboration.map((c) => (
                <li key={c.title} className="border-t border-ivory/15 pt-4">
                  <h3 className="headline text-xl">{c.title}</h3>
                  <p className="mt-1 text-sm text-ivory/70">{c.body}</p>
                </li>
              ))}
            </ul>
            <h2 className="eyebrow mb-4 mt-12">Elsewhere</h2>
            <ul className="flex flex-wrap gap-3">
              {socialProfiles.map((s) => (
                <li key={s.platform}>
                  <a href={s.url} rel="me noopener noreferrer" target="_blank" className="inline-flex min-h-12 items-center gap-3 rounded-full border border-ivory/25 px-5 text-sm hover:border-gold-lite hover:text-gold-lite">
                    <SocialIcon platform={s.platform} className="h-4 w-4" />
                    {s.platform}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section aria-label="Contact form" className="bg-paper">
        <Container className="py-16 lg:!max-w-none lg:!pl-16 lg:py-24">
          <div className="max-w-xl">
            <p className="eyebrow">Send a message</p>
            <p className="headline mt-5 text-3xl">Paul reads every message and replies by email.</p>
            <div className="mt-10">
              <ContactForm linkedinUrl={linkedin.url} />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
