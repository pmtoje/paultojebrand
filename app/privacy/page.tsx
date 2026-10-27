import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy notice",
  description: "How this website handles the information you send through the contact form.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy notice" />
      <Container className="py-16 lg:py-24"><div className="prose-editorial mx-auto max-w-3xl">
        <h2>What this site collects</h2>
        <p>
          The site sets no tracking or advertising cookies and runs no third-party analytics. If you use the contact form, it collects your name, your email address, an optional organisation, the topic you choose and your message.
        </p>
        <h2>How it is used</h2>
        <p>
          Your submission is sent by email to Paul Toje so that he can reply. It is not stored in a database on this website, sold or shared for marketing. The email is delivered through a transactional email provider that processes it only for delivery.
        </p>
        <p>
          To prevent abuse, the server briefly keeps your IP address in memory to limit how often messages can be sent. It is not written to storage.
        </p>
        <h2>Your rights</h2>
        <p>
          Under Nigeria&apos;s Data Protection Act 2023 and similar laws, you may ask for a copy of what you sent, or ask for it to be deleted. Reply to any email from Paul, or send a new message through the form, to make that request.
        </p>
        <h2>Changes</h2>
        <p>If this notice changes, the updated version will be published on this page.</p>
      </div></Container>
    </>
  );
}
