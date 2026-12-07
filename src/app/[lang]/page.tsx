import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { About } from "@/components/sections/About";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { getCvUrl } from "@/lib/files";
import { isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getDictionary } from "@/locales";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return pageMetadata({ locale: lang, path: "/", ...meta });
}

export default async function HomePage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const cvUrl = getCvUrl(lang);

  return (
    <>
      <Hero locale={lang} t={t} cvUrl={cvUrl} />
      <About locale={lang} t={t} />
      <Projects locale={lang} t={t} />
      <Experience locale={lang} t={t} />
      <Skills locale={lang} t={t} />
      <Education locale={lang} t={t} />
      <Certifications locale={lang} t={t} />
      <Contact t={t} cvUrl={cvUrl} />
    </>
  );
}
