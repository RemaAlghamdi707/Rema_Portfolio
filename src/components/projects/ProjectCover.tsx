import { CalendarClock, Grid3x3, type LucideIcon, Route, ShieldCheck, Waypoints } from "lucide-react";
import Image from "next/image";
import type { Motif, Project } from "@/data/projects";
import { getProjectImages } from "@/lib/files";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/locales";
import { ProjectArt } from "./ProjectArt";

const identities: Record<Motif, { icon: LucideIcon; surface: string; art: string }> = {
  route: { icon: Route, surface: "bg-soft", art: "text-accent" },
  grid: { icon: CalendarClock, surface: "bg-soft", art: "text-accent" },
  hub: { icon: Waypoints, surface: "bg-white", art: "text-accent-deep" },
  layers: { icon: ShieldCheck, surface: "bg-accent", art: "text-white" },
  matrix: { icon: Grid3x3, surface: "bg-accent-night", art: "text-soft" },
};

/**
 * An approved screenshot when there is one, otherwise the project's abstract cover.
 * `contain` keeps the whole screenshot visible where the box is much taller than it.
 */
export function ProjectCover({
  project,
  locale,
  sizes,
  priority = false,
  badge = true,
  contain = false,
  className = "h-44",
}: {
  project: Project;
  locale: Locale;
  sizes: string;
  priority?: boolean;
  badge?: boolean;
  contain?: boolean;
  className?: string;
}) {
  const { cover: image } = getProjectImages(project.slug);
  const { icon: Icon, surface, art } = identities[project.motif];
  return (
    <div data-image-reveal className={`project-media relative overflow-hidden ${surface} ${className}`}>
      <div className={`absolute inset-0 ${art}`}>
        {image ? (
          <Image
            src={image.src}
            alt={`${project.name[locale]} — ${getDictionary(locale).media.cover}`}
            fill
            sizes={sizes}
            quality={90}
            preload={priority}
            className={contain ? "object-contain p-5" : "object-cover object-top"}
          />
        ) : (
          <ProjectArt motif={project.motif} />
        )}
      </div>
      {!image && badge && (
        <span className="absolute bottom-4 start-4 flex size-12 items-center justify-center rounded-2xl bg-white text-accent-deep shadow-lg shadow-ink/10">
          <Icon aria-hidden="true" className="size-6" />
        </span>
      )}
    </div>
  );
}
