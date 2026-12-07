import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { type Locale, localePath } from "@/lib/i18n";

/** With `stretch`, its ::after covers the surrounding .project-card so the whole card is clickable. */
export function CaseStudyLink({
  project,
  locale,
  label,
  className = "text-link text-accent-deep",
  stretch = true,
}: {
  project: Project;
  locale: Locale;
  label: string;
  className?: string;
  stretch?: boolean;
}) {
  return (
    <Link href={localePath(locale, `/projects/${project.slug}`)} className={`${className} ${stretch ? "after:absolute after:inset-0" : ""}`}>
      {label}
      <span className="sr-only">: {project.name[locale]}</span>
      <ArrowUpRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
    </Link>
  );
}
