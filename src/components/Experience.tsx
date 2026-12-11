import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { RevealOnScroll } from "@/components/RevealOnScroll";

type Row = {
  key: string;
  title: string;
  detail: string;
  dates: string;
};

/** Compact rows: title and organisation on the left, dates on the right. */
function Rows({ label, rows }: { label: string; rows: Row[] }) {
  return (
    <div>
      <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">
        {label}
      </h3>
      <ul className="divide-y divide-border border-y border-border">
        {rows.map((row) => (
          <li
            key={row.key}
            className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
          >
            <p className="text-ink">
              <span className="font-display font-semibold">{row.title}</span>
              <span className="text-muted">
                <span aria-hidden="true"> · </span>
                {row.detail}
              </span>
            </p>
            <time className="shrink-0 text-sm text-muted">{row.dates}</time>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Experience() {
  const { experience, education } = portfolio;

  return (
    <section
      id="experience"
      className="py-14 sm:py-20"
      aria-labelledby="experience-heading"
    >
      <RevealOnScroll>
        <SectionHeading id="experience-heading" title="Experience" />
        <div className="space-y-10">
          <Rows
            label="Work"
            rows={experience.map((entry) => ({
              key: `${entry.company}-${entry.dates}`,
              title: entry.title,
              detail: `${entry.company}, ${entry.location}`,
              dates: entry.dates,
            }))}
          />
          <Rows
            label="Education"
            rows={education.map((entry) => ({
              key: entry.degree,
              title: entry.degree,
              detail: `${entry.school}, ${entry.location}`,
              dates: entry.dates,
            }))}
          />
        </div>
      </RevealOnScroll>
    </section>
  );
}
