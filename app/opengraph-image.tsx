import { hero, site } from "@/content/site";
import { ogImage, ogSize } from "@/lib/og";

export const alt = `${site.name}: ${hero.lines.join(" ")}`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogImage({ eyebrow: site.concept, title: hero.lines.join(" ") });
}
