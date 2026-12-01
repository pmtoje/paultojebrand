import { nigeriaMap } from "@/lib/geo/nigeria";

type Place = keyof typeof nigeriaMap.places;

/**
 * Nigeria from Natural Earth data, with a halftone texture (decorative, not
 * data) and optional place markers. Pass `label` to expose it as an image.
 */
export function NigeriaMap({
  tone = "dark",
  highlight = [],
  label,
  className = "",
  showNeighbours = true,
}: {
  tone?: "dark" | "light";
  highlight?: Place[];
  label?: string;
  className?: string;
  showNeighbours?: boolean;
}) {
  const { width, height, outline, neighbours, dots, places } = nigeriaMap;
  // Colours follow `currentColor` and the theme tokens, so the map works on any surface.
  void tone;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {showNeighbours && neighbours.map((n) => <path key={n.name} d={n.d} fill="none" stroke="currentColor" strokeOpacity={0.14} strokeWidth={1.2} />)}
      <path d={outline} fill="currentColor" fillOpacity={0.03} stroke="currentColor" strokeOpacity={0.6} strokeWidth={1.6} strokeLinejoin="round" />
      <g fill="currentColor" fillOpacity={0.3}>
        {dots.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={2.6} />
        ))}
      </g>
      {highlight.map((key) => {
        const p = places[key];
        const anchorEnd = p.x > width * 0.6;
        return (
          <g key={key}>
            <circle cx={p.x} cy={p.y} r={22} fill="none" style={{ stroke: "var(--bronze)" }} strokeWidth={1.5} opacity={0.6} />
            <circle cx={p.x} cy={p.y} r={9} style={{ fill: "var(--bronze)" }} />
            <text
              x={anchorEnd ? p.x - 34 : p.x + 34}
              y={p.y + 9}
              textAnchor={anchorEnd ? "end" : "start"}
              fill="currentColor"
              fontFamily="var(--font-sans)"
              fontSize={30}
              fontWeight={600}
              letterSpacing="0.02em"
            >
              {p.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
