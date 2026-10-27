import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import { getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work and projects",
  description: "Case studies of Paul Toje's work: a cooperative operating system, agency banking network development, and a rural community project in Jigawa.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Work" title={<>Projects and <em className="text-gold-lite">case studies.</em></>}>
        A few well-documented projects rather than a long list. Each one says what kind of work it was, what Paul&apos;s role was, and what is still being confirmed.
      </PageHero>
      <Container className="py-16 lg:py-24">
        <ProjectExplorer projects={getProjects()} />
      </Container>
    </>
  );
}
