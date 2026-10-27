import Link from "next/link";
import type { Project } from "@/lib/types";
import { categoryLabels, statusLabels } from "@/content/projects";
import { PendingBadge } from "./PendingBadge";

export function ProjectCard({ project, headingLevel = "h3" }: { project: Project; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col border-t-2 border-forest bg-surface p-6 transition-shadow hover:shadow-[0_1px_0_0_var(--color-gold-line)]">
      <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
        <span className="text-gold">{categoryLabels[project.category]}</span>
        <span aria-hidden="true">·</span>
        <span>{project.period}</span>
        <PendingBadge approval={project.approval} />
      </div>
      <Heading className="font-serif text-2xl leading-snug">
        <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
          <span className="link-underline">{project.title}</span>
        </Link>
      </Heading>
      <p className="mt-3 flex-1 leading-relaxed text-ink-muted">{project.summary}</p>
      <p className="mt-6 text-sm">
        <span className="text-ink-muted">Status: </span>
        <span className="font-medium">{statusLabels[project.status]}</span>
      </p>
    </article>
  );
}
