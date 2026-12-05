// Radial manga speed lines, drawn as thin wedges converging on a focal point.
// Deterministic (seeded) so server and client markup match.

function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function SpeedLines({
  count = 90,
  seed = 7,
  inner = 28,
  className = "",
  cx = 50,
  cy = 50,
}: {
  count?: number;
  seed?: number;
  inner?: number;
  className?: string;
  cx?: number;
  cy?: number;
}) {
  const r = rand(seed);
  const wedges: string[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + r() * 0.05;
    const w = 0.004 + r() * 0.014;
    const start = inner + r() * 18;
    const end = 160;
    const p = (ang: number, d: number) => `${(cx + Math.cos(ang) * d).toFixed(2)},${(cy + Math.sin(ang) * d).toFixed(2)}`;
    wedges.push(`M${p(a, start)}L${p(a - w, end)}L${p(a + w, end)}Z`);
  }
  return (
    <svg
      aria-hidden
      className={`speedlines pointer-events-none ${className}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
    >
      <path d={wedges.join("")} fill="currentColor" />
    </svg>
  );
}
