// Static ASCII frame (the classic donut.c torus) for the hero when motion is off.
export function asciiDonut(w = 64, h = 26, A = 1.1, B = 0.6): string {
  const out = new Array(w * h).fill(" ");
  const z = new Array(w * h).fill(0);
  const chars = ".,-~:;=!*#$@";
  for (let j = 0; j < 6.28; j += 0.05) {
    for (let i = 0; i < 6.28; i += 0.015) {
      const c = Math.sin(i), d = Math.cos(j), e = Math.sin(A), f = Math.sin(j), g = Math.cos(A);
      const hh = d + 2;
      const D = 1 / (c * hh * e + f * g + 5);
      const l = Math.cos(i), m = Math.cos(B), n = Math.sin(B);
      const t = c * hh * g - f * e;
      const x = Math.floor(w / 2 + (w * 0.47) * D * (l * hh * m - t * n));
      const y = Math.floor(h / 2 + (h * 0.78) * D * (l * hh * n + t * m));
      const o = x + w * y;
      const N = Math.floor(8 * ((f * e - c * d * g) * m - c * d * e - f * g - l * d * n));
      if (y >= 0 && y < h && x >= 0 && x < w && D > z[o]) {
        z[o] = D;
        out[o] = chars[N > 0 ? Math.min(N, 11) : 0];
      }
    }
  }
  const rows: string[] = [];
  for (let y = 0; y < h; y++) rows.push(out.slice(y * w, y * w + w).join(""));
  return rows.join("\n");
}
