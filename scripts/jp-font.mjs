// Rebuilds public/fonts/dela-jp-subset.woff2 with exactly the Japanese glyphs used in src/.
// Run after adding Japanese text: node scripts/jp-font.mjs
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const chars = new Set("！");
for (const f of walk("src")) {
  for (const ch of readFileSync(f, "utf8")) if (/[　-ヿ一-鿿＀-￯]/.test(ch)) chars.add(ch);
}
const text = [...chars].sort().join("");
const ua = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36";
const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Dela+Gothic+One&text=${encodeURIComponent(text)}`, { headers: { "user-agent": ua } })).text();
const url = css.match(/url\((https:[^)]+)\)/)?.[1];
if (!url) throw new Error("no font url in:\n" + css);
const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
writeFileSync("public/fonts/dela-jp-subset.woff2", buf);
console.log(`${chars.size} glyphs: ${text}\n${buf.length} bytes`);
