import { ArrowDownRight, Download, MapPin } from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { profile } from "@/data/profile";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/locales";
import { HeroSculpture } from "./HeroSculpture";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

export function Hero({ locale, t, cvUrl }: { locale: Locale; t: Dictionary; cvUrl: string | null }) {
  const lines = profile.headline[locale];
  const socials = [
    { label: "GitHub", url: profile.github, brand: "github" as const },
    { label: "LinkedIn", url: profile.linkedin, brand: "linkedin" as const },
  ];
  return (
    <section id="home" aria-labelledby="hero-title" className="relative flex items-center overflow-hidden lg:min-h-[min(calc(100svh-var(--header-height)),52rem)]">
      <div className="shell grid items-center gap-y-4 py-8 sm:py-12 lg:grid-cols-12 lg:gap-x-8">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <h1 id="hero-title">
            <span className="enter block font-display text-[clamp(1.6rem,3.4vw,2.75rem)] font-semibold leading-tight tracking-tight rtl:leading-normal">
              {profile.name[locale]}
            </span>
            <span className="enter mt-3 flex flex-wrap items-center gap-x-4 gap-y-2" style={delay(60)}>
              <span className="rounded-full bg-accent-deep px-4 py-1.5 text-base font-medium text-white sm:text-lg">{profile.title[locale]}</span>
              <span className="flex items-center gap-1.5 text-sm font-normal text-muted">
                <MapPin aria-hidden="true" className="size-4 text-accent" />
                {profile.location[locale]}
              </span>
            </span>
            <span className="display-xl hero-title mt-6 block lg:mt-8">
              {lines.map((line, i) => (
                <span key={line} className={`line-mask ${i === lines.length - 1 ? "text-accent" : ""}`}>
                  <span style={delay(140 + i * 90)}>{line}</span>
                </span>
              ))}
            </span>
          </h1>
          <p className="enter mt-6 max-w-xl text-lg leading-relaxed text-body" style={delay(420)}>
            {profile.intro[locale]}
          </p>
          <div className="enter mt-8 flex flex-wrap items-center gap-3" style={delay(500)}>
            <a href="#projects" className="btn btn-primary btn-lg">
              {t.hero.explore}
              <ArrowDownRight aria-hidden="true" className="size-5 rtl:-scale-x-100" />
            </a>
            {cvUrl && (
              <a href={cvUrl} download className="btn btn-ghost btn-lg">
                {t.hero.cv}
                <Download aria-hidden="true" className="size-4" />
              </a>
            )}
            <ul className="flex gap-1 sm:ms-3">
              {socials.map((social) => (
                <li key={social.url}>
                  <ExternalLink href={social.url} newTabLabel={t.common.newTab} className="text-link px-3">
                    <BrandIcon brand={social.brand} />
                    {social.label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="pointer-events-none order-1 w-40 justify-self-end sm:w-64 lg:order-2 lg:col-span-5 lg:w-full lg:max-w-[34rem]">
          <HeroSculpture />
        </div>
      </div>
    </section>
  );
}
