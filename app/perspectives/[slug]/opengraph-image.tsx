import { getPerspective, getPerspectives, perspectiveCategories } from "@/lib/perspectives";
import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Perspective by Paul Toje";

export function generateStaticParams() {
  return getPerspectives().map((e) => ({ slug: e.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const e = getPerspective((await params).slug);
  return ogImage({ eyebrow: e ? `Perspectives · ${perspectiveCategories[e.category]}` : "Perspectives", title: e?.title ?? "Perspectives" });
}
