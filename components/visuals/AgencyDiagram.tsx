/**
 * How agency banking works, in general terms (CBN agent banking model).
 * Explanatory only: it carries no data from Sterling or the project.
 */
function Node({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="relative z-10 flex flex-col items-center text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-gold-line bg-forest-900 text-gold-lite sm:h-24 sm:w-24">{icon}</div>
      <p className="headline mt-5 text-2xl">{title}</p>
      <p className="mt-2 max-w-[15rem] text-sm leading-relaxed opacity-80">{body}</p>
    </div>
  );
}

const svg = { width: 40, height: 40, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export function AgencyDiagram({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <div className="relative grid gap-12 md:grid-cols-3 md:gap-6">
        <div aria-hidden="true" className="absolute left-1/2 top-10 hidden h-px w-2/3 -translate-x-1/2 border-t border-dashed border-gold-line md:block" />
        <div aria-hidden="true" className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 border-l border-dashed border-gold-line md:hidden" />
        <Node
          title="Licensed bank"
          body="Holds the licence, the accounts and the risk. Sets the rules every agent follows."
          icon={<svg {...svg}><path d="M3 10 12 4l9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" /></svg>}
        />
        <Node
          title="Agent network"
          body="Local shops and businesses, recruited, trained and monitored to act on the bank's behalf."
          icon={<svg {...svg}><path d="M4 9h16l-1.5-4h-13zM5 9v10h14V9M9 19v-5h6v5" /></svg>}
        />
        <Node
          title="Communities"
          body="Customers deposit, withdraw, pay and open accounts close to home."
          icon={<svg {...svg}><circle cx="8" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M3 20c0-3 2.5-5 5-5s5 2 5 5M14 20c0-2.4 1.4-4 3-4s3 1.6 3 4" /></svg>}
        />
      </div>
      <figcaption className="mt-12 text-center text-sm opacity-75">
        How agency banking works: an explanatory diagram of the Central Bank of Nigeria&apos;s agent banking model. It contains no data from the project.
      </figcaption>
    </figure>
  );
}
