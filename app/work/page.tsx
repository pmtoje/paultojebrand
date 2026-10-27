import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import { getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work and projects",
  description: "Case studies of Paul Toje's work: agency banking network development, a rural community project in Jigawa, and a cooperative operating system.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHeader eyebrow="Work" title="Projects and case studies">
        Each entry says what kind of work it was and what Paul&apos;s role was. Where a detail is still being confirmed, the case study says so rather than filling the gap.
      </PageHeader>
      <Container className="py-16">
        <ProjectExplorer projects={getProjects()} />
      </Container>
    </>
  );
}
