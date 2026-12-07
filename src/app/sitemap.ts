import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { localePath, locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...projects.map(({ slug }) => `/projects/${slug}`)];
  const url = (path: string) => new URL(path, siteUrl).toString();
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: url(localePath(locale, path)),
      alternates: { languages: { en: url(path), ar: url(localePath("ar", path)) } },
    })),
  );
}
