import { chapters, process, services } from "@/data/profile";
import { ChapterCard } from "./ChapterCard";
import { CtaBand } from "./CtaBand";

export function Services() {
  const ch = chapters[1];
  return (
    <section id={ch.id} aria-labelledby={`${ch.id}-title`} className="relative py-8">
      <ChapterCard {...ch} seed={21} kicker="Four things I can take off your plate. Most projects mix two or three of them." />

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <ul className="grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <li key={s.id} data-reveal className={`panel overflow-hidden p-6 sm:p-8 ${i % 3 === 0 ? "md:-rotate-[0.4deg]" : "md:rotate-[0.4deg]"}`}>
              <div aria-hidden className="tone tone-fade absolute -right-6 -top-6 h-40 w-40 opacity-25" />
              <span aria-hidden className="jp absolute right-5 top-3 text-6xl text-ink/10">{s.kanji}</span>
              <p className="mb-2 font-mono text-xs text-red-ink">0{i + 1} / service</p>
              <h3 className="font-display text-3xl leading-tight">{s.title}</h3>
              <p className="mt-3 text-ink-2">{s.pitch}</p>
              <ul className="mt-4 space-y-1 text-[0.95rem]">
                {s.examples.map((e) => (
                  <li key={e} className="flex gap-2">
                    <span aria-hidden className="text-red">▸</span>
                    {e}
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex flex-wrap gap-1.5">
                {s.stack.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </p>
            </li>
          ))}
        </ul>

        {/* 4-koma: four panels, top to bottom on phones, left to right on desktop */}
        <div className="mt-16">
          <h3 className="mb-5 flex items-baseline gap-3 font-display text-2xl">
            How a project goes
            <span aria-hidden className="jp text-sm text-ink-3">四コマ</span>
          </h3>
          <ol data-koma-strip className="grid border-[3px] border-ink bg-ink gap-[3px] sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <li key={p.step} data-koma className="relative bg-paper p-5">
                <span className="font-mono text-xs text-ink-3">{p.step}</span>
                <p className="font-display text-2xl">{p.title}</p>
                <p className="mt-2 text-[0.95rem] text-ink-2">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <CtaBand line="Sound like your project?" note="Step 01 is a short call about the problem, the users and the deadline." />
      </div>
    </section>
  );
}
