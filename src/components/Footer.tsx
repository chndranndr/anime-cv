import { person } from "@/data/profile";

export function Footer() {
  return (
    <footer className="no-print border-t-[3px] border-ink">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-4 py-8 text-sm sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div>
          <p className="font-display text-lg">
            CHANDRA<span className="text-red">.</span> <span aria-hidden className="jp text-sm text-ink-3">おわり</span>
          </p>
          <p className="text-ink-3">© 2026 {person.name}. Built with Next.js, GSAP and three.js.</p>
        </div>
        <p className="max-w-md font-mono text-xs text-ink-3 sm:text-right">
          Effects by{" "}
          <a className="link-ink" href="https://github.com/finktheartist/sakuga-vfx" target="_blank" rel="noopener">sakuga-vfx</a>,{" "}
          <a className="link-ink" href="https://github.com/diiviikk5/Piixpal" target="_blank" rel="noopener">piixpal</a>,{" "}
          <a className="link-ink" href="https://shaders.paper.design" target="_blank" rel="noopener">Paper Shaders</a>,{" "}
          <a className="link-ink" href="https://roughnotation.com" target="_blank" rel="noopener">rough-notation</a> and{" "}
          <a className="link-ink" href="https://github.com/sindresorhus/cli-spinners" target="_blank" rel="noopener">cli-spinners</a>.
        </p>
      </div>
    </footer>
  );
}
