import { categoryLabels } from "@/content/projects";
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
  return ogImage({ eyebrow: p ? `Case study · ${categoryLabels[p.category]}` : "Case study", title: p?.title ?? "Work" });
}
