import Image from "next/image";
import { archive, caseStudies, chapters, projects, type Project } from "@/data/profile";
import { ChapterCard } from "./ChapterCard";
import { CtaBand } from "./CtaBand";
import { Pal } from "./Fx";

// Panel spans on the 6-column manga page grid (desktop).
const SPANS = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-4"];

const ASCII: Record<string, string> = {
  skotel: String.raw`$: s("bd*2 [~ bd] sd hh*4")
    .bank("RolandTR909")
    .lpf(sine.range(400, 2000))

+-- AAudio (C++) -----------------+
|     .:|:.      .:|:.      .:|:.  |
| ..:|||||||:..:|||||||:..:|||||||:|
+---------------------- > playing -+`,
  canvas: String.raw`+-----------+-----------+-----------+
|   \   /   |    -+-    |   .--.    |
|    \ /    |   --+--   |  (    )   |
|     X     |    /|\    |   '--'\   |
|    / \    |   / | \   |        \  |
+-----------+-----------+-----------+
  stroke 3/4 ok      ML Kit, on-device
  [ hint ]    [ check ]    [ next > ]`,
};

function Shot({ p, wide }: { p: Project; wide: boolean }) {
  if (p.image) {
    return (
      <div className={`shot ${p.image.dark ? "shot-dark" : ""} ${wide ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
        <Image
          src={p.image.src}
          alt={p.image.alt}
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover object-top"
        />
      </div>
    );
  }
  return (
    <div className={`shot tone-red flex items-center justify-center ${wide ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
      <pre aria-hidden className="relative z-10 border-[3px] border-ink bg-paper px-3 py-2 font-mono text-[10px] leading-[1.3] sm:text-[11px]">
        {ASCII[p.ascii ?? ""]}
      </pre>
    </div>
  );
}

export function Work() {
  const ch = chapters[2];
  return (
    <section id={ch.id} aria-labelledby={`${ch.id}-title`} className="relative py-8">
      <ChapterCard {...ch} seed={33} kicker="Client work first, then things I built on my own time." />
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        {/* client work: named companies are the strongest proof, so they lead */}
        <h3 className="mb-5 flex items-baseline gap-3 font-display text-3xl">
          Client work
          <span aria-hidden className="jp text-sm text-ink-3">仕事</span>
        </h3>
        <ul className="grid gap-6 lg:grid-cols-2">
          {caseStudies.map((c, i) => (
            <li key={c.client} data-reveal>
              <article className={`panel h-full p-6 sm:p-8 ${i === 0 ? "panel-ink" : ""}`}>
                <p className={`font-mono text-xs ${i === 0 ? "text-red-soft" : "text-red-ink"}`}>
                  {c.client}
                  {c.via ? ` · ${c.via}` : ""}
                </p>
                <h4 className="mt-1 font-display text-2xl leading-tight sm:text-3xl">{c.title}</h4>
                <p className={`mt-3 ${i === 0 ? "text-paper/85" : "text-ink-2"}`}>{c.text}</p>
                <ul className="mt-4 space-y-1.5 text-[0.95rem]">
                  {c.points.map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span aria-hidden className="text-red">▸</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 flex flex-wrap gap-1.5">
                  {c.stack.map((t) => (
                    <span key={t} className={`chip ${i === 0 ? "border-paper bg-ink text-paper" : ""}`}>
                      {t}
                    </span>
                  ))}
                </p>
              </article>
            </li>
          ))}
        </ul>

        <CtaBand line="Need something like this built?" note="Tell me what it has to handle and when it has to ship." />

        {/* own projects */}
        <h3 className="mb-10 mt-20 font-display text-3xl">Built on my own time</h3>
        <div className="relative">
          <Pal pal="bitbug" on="#work-grid" edge="box" />
        </div>
        <ul id="work-grid" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {projects.map((p, i) => {
            const wide = SPANS[i].includes("4");
            return (
              <li key={p.slug} data-reveal className={`${SPANS[i]} ${i < 2 ? "sm:col-span-2" : "sm:col-span-1"}`}>
                <article className="work-card panel flex h-full flex-col overflow-hidden">
                  <Shot p={p} wide={wide} />
                  <span aria-hidden className="sfx jp pointer-events-none absolute right-3 top-3 z-10 text-4xl -rotate-6">
                    {p.sfx}!
                  </span>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="flex flex-wrap items-center gap-2 font-mono text-xs text-red-ink">
                      {p.kind}
                      {p.status && <span className="border border-ink px-1.5 text-ink">{p.status}</span>}
                    </p>
                    <h4 className="mt-1 font-display text-2xl leading-tight sm:text-[1.7rem]">{p.title}</h4>
                    <p className="mt-2 text-ink-2">{p.pitch}</p>
                    <ul className="mt-3 space-y-1.5 text-[0.93rem] leading-snug">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex gap-2">
                          <span aria-hidden className="mt-[0.1em] text-red">▸</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 flex flex-wrap gap-1.5">
                      {p.stack.map((t) => (
                        <span key={t} className="chip">{t}</span>
                      ))}
                    </p>
                    <p className="mt-auto flex flex-wrap gap-4 pt-5 font-mono text-sm font-semibold">
                      {p.live && (
                        <a className="link-ink" href={p.live} target="_blank" rel="noopener">
                          Live demo ↗<span className="sr-only"> for {p.title}</span>
                        </a>
                      )}
                      {p.repo && (
                        <a className="link-ink" href={p.repo} target="_blank" rel="noopener">
                          Source ↗<span className="sr-only"> for {p.title}</span>
                        </a>
                      )}
                    </p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        {/* archive, folded: the curious can open it, everyone else keeps moving */}
        <details className="fold mt-16 border-[3px] border-ink bg-paper">
          <summary className="flex items-center justify-between gap-4 p-5 hover:bg-paper-2">
            <span className="font-display text-2xl">More from the archive</span>
            <span className="flex items-center gap-3 font-mono text-sm text-ink-2">
              {archive.length} repos
              <span aria-hidden className="fold-mark inline-block font-display text-2xl leading-none text-red">+</span>
            </span>
          </summary>
          <ul className="grid gap-[3px] border-t-[3px] border-ink bg-ink sm:grid-cols-2 lg:grid-cols-3">
            {archive.map((a) => (
              <li key={a.title} className="bg-paper">
                <a href={a.repo} target="_blank" rel="noopener" className="group block h-full p-5 hover:bg-paper-2">
                  <p className="flex items-baseline justify-between gap-3 font-bold group-hover:text-red">
                    {a.title} <span aria-hidden className="font-mono text-sm">↗</span>
                  </p>
                  <p className="mt-1 text-[0.93rem] text-ink-2">{a.text}</p>
                  <p className="mt-2 font-mono text-xs text-ink-3">{a.stack}</p>
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
