import { ArrowUpRight, CalendarDays, Check, Hospital, MapPin, PenTool } from "lucide-react";
import Link from "next/link";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";
import { getProject } from "@/data/projects";
import { type Locale, localePath } from "@/lib/i18n";
import type { Dictionary } from "@/locales";

const roleIcons: Record<string, typeof Hospital> = { kaah: Hospital, moh: PenTool };

const linkBrand = (url: string) => {
  const host = new URL(url).hostname;
  if (host.endsWith("github.com")) return "github";
  if (host.endsWith("figma.com")) return "figma";
  return null;
};

export function Experience({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="shell">
        <SectionHeading id="experience" index="03" eyebrow={t.experience.eyebrow} title={t.experience.title} />
        <ol>
          {experience.map((role) => {
            const Icon = roleIcons[role.id] ?? CalendarDays;
            return (
              <li key={role.id} className="group relative pb-8 last:pb-0 sm:ps-20">
                {/* Timeline rail and marker; the rail is dropped on phones to give the text room. */}
                <span aria-hidden="true" className="absolute bottom-0 start-6 top-0 w-0.5 bg-soft group-last:hidden max-sm:hidden" />
                <span aria-hidden="true" className="start-0 top-0 mb-3 flex size-[3.125rem] items-center justify-center rounded-full bg-accent-deep text-white sm:absolute">
                  <Icon className="size-5" />
                </span>

                <div data-reveal className="grid gap-4 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-3 lg:pt-2">
                    <p className="flex items-start gap-2 font-display text-lg font-semibold">
                      <CalendarDays aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent rtl:mt-1.5" />
                      {role.period[locale]}
                    </p>
                    <p className="mt-1 flex items-center gap-2 text-muted">
                      <MapPin aria-hidden="true" className="size-4 shrink-0" />
                      {role.location[locale]}
                    </p>
                  </div>

                  <div className="rounded-3xl bg-white p-5 sm:p-8 lg:col-span-9">
                    <h3 className="text-2xl font-semibold sm:text-4xl rtl:leading-normal rtl:sm:leading-normal">{role.organization[locale]}</h3>
                    <p className="mt-2 text-lg font-semibold text-accent-deep sm:text-xl">{role.position[locale]}</p>
                    {role.department && <p className="text-muted">{role.department[locale]}</p>}

                    {role.highlights && (
                      <dl className="mt-6 grid gap-3 sm:grid-cols-3">
                        {role.highlights.map((item) => {
                          const value = typeof item.value === "string" ? item.value : item.value[locale];
                          return (
                            <div key={item.label.en} className="flex flex-col-reverse justify-end rounded-2xl bg-soft p-4">
                              <dt className="text-sm text-body">{item.label[locale]}</dt>
                              <dd className="font-display text-2xl font-semibold text-accent-deep">
                                <bdi>{value}</bdi>
                              </dd>
                            </div>
                          );
                        })}
                      </dl>
                    )}

                    <ul className="mt-6 grid gap-x-10 gap-y-3 md:grid-cols-2">
                      {role.responsibilities[locale].map((item) => (
                        <li key={item} className="flex gap-2.5 leading-relaxed text-body">
                          <Check aria-hidden="true" className="mt-1.5 size-4 shrink-0 text-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    {role.projects && (
                      <div className="mt-7 border-t border-line pt-5">
                        <h4 className="font-semibold">{t.experience.related}</h4>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {role.projects.map((slug) => {
                            const project = getProject(slug);
                            return project ? (
                              <li key={slug}>
                                <Link href={localePath(locale, `/projects/${slug}`)} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-3.5 py-2 text-sm font-medium transition-colors hover:border-accent hover:bg-soft">
                                  {project.name[locale]}
                                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-accent rtl:-scale-x-100" />
                                </Link>
                              </li>
                            ) : null;
                          })}
                        </ul>
                      </div>
                    )}

                    <div className="mt-6 flex flex-wrap gap-3">
                      {role.links.map((link) => {
                        const brand = linkBrand(link.url);
                        return (
                          <ExternalLink key={link.url} href={link.url} newTabLabel={t.common.newTab} className="btn btn-dark">
                            {brand && <BrandIcon brand={brand} className="size-4" />}
                            {link.label[locale]}
                            <ArrowUpRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
                          </ExternalLink>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
