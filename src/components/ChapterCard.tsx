import { SpeedField } from "./Fx";
import { SpeedLines } from "./SpeedLines";

// Chapter title card, like a manga chapter opener: number, title, speed lines and a big SFX.
export function ChapterCard({
  id,
  no,
  jp,
  title,
  sfx,
  kicker,
  seed = 3,
}: {
  id: string;
  no: string;
  jp: string;
  title: string;
  sfx: string;
  kicker?: string;
  seed?: number;
}) {
  return (
    <div data-chapter className="chapter-card relative mb-10 overflow-hidden border-y-[3px] border-ink bg-paper py-10 sm:py-14">
      <SpeedLines seed={seed} count={110} inner={30} cx={78} className="speed-fx static-only absolute inset-0 h-full w-full text-ink/[0.13]" />
      <SpeedField lazy focus={[0.8, 0.5]} density={110} inner={0.1} colorFront="rgba(20,20,20,0.55)" className="speed-fx fx-only absolute inset-0 h-full w-full" />
      <div className="relative mx-auto flex max-w-[1240px] items-end justify-between gap-6 px-4 sm:px-6">
        <div>
          <p className="mb-2 flex items-center gap-3 font-mono text-sm">
            <span className="bg-red px-2 py-0.5 font-bold text-white">CH.{no}</span>
            <span aria-hidden className="jp text-base">{jp}</span>
          </p>
          <h2 id={`${id}-title`} data-chapter-title className="font-display text-[clamp(2.6rem,8vw,6.5rem)] leading-[0.92]">
            {title}
          </h2>
          {kicker && <p className="narration mt-5 max-w-xl text-lg leading-snug text-ink-2">{kicker}</p>}
        </div>
        <span
          aria-hidden
          data-chapter-sfx
          className="sfx sfx-solid jp hidden shrink-0 text-[clamp(3.5rem,min(11vw,9.5vh),9rem)] [writing-mode:vertical-rl] sm:block"
        >
          {sfx}!
        </span>
      </div>
    </div>
  );
}
