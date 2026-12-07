import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Maximize2, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrowserFrame } from "@/components/projects/BrowserFrame";
import { featureIcons } from "@/components/projects/featureIcons";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { TechList } from "@/components/projects/TechList";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Lightbox } from "@/components/ui/Lightbox";
import { profile } from "@/data/profile";
import { getProject, projectNumber, projects } from "@/data/projects";
import { getProjectImages } from "@/lib/files";
import { isLocale, localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getDictionary } from "@/locales";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(lang) || !project) return {};
  return pageMetadata({
    locale: lang,
    path: `/projects/${slug}`,
    title: `${project.name[lang]} — ${profile.name[lang]}`,
    description: project.overview[lang],
  });
}

export default async function ProjectPage({ params }: Props) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(lang) || !project) notFound();

  const t = getDictionary(lang);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const { cover, gallery, mobile } = getProjectImages(slug);
  const framed = Boolean(mobile) || project.links.some((link) => link.live);
  const contributions = project.contribution[lang];
  const title = "text-2xl font-semibold sm:text-3xl rtl:leading-normal rtl:sm:leading-normal";
  const term = "flex items-center gap-2 text-sm font-semibold text-accent-deep";

  return (
    <article>
      <header className="bg-soft">
        <div className="shell pb-10 pt-4 lg:pb-14">
          <Link href={localePath(lang, "/#projects")} className="text-link">
            <ArrowLeft aria-hidden="true" className="size-4 rtl:-scale-x-100" />
            {t.caseStudy.back}
          </Link>
          <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow enter flex gap-3 !text-accent-deep">
                <span>{projectNumber(slug)}</span>
                <span>{project.category[lang]}</span>
              </p>
              <h1 className="display-lg enter mt-4">{project.name[lang]}</h1>
              {project.headline && <p className="enter mt-3 font-display text-xl text-accent-deep sm:text-2xl">{project.headline[lang]}</p>}
              {project.links.length > 0 && (
                <div className="enter mt-7 flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <ExternalLink key={link.url} href={link.url} newTabLabel={t.common.newTab} className="btn btn-primary btn-lg">
                      {link.label[lang]}
                      <ArrowUpRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
                    </ExternalLink>
                  ))}
                </div>
              )}
            </div>
            <dl className="enter space-y-4 rounded-3xl bg-white p-6 lg:col-span-4">
              {project.period && (
                <div>
                  <dt className={term}>
                    <CalendarDays aria-hidden="true" className="size-4" />
                    {t.caseStudy.period}
                  </dt>
                  <dd className="mt-1 font-medium">{project.period[lang]}</dd>
                </div>
              )}
              <div>
                <dt className={term}>
                  <Users aria-hidden="true" className="size-4" />
                  {t.caseStudy.context}
                </dt>
                <dd className="mt-1 leading-relaxed text-body">{project.note[lang]}</dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      <section className="shell section grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div data-reveal className="lg:col-span-5">
          <h2 className={title}>{t.caseStudy.overview}</h2>
          <p className="mt-4 text-xl leading-relaxed text-body">{project.overview[lang]}</p>
          <div className="mt-8">
            <h3 className="mb-3 font-semibold">{t.caseStudy.technologies}</h3>
            <TechList items={project.technologies} />
          </div>
        </div>
        <div className="max-lg:order-first lg:col-span-7">
          {framed ? (
            <BrowserFrame project={project} locale={lang} coverLabel={t.projects.cover} sizes="(min-width: 1024px) 56vw, 100vw" priority />
          ) : (
            <ProjectCover project={project} locale={lang} sizes="(min-width: 1024px) 56vw, 100vw" priority className={`rounded-3xl border border-line ${cover ? "aspect-[16/10]" : "h-56 sm:h-80"}`} />
          )}
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell">
          <h2 className={title}>{t.caseStudy.features}</h2>
          <ul data-stagger className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {project.features[lang].map((feature, i) => {
              const Icon = featureIcons[project.featureIcons[i] ?? "sparkles"];
              return (
                <li key={feature} className="flex items-center gap-4 rounded-2xl border border-line bg-paper p-4 transition-colors hover:border-accent">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-soft text-accent-deep">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <span className="text-[1.0625rem] font-medium">{feature}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section bg-accent-night text-white">
        <div className="shell grid gap-8 lg:grid-cols-12">
          <h2 className="display-lg lg:col-span-4">{t.caseStudy.contribution}</h2>
          {contributions.length === 1 ? (
            <p data-reveal className="font-display text-2xl leading-snug sm:text-3xl lg:col-span-8 rtl:leading-relaxed rtl:sm:leading-relaxed">
              {contributions[0]}
            </p>
          ) : (
            <ol data-stagger className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-8">
              {contributions.map((item, i) => (
                <li key={item} className="rounded-2xl bg-white p-5 text-ink sm:last:odd:col-span-2">
                  <span aria-hidden="true" className="font-display text-sm font-semibold text-accent-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2 text-[1.0625rem] leading-relaxed">{item}</p>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      {/* Rendered only once approved screenshots beyond the cover exist. */}
      {gallery.length > 0 && (
        <section className="section shell">
          <h2 className={title}>{t.caseStudy.gallery}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {gallery.map((image, i) => {
              const alt = `${project.name[lang]} — ${t.media.screenshot} ${i + 1}`;
              return (
                <div key={image.src} data-image-reveal className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-white md:last:odd:col-span-2">
                  <Lightbox image={image} alt={alt} closeLabel={t.media.close} triggerLabel={`${t.media.zoom}: ${alt}`} className="group absolute inset-0 cursor-zoom-in focus-visible:-outline-offset-4">
                    <Image src={image.src} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" quality={90} className="object-cover object-top" />
                    <span aria-hidden="true" className="absolute bottom-3 end-3 flex size-10 items-center justify-center rounded-full bg-white text-accent-deep shadow-lg shadow-ink/10 transition-colors group-hover:bg-accent-deep group-hover:text-white">
                      <Maximize2 className="size-4" />
                    </span>
                  </Lightbox>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <nav aria-label={t.caseStudy.next} className="shell py-10 lg:py-14">
        <Link href={localePath(lang, `/projects/${next.slug}`)} className="project-card group grid overflow-hidden rounded-3xl border border-line bg-white transition-colors hover:border-accent sm:grid-cols-12">
          <ProjectCover project={next} locale={lang} sizes="(min-width: 640px) 33vw, 100vw" badge={false} className="h-36 sm:col-span-4 sm:h-auto sm:min-h-48" />
          <span className="flex items-center justify-between gap-5 p-6 sm:col-span-8 sm:p-10">
            <span>
              <span className="eyebrow !text-accent-deep">{t.caseStudy.next}</span>
              <span className="mt-2 block font-display text-2xl font-semibold sm:text-4xl rtl:leading-normal rtl:sm:leading-normal">{next.name[lang]}</span>
            </span>
            <ArrowRight aria-hidden="true" className="size-8 shrink-0 text-accent transition-transform group-hover:translate-x-2 rtl:-scale-x-100 rtl:group-hover:-translate-x-2" />
          </span>
        </Link>
      </nav>
    </article>
  );
}
