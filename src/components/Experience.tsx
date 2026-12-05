import Link from "next/link";
import { chapters, education, experience, skills } from "@/data/profile";
import { ChapterCard } from "./ChapterCard";

export function Experience() {
  const ch = chapters[3];
  return (
    <section id={ch.id} aria-labelledby={`${ch.id}-title`} className="relative py-8">
      <ChapterCard {...ch} seed={47} kicker="Nine years across fintech, insurance, logistics, telecoms, games and data platforms." />
      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <ol className="relative space-y-6 lg:col-span-8">
          <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-[3px] bg-ink" />
          {experience.map((j) => (
            <li key={j.company + j.period} data-reveal className="relative pl-9">
              <span aria-hidden className="absolute left-0 top-6 h-[17px] w-[17px] border-[3px] border-ink bg-red" />
              <article className="panel p-5 sm:p-6">
                <p className="font-mono text-xs text-ink-3">{j.period}</p>
                <h3 className="mt-0.5 text-xl font-extrabold leading-snug">
                  {j.role} <span className="text-red">@</span> {j.company}
                </h3>
                <p className="text-sm text-ink-3">{j.sector}</p>
                <ul className="mt-3 space-y-1.5 text-[0.95rem] leading-snug">
                  {j.points.slice(0, 2).map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span aria-hidden className="text-red">▸</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>

        <aside className="lg:col-span-4">
          <div className="space-y-6 lg:sticky lg:top-24">
            <div data-reveal className="panel p-5 sm:p-6">
              <h3 className="font-display text-xl">Toolbox</h3>
              <dl className="mt-3 space-y-3 text-[0.93rem]">
                {skills.map((s) => (
                  <div key={s.group}>
                    <dt className="font-mono text-xs font-bold text-red-ink">{s.group}</dt>
                    <dd className="leading-snug">{s.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div data-reveal className="panel panel-ink p-5 sm:p-6">
              <p className="font-mono text-xs text-red-soft">Hiring?</p>
              <p className="mt-1 font-display text-xl leading-snug">The full résumé, no animations.</p>
              <p className="mt-2 text-sm text-paper/80">
                {education.degree}, {education.school}. Open to remote roles and to relocation with sponsorship.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/resume" className="btn-ink">Read résumé</Link>
                <a href="/chandra-aji-anindra-cv.pdf" className="btn-ink btn-ghost" download>
                  PDF ↓
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
