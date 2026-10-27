/** Typographic stand-in until an authorised portrait is supplied. */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`fade-in relative flex aspect-[4/5] items-end overflow-hidden bg-panel p-8 text-on-panel ${className}`}>
      <svg viewBox="0 0 200 140" className="absolute right-2 top-2 w-3/4 opacity-15" focusable="false">
        <text x="192" y="120" textAnchor="end" fill="currentColor" fontFamily="var(--font-serif)" fontSize="150" letterSpacing="-6">
          PT
        </text>
      </svg>
      <div className="relative">
        <div className="mb-4 h-px w-12 bg-gold-line" />
        <p className="font-serif text-2xl italic leading-snug">Finance, systems and institutions.</p>
        <p className="mt-3 text-xs uppercase tracking-[0.18em] opacity-80">Nigeria</p>
      </div>
    </div>
  );
}
