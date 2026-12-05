"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { chapters } from "@/data/profile";
import { setMotion, useMotion } from "@/lib/motion";

const links = chapters.slice(1);

/** Which chapter the reader is in: the last section whose top has passed the upper third. */
function useCurrentChapter() {
  const [current, setCurrent] = useState<string | null>(null);
  useEffect(() => {
    const sections = links.map((c) => document.getElementById(c.id)).filter((s): s is HTMLElement => !!s);
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.33;
      let id: string | null = null;
      for (const s of sections) if (s.getBoundingClientRect().top <= line) id = s.id;
      setCurrent(id);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return current;
}

export function Nav() {
  const motion = useMotion();
  const current = useCurrentChapter();
  return (
    <header className="no-print sticky top-0 z-40 border-b-[3px] border-ink bg-paper/95 backdrop-blur-sm">
      <nav aria-label="Chapters" className="mx-auto flex max-w-[1240px] items-center gap-2 px-4 py-2.5 sm:gap-3 sm:px-6">
        <Link href="/" className="mr-auto flex items-baseline gap-2 whitespace-nowrap font-display text-lg leading-none">
          CHANDRA<span className="text-red">.</span>
          <span aria-hidden className="jp hidden text-xs text-ink-3 sm:inline">チャンドラ</span>
        </Link>
        <ol className="hidden items-center gap-1 lg:flex">
          {links.map((c) => {
            const here = current === c.id;
            return (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  aria-current={here ? "location" : undefined}
                  className={`group flex items-baseline gap-1.5 border-b-[3px] px-2 py-1 text-sm font-semibold hover:text-red ${here ? "border-red" : "border-transparent"}`}
                >
                  <span className={`font-mono text-[0.7rem] group-hover:text-red ${here ? "text-red-ink" : "text-ink-3"}`}>{c.no}</span>
                  {c.title}
                </a>
              </li>
            );
          })}
        </ol>
        <button
          type="button"
          onClick={() => setMotion(!motion)}
          aria-pressed={!motion}
          title={motion ? "Turn animations off" : "Turn animations on"}
          className="min-h-9 whitespace-nowrap border-2 border-ink px-2 py-1 font-mono text-xs hover:bg-ink hover:text-paper aria-pressed:bg-ink aria-pressed:text-paper"
        >
          <span className="text-red">&gt;</span> --no-anime
        </button>
        {/* phones and tablets have no chapter list, so the one action that matters stays in reach */}
        <a
          href="#contact"
          className="flex min-h-9 items-center whitespace-nowrap border-2 border-ink bg-red px-2.5 py-1 text-xs font-bold text-white hover:bg-ink lg:hidden"
        >
          Let&apos;s talk
        </a>
        <Link
          href="/resume"
          className="hidden min-h-9 items-center whitespace-nowrap border-2 border-ink bg-ink px-2.5 py-1 text-xs font-bold text-paper hover:bg-red sm:flex"
        >
          Recruiter? Résumé →
        </Link>
      </nav>
    </header>
  );
}
