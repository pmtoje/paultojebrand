import { site } from "@/content/site";
import { ogImage, ogSize } from "@/lib/og";

export const alt = `${site.name}: ${site.positioning}`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogImage({ eyebrow: site.eyebrow, title: site.positioning });
}
