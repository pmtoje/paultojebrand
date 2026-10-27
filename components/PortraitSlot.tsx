import Image from "next/image";
import { portrait } from "@/content/site";
import { siteMode } from "@/lib/visibility";

/**
 * Shows Paul's authorised portrait when one is configured. In preview mode,
 * an empty slot is drawn so the layout can be reviewed; in production it renders nothing.
 */
export function PortraitSlot({ className = "", sizes, priority = false }: { className?: string; sizes: string; priority?: boolean }) {
  if (portrait) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={portrait.src} alt={portrait.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }
  if (siteMode() === "production") return null;
  return (
    <div className={`flex items-center justify-center border-2 border-dashed border-gold-line/70 bg-forest-800/40 p-8 text-center ${className}`}>
      <p className="max-w-[16rem] text-sm text-ivory/80">
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-gold-lite">Preview only</span>
        An approved portrait of Paul goes here. See research/visual-assets.md.
      </p>
    </div>
  );
}
