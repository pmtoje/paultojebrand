import Image from "next/image";
import type { ProjectImage } from "@/lib/types";

/** A minimal browser window around a genuine product screenshot. */
export function BrowserFrame({ image, priority = false, sizes, className = "", label = "gosa · demo" }: { image: ProjectImage; priority?: boolean; sizes: string; className?: string; label?: string }) {
  return (
    <div className={`overflow-hidden rounded-[10px] bg-[#e9e3d6] ring-1 ring-black/10 ${className}`}>
      <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-black/10 px-3 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#d06a4f]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#d9b25b]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#6aa27f]" />
        <span className="ml-3 truncate rounded bg-white/70 px-3 py-0.5 text-[0.65rem] text-ink-soft">{label}</span>
      </div>
      <Image src={image.src} width={image.width} height={image.height} alt={image.alt} sizes={sizes} priority={priority} className="block h-auto w-full" />
    </div>
  );
}

/** A phone bezel around a genuine mobile screenshot. */
export function PhoneFrame({ image, priority = false, sizes, className = "" }: { image: ProjectImage; priority?: boolean; sizes: string; className?: string }) {
  return (
    <div className={`rounded-[2.2rem] bg-[#0d0f10] p-[0.55rem] ring-1 ring-white/10 ${className}`}>
      <div className="overflow-hidden rounded-[1.75rem]">
        <Image src={image.src} width={image.width} height={image.height} alt={image.alt} sizes={sizes} priority={priority} className="block h-auto w-full" />
      </div>
    </div>
  );
}

export function DeviceFigure({ image, sizes, className = "" }: { image: ProjectImage; sizes: string; className?: string }) {
  return (
    <figure className={className}>
      {image.device === "desktop" ? (
        <BrowserFrame image={image} sizes={sizes} className="frame-shadow" />
      ) : (
        <PhoneFrame image={image} sizes={sizes} className="frame-shadow mx-auto max-w-[17rem]" />
      )}
      <figcaption className="mt-4 text-sm leading-relaxed text-ink-soft">{image.caption}</figcaption>
    </figure>
  );
}
