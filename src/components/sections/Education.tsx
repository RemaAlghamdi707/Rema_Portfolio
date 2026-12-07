import { CalendarDays, GraduationCap, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education } from "@/data/education";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/locales";

export function Education({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section id="education" aria-labelledby="education-title" className="section">
      <div className="shell">
        <SectionHeading id="education" index="05" eyebrow={t.education.eyebrow} title={t.education.title} />
        <div className="space-y-4">
          {education.map((item) => (
            <article key={item.id} data-reveal className="grid overflow-hidden rounded-3xl bg-white lg:grid-cols-12">
              <div className="flex flex-col gap-5 p-6 sm:flex-row sm:p-10 lg:col-span-8">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-soft text-accent-deep">
                  <GraduationCap aria-hidden="true" className="size-7" />
                </span>
                <div>
                  <h3 className="text-2xl font-semibold sm:text-4xl rtl:leading-normal rtl:sm:leading-normal">{item.university[locale]}</h3>
                  <p className="mt-2 text-xl text-accent-deep">{item.degree[locale]}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-body">
                    <li className="flex items-center gap-2">
                      <CalendarDays aria-hidden="true" className="size-4 shrink-0 text-accent" />
                      {item.period[locale]}
                    </li>
                    <li className="flex items-center gap-2">
                      <MapPin aria-hidden="true" className="size-4 shrink-0 text-accent" />
                      {item.location[locale]}
                    </li>
                  </ul>
                </div>
              </div>
              <div className="flex flex-col justify-center bg-soft p-6 sm:p-10 lg:col-span-4 lg:items-center">
                <p className="font-semibold text-accent-deep">{t.education.gpa}</p>
                {/* Isolated LTR so the figure never reorders inside Arabic text. */}
                <p className="mt-1 font-display">
                  <bdi dir="ltr" className="inline-flex items-baseline gap-2">
                    <span className="text-6xl font-semibold tracking-tight text-accent-deep sm:text-7xl">{item.gpa.value}</span>
                    <span className="text-2xl text-body">/ {item.gpa.scale}</span>
                  </bdi>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
