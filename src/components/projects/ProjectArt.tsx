import type { Motif } from "@/data/projects";

const range = (count: number) => Array.from({ length: count }, (_, i) => i);

/** Abstract artwork, one idea per project. Deliberately not shaped like an interface. */
const motifs: Record<Motif, React.ReactNode> = {
  // Journeys: contour paths with two waypoints.
  route: (
    <>
      {range(9).map((i) => (
        <path key={i} d={`M-20 ${300 + i * 30}C180 ${170 + i * 24} 300 ${500 - i * 12} 460 ${280 + i * 10}S690 ${40 + i * 26} 840 ${70 + i * 28}`} opacity={0.14 + i * 0.05} />
      ))}
      <path d="M150 372C250 250 330 420 450 300S590 170 650 150" strokeWidth="5" strokeDasharray="2 16" strokeLinecap="round" />
      <circle cx="150" cy="372" r="13" fill="currentColor" stroke="none" />
      <circle cx="650" cy="150" r="13" fill="currentColor" stroke="none" />
      <circle cx="650" cy="150" r="32" strokeWidth="3" />
    </>
  ),
  // Rotating shifts: a dial of segments.
  grid: (
    <g transform="translate(400 250)">
      {range(48).map((i) => (
        <rect key={i} x="-7" y="-215" width="14" height={i % 16 < 6 ? 92 : 44} rx="7" transform={`rotate(${i * 7.5})`} fill="currentColor" stroke="none" opacity={i % 16 < 6 ? 0.9 : 0.22} />
      ))}
    </g>
  ),
  // Many destinations converging on one point.
  hub: (
    <>
      {range(11).map((i) => (
        <g key={i}>
          <path d={`M170 ${50 + i * 40}C360 ${50 + i * 40} 380 250 540 250`} strokeWidth="3" opacity={0.25 + (i % 3) * 0.25} />
          <rect x="148" y={39 + i * 40} width="22" height="22" rx="6" fill="currentColor" stroke="none" />
        </g>
      ))}
      <rect x="540" y="190" width="120" height="120" rx="32" fill="currentColor" stroke="none" />
    </>
  ),
  // Layers added on an existing base.
  layers: (
    <>
      {range(4).map((i) => (
        <path key={i} d={`M400 ${250 - i * 66}l250 96-250 96-250-96z`} fill="currentColor" fillOpacity={0.1 + i * 0.1} strokeWidth="2.5" />
      ))}
    </>
  ),
  // Standards mapped against each other.
  matrix: (
    <g transform="translate(400 250) rotate(45)">
      {range(7).map((row) =>
        range(7).map((col) => {
          const linked = row === col || (row + col * 3) % 11 === 0;
          return <rect key={`${row}-${col}`} x={-189 + col * 56} y={-189 + row * 56} width="42" height="42" rx="9" fill={linked ? "currentColor" : "none"} opacity={linked ? 0.95 : 0.35} strokeWidth="2" />;
        }),
      )}
    </g>
  ),
};

export function ProjectArt({ motif }: { motif: Motif }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="1.5">
      {motifs[motif]}
    </svg>
  );
}
