import { JsonLd } from "@/components/JsonLd";
import { ContactForm } from "@/components/ContactForm";
import { engagements, socialProfiles } from "@/content/site";
import { enquiryTopics } from "@/lib/contact";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Contact Paul Toje about speaking engagements, professional opportunities, strategic partnerships, media interviews and advisory conversations.",
  path: "/contact",
});

export default function ContactPage() {
  const linkedin = socialProfiles.find((s) => s.platform === "LinkedIn")!;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <div className="wrap grid gap-16 pb-20 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-12 lg:pb-28">
        <section aria-labelledby="contact-title" className="lg:col-span-5">
          <p className="folio">Contact</p>
          <h1 id="contact-title" className="display mt-8 text-[length:var(--text-h1)]">
            Let&apos;s have a <em>meaningful conversation.</em>
          </h1>
          <p className="lead mt-8 max-w-md text-ink-soft">Tell Paul what you have in mind. Messages go straight to him, and he replies by email.</p>
          <h2 className="label mt-14 text-ink-soft">Write about</h2>
          <ul className="mt-4 border-t border-rule">
            {enquiryTopics.map((t) => (
              <li key={t.value} className="border-b border-rule py-3 font-serif text-xl">
                {t.label}
              </li>
            ))}
          </ul>
          <p className="caption mt-8 max-w-sm">
            {engagements.map((e) => e.title).join(" · ")}. Prefer LinkedIn?{" "}
            <a href={linkedin.url} target="_blank" rel="me noopener noreferrer" className="link">
              Message Paul there<span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
        </section>
        <section aria-label="Contact form" className="lg:col-span-6 lg:col-start-7">
          <div className="border-t border-ink bg-paper p-6 sm:p-10">
              <ContactForm linkedinUrl={linkedin.url} />
          </div>
        </section>
      </div>
    </>
  );
}
