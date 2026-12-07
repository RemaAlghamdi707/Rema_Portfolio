export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

/** A value that exists in every supported language. */
export type Localized<T = string> = Record<Locale, T>;

export const defaultLocale: Locale = "en";

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const direction = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

/** Public path for a page: English has no prefix, Arabic lives under /ar. */
export function localePath(locale: Locale, path = "/") {
  if (locale === defaultLocale) return path;
  if (path === "/") return `/${locale}`;
  if (path.startsWith("/#")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}
