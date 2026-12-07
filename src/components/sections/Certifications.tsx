import { ArrowUpRight, Award, BadgeCheck, Maximize2 } from "lucide-react";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Lightbox } from "@/components/ui/Lightbox";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certificates } from "@/data/certifications";
import { getImage } from "@/lib/files";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/locales";

export function Certifications({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section id="certifications" aria-labelledby="certifications-title" className="section bg-white">
      <div className="shell">
        <SectionHeading id="certifications" index="06" eyebrow={t.certifications.eyebrow} title={t.certifications.title} />
        <ul data-stagger className="grid gap-4 md:grid-cols-2">
          {certificates.map((item) => {
            const recognition = item.kind === "recognition";
            const Icon = recognition ? Award : BadgeCheck;
            const scan = item.image ? getImage(item.image) : null;
            return (
              <li key={item.id} className={`flex flex-col gap-4 rounded-3xl border p-6 transition-colors hover:border-accent sm:p-8 ${recognition ? "border-line bg-paper" : "border-accent/40 bg-soft/50"}`}>
                <div className="flex items-center gap-3">
                  <span className={`flex size-12 items-center justify-center rounded-2xl ${recognition ? "bg-soft text-accent-deep" : "bg-accent-deep text-white"}`}>
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <p className="font-semibold text-accent-deep">{t.certifications[item.kind]}</p>
                  <p className="ms-auto rounded-full border border-line bg-white px-3 py-1 text-sm font-medium">{item.year}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold sm:text-2xl rtl:leading-normal rtl:sm:leading-normal">
                    <bdi>{item.title[locale]}</bdi>
                  </h3>
                  <p className="mt-2 text-lg">{item.issuer[locale]}</p>
                  {item.description && <p className="text-muted">{item.description[locale]}</p>}
                </div>
                {(item.url || scan) && (
                  <div className="mt-auto flex flex-wrap gap-3">
                    {item.url && (
                      <ExternalLink href={item.url} newTabLabel={t.common.newTab} className="btn btn-light">
                        {t.certifications.view}
                        <ArrowUpRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
                      </ExternalLink>
                    )}
                    {scan && (
                      <Lightbox image={scan} alt={`${item.title[locale]} — ${item.issuer[locale]}`} closeLabel={t.media.close} className="btn btn-light">
                        {t.certifications.view}
                        <Maximize2 aria-hidden="true" className="size-4" />
                      </Lightbox>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
