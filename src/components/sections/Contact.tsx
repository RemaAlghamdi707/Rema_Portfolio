import { ArrowUpRight, Download } from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { profile } from "@/data/profile";
import type { Dictionary } from "@/locales";

export function Contact({ t, cvUrl }: { t: Dictionary; cvUrl: string | null }) {
  const socials = [
    { label: "GitHub", url: profile.github, brand: "github" as const },
    { label: "LinkedIn", url: profile.linkedin, brand: "linkedin" as const },
  ];
  return (
    <section id="contact" aria-labelledby="contact-title" className="section bg-soft">
      <div className="shell">
        <p className="eyebrow flex items-center gap-3 !text-accent-deep">
          <span>07</span>
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          {t.contact.eyebrow}
        </p>
        <h2 id="contact-title" data-reveal className="display-xl mt-5 max-w-5xl">
          {t.contact.title}
        </h2>
        <p data-reveal className="mt-5 max-w-lg text-xl text-body">{t.contact.description}</p>

        <div data-reveal className="mt-10 rounded-3xl bg-white p-5 sm:p-10">
          <a
            href={`mailto:${profile.email}`}
            dir="ltr"
            className="inline-block break-all font-display text-[clamp(1.25rem,4.6vw,3.5rem)] font-semibold underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent-deep"
          >
            {profile.email}
          </a>
          <div className="mt-7 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <CopyEmail email={profile.email} labels={t.contact} />
            <div className="flex flex-wrap items-center gap-3">
              {socials.map((social) => (
                <ExternalLink key={social.url} href={social.url} newTabLabel={t.common.newTab} className="btn btn-dark">
                  <BrandIcon brand={social.brand} className="size-4" />
                  {social.label}
                  <ArrowUpRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
                </ExternalLink>
              ))}
              {cvUrl && (
                <a href={cvUrl} download className="btn btn-ghost">
                  {t.contact.cv}
                  <Download aria-hidden="true" className="size-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
