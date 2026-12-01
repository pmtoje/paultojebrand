import { JsonLd } from "@/components/JsonLd";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import { ProjectCover } from "@/components/ProjectCover";
import { Masthead } from "@/components/ui";
import { statusLabels } from "@/content/projects";
import { getProjects } from "@/lib/content";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work",
  description: "Case studies of Paul Toje's work in agency banking, financial inclusion, cooperative finance software and community development, each labelled with its real status.",
  path: "/work",
});

export default function WorkPage() {
  const projects = getProjects();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }])} />
      <Masthead label="Work" title={<>Ideas into <em>institutions.</em></>}>
        Each entry says what kind of work it is, what Paul&apos;s part in it was, and what is still being confirmed. Employer work is credited to the organisations and teams that delivered it.
      </Masthead>
      <div className="wrap py-14 lg:py-20">
        <p className="caption mb-10 max-w-3xl">
          Status key: {Object.values(statusLabels).join(" · ")}. Numbers appear only where a public source supports them.
        </p>
          <ProjectExplorer projects={projects} covers={Object.fromEntries(projects.map((p) => [p.slug, <ProjectCover key={p.slug} project={p} compact />]))} />
      </div>
    </>
  );
}
