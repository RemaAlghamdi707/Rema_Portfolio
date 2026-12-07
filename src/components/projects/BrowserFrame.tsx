import { Lock } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { getProjectImages } from "@/lib/files";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/locales";
import { ProjectArt } from "./ProjectArt";

/**
 * Desktop browser mockup, plus a phone frame when mobile.png is provided.
 * Without a screenshot it holds a titled cover that cannot pass for the real interface.
 */
export function BrowserFrame({
  project,
  locale,
  coverLabel,
  sizes,
  priority = false,
}: {
  project: Project;
  locale: Locale;
  coverLabel: string;
  sizes: string;
  priority?: boolean;
}) {
  const { cover: image, mobile } = getProjectImages(project.slug);
  const { media } = getDictionary(locale);
  const live = project.links.find((link) => link.live);
  return (
    <div className={`relative ${mobile ? "pb-10 pe-8 sm:pe-14" : ""}`}>
      <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-2xl shadow-accent-night/15">
        <div dir="ltr" className="flex items-center gap-3 border-b border-line px-4 py-3">
          <span aria-hidden="true" className="flex gap-1.5">
            <i className="size-2.5 rounded-full bg-ink/15" />
            <i className="size-2.5 rounded-full bg-ink/15" />
            <i className="size-2.5 rounded-full bg-accent" />
          </span>
          {live && (
            <span className="mx-auto flex items-center gap-1.5 rounded-full bg-paper px-4 py-1 text-xs text-muted">
              <Lock aria-hidden="true" className="size-3" />
              {new URL(live.url).hostname.replace(/^www\./, "")}
            </span>
          )}
          <span aria-hidden="true" className="w-10 max-sm:hidden" />
        </div>
        <div className="project-media relative aspect-[16/10] overflow-hidden">
          {image ? (
            <Image src={image.src} alt={`${project.name[locale]} — ${media.cover}`} fill sizes={sizes} quality={90} preload={priority} className="object-cover object-top" />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-white to-soft">
              <div className="absolute inset-0 text-accent opacity-60">
                <ProjectArt motif={project.motif} />
              </div>
              <div className="absolute inset-0 flex flex-col items-start justify-between p-4 sm:p-8">
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-accent-deep">{coverLabel}</span>
                <p className="rounded-xl bg-white/90 px-4 py-2 font-display text-3xl font-semibold text-accent-night sm:text-5xl rtl:leading-relaxed">
                  {project.name[locale]}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      {mobile && (
        <div className="absolute bottom-0 end-0 aspect-[390/844] w-1/4 max-w-40 overflow-hidden rounded-[1.5rem] border-4 border-ink bg-white shadow-xl">
          <Image src={mobile.src} alt={`${project.name[locale]} — ${media.mobile}`} fill sizes="160px" quality={90} className="object-cover object-top" />
        </div>
      )}
    </div>
  );
}
