import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export function Experience() {
  const { experience } = portfolio;

  return (
    <section
      id="experience"
      className="py-20 sm:py-28"
      aria-labelledby="experience-heading"
    >
      <RevealOnScroll>
        <SectionHeading id="experience-heading" title="Experience" />
      </RevealOnScroll>

      <ol className="relative border-l border-border pl-8">
        {experience.map((entry, index) => (
          <RevealOnScroll
            as="li"
            key={`${entry.company}-${entry.dates}`}
            delay={index * 80}
            className="relative mb-8 last:mb-0"
          >
            {/* Timeline dot */}
            <span
              className="absolute -left-[2.125rem] top-1.5 h-3 w-3 rounded-full border-2 border-surface bg-accent"
              aria-hidden="true"
            />

            <div>
              <h3 className="font-display text-lg font-semibold text-ink">
                {entry.title}
              </h3>
              <p className="mt-1 text-sm text-muted">
                {entry.company}
                <span aria-hidden="true"> · </span>
                {entry.location}
                <span aria-hidden="true"> · </span>
                <time>{entry.dates}</time>
              </p>
            </div>
          </RevealOnScroll>
        ))}
      </ol>
    </section>
  );
}
