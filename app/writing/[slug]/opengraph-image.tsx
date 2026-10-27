import { getWriting, getWritingEntry, writingCategories } from "@/lib/writing";
import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Essay by Paul Toje";

export function generateStaticParams() {
  return getWriting().map((e) => ({ slug: e.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const e = getWritingEntry((await params).slug);
  return ogImage({ eyebrow: e ? `Writing · ${writingCategories[e.category]}` : "Writing", title: e?.title ?? "Writing" });
}
