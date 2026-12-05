// A mid-page nudge toward Contact, drawn as a narrator's caption box beside the button,
// so a reader who is convinced halfway down never has to hunt for the way to reach out.
export function CtaBand({ line, note }: { line: string; note: string }) {
  return (
    <aside
      aria-label="Get in touch"
      data-reveal
      className="mt-14 flex flex-col gap-4 border-y-[3px] border-ink py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
    >
      <p className="max-w-2xl">
        <span className="block font-display text-2xl leading-tight sm:text-3xl">{line}</span>
        <span className="mt-1 block text-ink-2">{note}</span>
      </p>
      <a href="#contact" className="btn-ink shrink-0 self-start sm:self-auto">
        Let&apos;s talk <span aria-hidden>→</span>
      </a>
    </aside>
  );
}
