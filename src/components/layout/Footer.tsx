import { ArrowUp } from "lucide-react";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Year } from "@/components/ui/Year";
import { profile } from "@/data/profile";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/locales";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <footer className="border-t border-line">
      <div className="shell py-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl font-bold">
              {profile.brand[locale].slice(0, -1)}
              <span className="text-accent">.</span>
            </p>
            <p className="text-muted">{profile.title[locale]}</p>
          </div>
          <ul className="flex flex-wrap gap-x-7">
            <li>
              <ExternalLink href={profile.github} newTabLabel={t.common.newTab}>GitHub</ExternalLink>
            </li>
            <li>
              <ExternalLink href={profile.linkedin} newTabLabel={t.common.newTab}>LinkedIn</ExternalLink>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="text-link">{t.contact.email}</a>
            </li>
            <li>
              <a href="#top" className="text-link">
                {t.footer.backToTop}
                <ArrowUp aria-hidden="true" className="size-4" />
              </a>
            </li>
          </ul>
        </div>
        <p className="mt-6 text-sm text-muted">
          © <Year buildYear={new Date().getFullYear()} /> {profile.name[locale]}. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
