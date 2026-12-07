import { HeartPulse, Languages, Lightbulb, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/locales";

const icons = [HeartPulse, Lightbulb];

export function About({ locale, t }: { locale: Locale; t: Dictionary }) {
  const [lead, ...rest] = profile.about[locale];
  return (
    <section id="about" aria-labelledby="about-title" className="section border-t border-line">
      <div className="shell">
        <SectionHeading id="about" index="01" eyebrow={t.about.eyebrow} title={t.about.title} />
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div data-stagger className="lg:col-span-8">
            <p className="max-w-3xl font-display text-2xl leading-snug sm:text-[2rem] sm:leading-snug rtl:leading-relaxed rtl:sm:leading-relaxed">
              {lead}
            </p>
            <div className="mt-8 grid gap-8 border-t border-line pt-8 md:grid-cols-2">
              {rest.map((paragraph, i) => {
                const Icon = icons[i % icons.length];
                return (
                  <div key={paragraph}>
                    <Icon aria-hidden="true" className="mb-3 size-6 text-accent" />
                    <p className="text-[1.0625rem] leading-relaxed text-body">{paragraph}</p>
                  </div>
                );
              })}
            </div>
          </div>
          <aside data-reveal className="self-start rounded-3xl bg-white p-6 sm:p-8 lg:col-span-4">
            <h3 className="flex items-center gap-3 text-lg font-semibold">
              <Languages aria-hidden="true" className="size-5 text-accent" />
              {t.about.languages}
            </h3>
            <dl className="mt-5 grid grid-cols-2 gap-3">
              {profile.languages.map((language) => (
                <div key={language.name.en} className="rounded-2xl bg-soft p-4">
                  <dt className="font-display text-xl font-semibold">{language.name[locale]}</dt>
                  <dd className="mt-1 text-sm text-accent-deep">{language.level[locale]}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex items-start gap-3 border-t border-line pt-5">
              <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
              <p>
                <span className="block text-sm text-muted">{t.about.location}</span>
                <span className="font-medium">{profile.location[locale]}</span>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
