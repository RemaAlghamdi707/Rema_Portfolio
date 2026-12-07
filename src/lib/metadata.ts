import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { type Locale, localePath } from "./i18n";

export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const canonical = localePath(locale, path);
  const image = { url: "/og.png", width: 1200, height: 630, alt: profile.name.en };
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical,
      languages: { en: path, ar: localePath("ar", path), "x-default": path },
    },
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
      siteName: profile.name[locale],
      locale: locale === "ar" ? "ar_SA" : "en_US",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
