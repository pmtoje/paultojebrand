import { areasOfWork } from "@/content/site";

/** Four overlapping fields with Paul's work at the intersection. Decorative labels are repeated in text nearby. */
export function IntersectionDiagram({ className = "" }: { className?: string }) {
  const r = 150;
  const c = [
    { x: 200, y: 200 },
    { x: 400, y: 200 },
    { x: 200, y: 400 },
    { x: 400, y: 400 },
  ];
  const labels = [
    { x: 150, y: 160 },
    { x: 450, y: 160 },
    { x: 150, y: 455 },
    { x: 450, y: 455 },
  ];
  return (
    <svg viewBox="0 0 600 600" className={className} role="img" aria-label="Diagram: financial services, technology, institutions and community overlap, with Paul's work at the centre.">
      {c.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={r} fill={i % 3 === 0 ? "rgba(31,68,51,0.10)" : "rgba(180,140,68,0.10)"} stroke="#1f4433" strokeOpacity={0.45} strokeWidth={1.4} />
      ))}
      {areasOfWork.map((a, i) => (
        <text key={a.key} x={labels[i]!.x} y={labels[i]!.y} textAnchor="middle" fontFamily="var(--font-display)" fontSize={30} fill="#17191c">
          {a.title}
        </text>
      ))}
      <circle cx={300} cy={300} r={46} fill="#10291f" />
      <circle cx={300} cy={300} r={58} fill="none" stroke="#c0603b" strokeWidth={1.5} />
      <text x={300} y={296} textAnchor="middle" fontFamily="var(--font-sans)" fontSize={15} fontWeight={600} letterSpacing="0.12em" fill="#dcc08a">
        THE
      </text>
      <text x={300} y={316} textAnchor="middle" fontFamily="var(--font-sans)" fontSize={15} fontWeight={600} letterSpacing="0.12em" fill="#dcc08a">
        WORK
      </text>
    </svg>
  );
}
