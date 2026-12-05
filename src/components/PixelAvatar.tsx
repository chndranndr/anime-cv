// Pixel-art avatar. Shows /avatar.png when present (any square pixel-art PNG),
// otherwise the hand-placed 16×16 portrait below.
export function PixelAvatar({ size = 168, custom }: { size?: number; custom: boolean }) {
  if (custom) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src="/avatar.png" alt="Pixel-art portrait of Chandra" width={size} height={size} style={{ imageRendering: "pixelated" }} />;
  }
  return <StaticPixel size={size} />;
}

// 16×16 hand-placed fallback: dark hair, glasses, red scarf. Swapped out when /avatar.png exists.
const ROWS = [
  "................",
  ".....######.....",
  "...##########...",
  "..############..",
  "..###ssssss###..",
  "..##ssssssss##..",
  "..#ggggssgggg#..",
  "..#gwwgssgwwg#..",
  "...sggg..gggs...",
  "...ssssssssss...",
  "....ss.mm.ss....",
  ".....ssssss.....",
  "...rrrrrrrrrr...",
  "..rrrrrrrrrrrr..",
  ".kkkkkkrrkkkkkk.",
  ".kkkkkkkkkkkkkk.",
];
const COLORS: Record<string, string> = {
  "#": "#141414",
  s: "#e7b48c",
  g: "#141414",
  w: "#f3eee3",
  m: "#a71c14",
  r: "#d2281e",
  k: "#2b2a28",
};

function StaticPixel({ size }: { size: number }) {
  return (
    <svg role="img" aria-label="Pixel-art avatar" width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges">
      {ROWS.flatMap((row, y) =>
        row.split("").map((c, x) => (c === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={COLORS[c]} />)),
      )}
    </svg>
  );
}
