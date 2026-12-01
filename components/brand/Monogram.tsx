/**
 * PT monogram: the T's stem doubles as the P's stem, a single shared upright
 * for two letters, finished with a bracketed foot. Drawn, not set from a font.
 */
export function Monogram({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square">
        <path d="M7 7.5H27" />
        <path d="M7 7.5V10.5M27 7.5V10.5" />
        <path d="M17 7.5V33" />
        <path d="M17 14.5H25.5a6.75 6.75 0 0 1 0 13.5H17" />
        <path d="M12.5 33H21.5" />
      </g>
      <circle cx="33" cy="33" r="1.6" fill="var(--bronze)" />
    </svg>
  );
}
