import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { fontVariables } from "@/app/fonts";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ScrollAnimations } from "@/components/layout/ScrollAnimations";
import { profile } from "@/data/profile";
import { direction, isLocale, locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";
import { getDictionary } from "@/locales";
import "@/styles/globals.css";

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export const metadata: Metadata = { metadataBase: new URL(siteUrl) };
export const viewport: Viewport = { themeColor: "#f8f7f4", colorScheme: "light" };

export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html lang={lang} dir={direction(lang)} className={fontVariables} data-scroll-behavior="smooth">
      <body id="top">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white">
          {t.nav.skip}
        </a>
        <Header locale={lang} brand={profile.brand[lang]} t={t.nav} />
        <main id="main">{children}</main>
        <Footer locale={lang} t={t} />
        <ScrollAnimations />
      </body>
    </html>
  );
}
