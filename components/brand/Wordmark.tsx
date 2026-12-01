import { Monogram } from "./Monogram";

/** Monogram, hairline divider, and the name set in Newsreader small caps spacing. */
export function Wordmark({ className = "", size = "md" }: { className?: string; size?: "md" | "lg" }) {
  const big = size === "lg";
  return (
    <span className={`inline-flex items-center ${big ? "gap-5" : "gap-3"} ${className}`}>
      <Monogram className={big ? "h-14 w-14" : "h-9 w-9"} />
      <span aria-hidden="true" className={`w-px self-stretch bg-current opacity-25 ${big ? "my-1" : "my-1.5"}`} />
      <span className={`font-serif font-[420] uppercase leading-none ${big ? "text-[1.6rem] tracking-[0.2em]" : "text-[0.98rem] tracking-[0.22em]"}`}>Paul Toje</span>
    </span>
  );
}
