import { statusLabels } from "@/content/projects";
import { getProject, getProjects } from "@/lib/content";
import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Case study by Paul Toje";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  return ogImage({ eyebrow: p ? `Work · ${statusLabels[p.status]}` : "Work", title: p?.title ?? "Work" });
}
