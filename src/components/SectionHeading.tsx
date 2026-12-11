interface SectionHeadingProps {
  /** Lets the parent section point `aria-labelledby` at this heading. */
  id?: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ id, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-12 sm:mb-16">
      <h2
        id={id}
        className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-lg text-muted">{subtitle}</p>
      )}
    </div>
  );
}
