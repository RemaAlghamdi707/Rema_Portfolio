import { ArrowUpRight, Check, Star } from "lucide-react";
import { BrowserFrame } from "@/components/projects/BrowserFrame";
import { CaseStudyLink } from "@/components/projects/CaseStudyLink";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { TechList } from "@/components/projects/TechList";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { type Project, projectNumber, projects } from "@/data/projects";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/locales";

type CardProps = { project: Project; locale: Locale; t: Dictionary };

function Meta({ project, locale }: Omit<CardProps, "t">) {
  return (
    <p className="eyebrow flex gap-3">
      <span className="text-accent-deep">{projectNumber(project.slug)}</span>
      <span>{project.category[locale]}</span>
    </p>
  );
}

function Contributions({ items, count }: { items: string[]; count: number }) {
  return (
    <ul className="space-y-2">
      {items.slice(0, count).map((item) => (
        <li key={item} className="flex gap-2.5 leading-relaxed text-body">
          <Check aria-hidden="true" className="mt-1.5 size-4 shrink-0 text-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function LeadProject({ project, locale, t }: CardProps) {
  return (
    <article className="project-card overflow-hidden rounded-3xl bg-soft p-5 sm:p-8 lg:p-12">
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Meta project={project} locale={locale} />
          <h3 className="display-xl mt-4">{project.name[locale]}</h3>
          {project.headline && <p className="mt-3 font-display text-xl font-medium text-accent-deep sm:text-2xl">{project.headline[locale]}</p>}
          <p className="mt-5 text-[1.0625rem] leading-relaxed text-body">{project.overview[locale]}</p>
          <p className="mt-3 text-sm text-muted">{project.note[locale]}</p>
          <div className="mt-6">
            <TechList items={project.technologies} />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <CaseStudyLink project={project} locale={locale} label={t.projects.view} stretch={false} className="btn btn-primary btn-lg" />
            {project.links.map((link) => (
              <ExternalLink key={link.url} href={link.url} newTabLabel={t.common.newTab} className="btn btn-light btn-lg">
                {link.label[locale]}
                <ArrowUpRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
              </ExternalLink>
            ))}
          </div>
        </div>
        <div className="max-lg:order-first lg:col-span-7">
          <BrowserFrame project={project} locale={locale} coverLabel={t.projects.cover} sizes="(min-width: 1024px) 56vw, 100vw" />
        </div>
      </div>
    </article>
  );
}

function CompactProject({ project, locale, t }: CardProps) {
  return (
    <article className="project-card relative flex flex-col overflow-hidden rounded-3xl border border-line bg-paper transition-colors hover:border-accent">
      <ProjectCover project={project} locale={locale} sizes="(min-width: 1024px) 33vw, 100vw" />
      <div className="flex flex-1 flex-col gap-4 p-6">
        <Meta project={project} locale={locale} />
        <h3 className="text-2xl font-semibold leading-tight rtl:leading-normal">{project.name[locale]}</h3>
        <p className="leading-relaxed text-muted">{project.overview[locale]}</p>
        <div className="border-t border-line pt-4">
          <h4 className="mb-2 font-semibold text-accent-deep">{t.projects.contribution}</h4>
          <Contributions items={project.contribution[locale]} count={3} />
        </div>
        <div className="mt-auto pt-2">
          <TechList items={project.technologies} />
          <div className="mt-3">
            <CaseStudyLink project={project} locale={locale} label={t.projects.view} />
          </div>
        </div>
      </div>
    </article>
  );
}

function HighlightProject({ project, locale, t }: CardProps) {
  return (
    <article className="project-card relative grid overflow-hidden rounded-3xl border border-accent/40 bg-paper lg:grid-cols-12">
      <ProjectCover project={project} locale={locale} sizes="(min-width: 1024px) 40vw, 100vw" contain className="h-56 lg:col-span-5 lg:h-auto" />
      <div className="p-6 sm:p-10 lg:col-span-7">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent-deep px-3 py-1 text-sm font-medium text-white">
          <Star aria-hidden="true" className="size-3.5" />
          {t.projects.featured}
        </p>
        <Meta project={project} locale={locale} />
        <h3 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl rtl:leading-normal rtl:sm:leading-normal">{project.name[locale]}</h3>
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-body">{project.overview[locale]}</p>
        <h4 className="mb-2 mt-6 font-semibold text-accent-deep">{t.projects.contribution}</h4>
        <Contributions items={project.contribution[locale]} count={4} />
        <p className="mt-4 text-sm text-muted">{project.note[locale]}</p>
        <div className="mt-5">
          <TechList items={project.technologies} />
        </div>
        <div className="mt-4">
          <CaseStudyLink project={project} locale={locale} label={t.projects.view} />
        </div>
      </div>
    </article>
  );
}

const cards = { lead: LeadProject, compact: CompactProject, highlight: HighlightProject };

/** Cards in a three-column grid; the other layouts span the full row. */
function ProjectGrid({ items, locale, t }: { items: Project[]; locale: Locale; t: Dictionary }) {
  return (
    <div data-stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((project) => {
        const Card = cards[project.layout];
        return (
          <div key={project.slug} className={`grid ${project.layout === "compact" ? "" : "md:col-span-full"}`}>
            <Card project={project} locale={locale} t={t} />
          </div>
        );
      })}
    </div>
  );
}

export function Projects({ locale, t }: { locale: Locale; t: Dictionary }) {
  const training = projects.filter((project) => project.training);
  const others = projects.filter((project) => !project.training);
  return (
    <section id="projects" aria-labelledby="projects-title" className="section bg-white">
      <div className="shell">
        <SectionHeading id="projects" index="02" eyebrow={t.projects.eyebrow} title={t.projects.title} subtitle={t.projects.subtitle} />
        <ProjectGrid items={others} locale={locale} t={t} />
        {training.length > 0 && (
          <>
            <div data-reveal className="mb-6 mt-14 border-s-4 border-accent ps-4">
              <h3 className="text-2xl font-semibold sm:text-3xl rtl:leading-normal">{t.projects.training}</h3>
              <p className="mt-1 text-muted">{t.projects.trainingIntro}</p>
            </div>
            <ProjectGrid items={training} locale={locale} t={t} />
          </>
        )}
      </div>
    </section>
  );
}
