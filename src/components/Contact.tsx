import { chapters, person } from "@/data/profile";
import { ChapterCard } from "./ChapterCard";
import { CopyEmail, DitherBg, ImpactLink } from "./Fx";

export function Contact() {
  const ch = chapters[4];
  return (
    <section id={ch.id} aria-labelledby={`${ch.id}-title`} className="relative pb-10 pt-8">
      <ChapterCard {...ch} seed={59} />
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="panel relative overflow-hidden bg-ink p-3 sm:p-10 lg:p-16">
          <DitherBg />
          <div data-reveal className="panel relative mx-auto max-w-3xl p-5 sm:p-10">
            <p className="font-mono text-sm text-red-ink">&gt; new_project --budget=&quot;let&apos;s talk&quot;</p>
            <p data-big-line className="mt-3 font-display text-[clamp(1.9rem,7vw,4.8rem)] leading-[0.95]">
              Got something to build?
            </p>
            <p className="mt-5 max-w-xl text-lg text-ink-2">
              Tell me what you&apos;re making, who it&apos;s for and when you need it. A few lines is enough to start.
            </p>
            <p className="mt-3 max-w-xl text-ink-2">
              <strong className="font-bold text-ink">What happens next:</strong> a short call, then a written plan with
              milestones and a fixed first deliverable.
            </p>
            <p className="mt-7">
              <a href={`mailto:${person.email}`} className="break-all font-display text-[clamp(1.05rem,3.6vw,2.2rem)] underline decoration-red decoration-[4px] underline-offset-[6px] hover:text-red">
                {person.email}
              </a>
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <ImpactLink href={`mailto:${person.email}?subject=Project%20enquiry`}>Email me</ImpactLink>
              <CopyEmail email={person.email} />
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t-[3px] border-ink pt-5 font-mono text-sm font-semibold">
              <li>
                <a className="link-ink" href={person.github} target="_blank" rel="me noopener">GitHub ↗</a>
              </li>
              <li>
                <a className="link-ink" href={person.linkedin} target="_blank" rel="me noopener">LinkedIn ↗</a>
              </li>
              <li>
                <a className="link-ink" href="/resume">Hiring? Résumé →</a>
              </li>
              <li className="text-ink-3">{person.location}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
