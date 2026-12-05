import { person, stats, marquee } from "@/data/profile";
import { Annotate } from "./Annotate";
import Marquee from "./animata/marquee";
import { HeroArt, ImpactLink, SpeedField } from "./Fx";
import { PixelAvatar } from "./PixelAvatar";
import { SpeedLines } from "./SpeedLines";
import { StatusBadge } from "./StatusBadge";
import { asciiDonut } from "./donut";
import { existsSync } from "node:fs";
import { join } from "node:path";

export function Hero() {
  const donut = asciiDonut();
  return (
    <section id="intro" aria-labelledby="hero-title" data-hero className="relative overflow-hidden bg-paper">
      <SpeedLines seed={11} count={140} inner={18} cx={74} cy={42} className="static-only absolute inset-0 h-full w-full text-ink/[0.07]" />
      <div aria-hidden className="hero-lines fx-only absolute inset-0">
        <SpeedField focus={[0.74, 0.36]} density={140} inner={0.14} colorFront="rgba(20,20,20,0.3)" boil={3} className="h-full w-full" />
      </div>

      <div className="relative mx-auto grid max-w-[1240px] gap-10 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-16">
        <div className="lg:col-span-7">
          <div data-hero-pop className="mb-6 flex flex-wrap items-center gap-3">
            <StatusBadge text={person.availability} detail={person.availabilityDetail} />
          </div>
          <p data-hero-pop className="mb-4 flex items-center gap-3 font-mono text-sm text-ink-2">
            <span className="bg-ink px-2 py-0.5 font-bold text-paper">VOL.01</span>
            {person.name} · {person.location}
          </p>
          <h1 id="hero-title" data-hero-title className="font-display text-[clamp(2.4rem,5.6vw,4.7rem)] leading-[0.98]">
            {person.headline.lead} <span className="text-red">{person.headline.tail}</span>
          </h1>
          <p data-hero-pop className="mt-7 max-w-[38rem] text-lg leading-relaxed text-ink-2 sm:text-xl">
            {person.intro}
          </p>
          <div data-hero-pop className="mt-8 flex flex-wrap items-center gap-4">
            <ImpactLink href="#contact">Let&apos;s talk</ImpactLink>
            <a href="#work" className="btn-ink btn-ghost">
              See the work <span aria-hidden>↓</span>
            </a>
          </div>
          <p data-hero-pop className="mt-6 flex flex-wrap gap-x-5 gap-y-1 font-mono text-sm">
            <a className="link-ink" href={person.github} rel="me noopener" target="_blank">
              github/{person.githubHandle}
            </a>
            <a className="link-ink" href={person.linkedin} rel="me noopener" target="_blank">
              linkedin/{person.linkedinHandle}
            </a>
            <a className="link-ink" href="/resume">
              résumé (recruiters)
            </a>
          </p>
        </div>

        {/* cover art: an ASCII panel and a pixel self-portrait */}
        <div className="relative min-h-[420px] lg:col-span-5">
          <figure className="panel absolute inset-x-0 top-0 h-[360px] rotate-[1.2deg] overflow-hidden sm:h-[400px]">
            <div className="tone tone-fade absolute inset-0 opacity-20" aria-hidden />
            <HeroArt
              fallback={
                <pre
                  aria-hidden
                  className="absolute inset-0 flex items-center justify-center font-mono text-[9px] leading-[9px] text-ink sm:text-[10px] sm:leading-[10px]"
                >
                  {donut}
                </pre>
              }
            />
            <figcaption className="absolute left-0 top-0 max-w-[11rem] border-b-[3px] border-r-[3px] border-ink bg-paper px-2 py-1 font-mono text-[0.7rem] leading-snug sm:max-w-none">
              fig.01 production core, rendered in ASCII
            </figcaption>
          </figure>

          <div data-hero-pop className="absolute -bottom-2 left-2 z-10 flex items-end gap-3 sm:left-[-1.5rem]">
            <div className="panel -rotate-2 bg-paper p-2">
              <PixelAvatar size={120} custom={existsSync(join(process.cwd(), "public", "avatar.png"))} />
            </div>
            <p className="bubble mb-24 max-w-[15rem] text-sm font-semibold leading-snug">
              Yo! I&apos;m {person.shortName}. Tell me what you want built.
            </p>
          </div>

          <span
            aria-hidden
            data-hero-sfx
            className="sfx sfx-red jp absolute -right-2 -top-6 z-10 text-[clamp(4rem,9vw,7.5rem)] -rotate-12"
          >
            ドン!
          </span>
        </div>
      </div>

      {/* numbers recruiters and clients both scan for */}
      <div className="relative mx-auto max-w-[1240px] px-4 pb-14 sm:px-6">
        <dl className="panel grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col p-5 sm:p-6 ${i % 2 === 1 ? "border-l-[3px] border-ink" : ""} ${i >= 2 ? "border-t-[3px] border-ink lg:border-t-0" : ""} ${i === 2 ? "lg:border-l-[3px]" : ""}`}
            >
              <dt className="order-2 mt-4 text-sm leading-snug text-ink-2">{s.label}</dt>
              <dd className="font-display text-[2rem] leading-none sm:text-[2.6rem] xl:text-5xl">
                <Annotate type={s.mark} delay={250 + i * 220}>
                  {s.value}
                </Annotate>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div aria-hidden className="relative -mx-4 mb-4 -rotate-[1.4deg] border-y-[3px] border-ink bg-red py-3 text-paper">
        <Marquee repeat={3} pauseOnHover applyMask={false} className="p-0 [--duration:36s] [--gap:2rem]">
          {marquee.map((m) => (
            <span key={m} className="flex items-center gap-8 whitespace-nowrap font-display text-2xl">
              {m}
              <span className="text-ink">✦</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
