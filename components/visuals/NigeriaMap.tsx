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
  const dark = tone === "dark";
  const dot = dark ? "rgba(220,192,138,0.55)" : "rgba(31,68,51,0.35)";
  const stroke = dark ? "rgba(220,192,138,0.7)" : "rgba(31,68,51,0.55)";
  const neighbourStroke = dark ? "rgba(244,239,228,0.12)" : "rgba(23,25,28,0.12)";
  const text = dark ? "#f4efe4" : "#17191c";

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {showNeighbours && neighbours.map((n) => <path key={n.name} d={n.d} fill="none" stroke={neighbourStroke} strokeWidth={1.2} />)}
      <path d={outline} fill={dark ? "rgba(244,239,228,0.03)" : "rgba(31,68,51,0.04)"} stroke={stroke} strokeWidth={1.6} strokeLinejoin="round" />
      <g fill={dot}>
        {dots.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={2.6} />
        ))}
      </g>
      {highlight.map((key) => {
        const p = places[key];
        const anchorEnd = p.x > width * 0.6;
        return (
          <g key={key}>
            <circle cx={p.x} cy={p.y} r={22} fill="none" stroke="#c0603b" strokeWidth={1.5} opacity={0.6} />
            <circle cx={p.x} cy={p.y} r={9} fill="#c0603b" />
            <text
              x={anchorEnd ? p.x - 34 : p.x + 34}
              y={p.y + 9}
              textAnchor={anchorEnd ? "end" : "start"}
              fill={text}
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
