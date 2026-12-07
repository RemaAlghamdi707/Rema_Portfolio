export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  subtitle,
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <header data-reveal className="mb-8 flex flex-col gap-4 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p className="eyebrow flex items-center gap-3">
          <span className="text-accent-deep">{index}</span>
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          {eyebrow}
        </p>
        <h2 id={`${id}-title`} className="display-lg mt-4 max-w-4xl">
          {title}
        </h2>
      </div>
      {subtitle && <p className="max-w-sm text-lg text-muted">{subtitle}</p>}
    </header>
  );
}
