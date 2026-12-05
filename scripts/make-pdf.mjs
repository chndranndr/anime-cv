// Prints /resume from the production build to public/chandra-aji-anindra-cv.pdf.
// Usage: npm run build && node scripts/make-pdf.mjs   (needs Microsoft Edge or Chrome)
import { spawn, execFileSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const browsers = [
  process.env.BROWSER,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].filter(Boolean);
const browser = browsers.find((b) => existsSync(b));
if (!browser) throw new Error("No Edge/Chrome found; set BROWSER=/path/to/browser");

const port = 3123;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], { stdio: "ignore" });
const url = `http://localhost:${port}/resume`;
const out = resolve("public/chandra-aji-anindra-cv.pdf");

const before = existsSync(out) ? statSync(out).mtimeMs : 0;

try {
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(url)).ok) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  execFileSync(browser, [
    "--headless=new",
    // own profile, so a browser window the user already has open can't swallow the job
    `--user-data-dir=${join(tmpdir(), "anime-cv-pdf-profile")}`,
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--virtual-time-budget=8000",
    `--print-to-pdf=${out}`,
    url,
  ], { stdio: "ignore" });
  // the browser exits 0 even when it could not print, so check the file really changed
  if (!existsSync(out) || statSync(out).mtimeMs <= before) throw new Error(`browser did not write ${out}`);
  console.log("wrote", out);
} finally {
  server.kill();
}
