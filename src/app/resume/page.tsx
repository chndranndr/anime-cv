import type { Metadata } from "next";
import Link from "next/link";
import { education, experience, extras, person, projects, skills } from "@/data/profile";
import { PrintButton } from "./PrintButton";

export const metadata: Metadata = {
  title: "Résumé",
  description: `${person.name}: ${person.role}. Résumé.`,
};

// Plain, scannable résumé. Also the source of the public PDF (printed by scripts/make-pdf.mjs).
export default function Resume() {
  const featured = projects.filter((p) => ["job-sequencer", "logistics", "fire-tracker", "forge-world"].includes(p.slug));
  return (
    <main className="relative z-[1] mx-auto max-w-[860px] px-5 py-10 text-[15px] leading-relaxed print:max-w-none print:px-0 print:py-0 print:text-[9.5pt] print:leading-[1.34]">
      <nav className="no-print mb-8 flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-ink pb-4">
        <Link href="/" className="font-mono text-sm link-ink">← Back to the portfolio</Link>
        <div className="flex gap-3">
          <PrintButton />
          <a href="/chandra-aji-anindra-cv.pdf" download className="btn-ink py-1.5 text-sm">Download PDF</a>
        </div>
      </nav>

      <header>
        <h1 className="text-3xl font-extrabold tracking-tight print:text-[20pt]">{person.name}</h1>
        <p className="mt-0.5 text-lg font-semibold text-red print:text-[12pt]">{person.role}</p>
        <p className="mt-2 text-ink-2">
          {person.location} ·{" "}
          <a className="link-ink" href={`mailto:${person.email}`}>{person.email}</a> ·{" "}
          <a className="link-ink" href={person.linkedin}>linkedin.com/in/{person.linkedinHandle}</a> ·{" "}
          <a className="link-ink" href={person.github}>github.com/{person.githubHandle}</a>
        </p>
      </header>

      <Section title="Summary">
        <p>{person.summary}</p>
      </Section>

      <Section title="Skills">
        <dl className="grid gap-x-4 gap-y-1 sm:grid-cols-[10rem_1fr] print:grid-cols-[9.5rem_1fr]">
          {skills.map((s) => (
            <div key={s.group} className="contents">
              <dt className="font-bold">{s.group}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Experience">
        <div className="space-y-5 print:space-y-2.5">
          {experience.map((j) => (
            <article key={j.company + j.period}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-bold">
                  {j.company} <span className="font-normal text-ink-3">· {j.sector}</span>
                </h3>
                <p className="font-mono text-sm text-ink-3 print:text-[9pt]">{j.period}</p>
              </div>
              <p className="italic">{j.role}</p>
              <p className="text-sm text-ink-3 print:text-[9pt]">{j.stack}</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-5">
                {j.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Selected independent projects">
        <div className="space-y-3">
          {featured.map((p) => (
            <article key={p.slug} className="break-inside-avoid">
              <h3 className="font-bold">
                {p.title} <span className="font-normal text-ink-3">· {p.kind}</span>
              </h3>
              <p>{p.pitch}</p>
              <p className="text-sm text-ink-3 print:text-[9pt]">
                {p.stack.join(", ")}
                {p.repo ? ` · ${p.repo.replace("https://", "")}` : ""}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Education">
        <p>
          <strong>{education.school}</strong>: {education.degree}, {education.period}
        </p>
      </Section>

      <Section title="Additional">
        <ul className="list-disc space-y-0.5 pl-5">
          {extras.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </Section>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-7 print:mt-3.5">
      <h2 className="mb-2 border-b-2 border-ink pb-1 text-sm font-extrabold uppercase tracking-[0.14em] text-red-ink print:text-[10pt]">
        {title}
      </h2>
      {children}
    </section>
  );
}
