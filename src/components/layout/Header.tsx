"use client";

import { Menu, X } from "lucide-react";
import { LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { type Locale, localePath } from "@/lib/i18n";
import type { Dictionary } from "@/locales";

const items = ["home", "about", "projects", "experience", "skills", "contact"] as const;
type Item = (typeof items)[number];

const loadMotion = () => import("@/lib/motion-features").then((mod) => mod.default);

/** Sections without their own nav link light up the closest one. */
const sectionToItem: Record<string, Item> = { education: "skills", certifications: "skills" };

export function Header({ locale, brand, t }: { locale: Locale; brand: string; t: Dictionary["nav"] }) {
  // Rewrites make the server see "/en" and the browser "/", so strip the prefix on both.
  const path = usePathname().replace(/^\/(en|ar)(?=\/|$)/, "") || "/";
  const [section, setSection] = useState<Item>("home");
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const active: Item = path.startsWith("/projects/") ? "projects" : section;
  const other: Locale = locale === "en" ? "ar" : "en";
  const otherHref = localePath(other, path);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) setSection(sectionToItem[target.id] ?? (target.id as Item));
        }
      },
      // A thin band in the middle of the viewport decides the current section.
      { rootMargin: "-45% 0px -54% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [path]);

  const close = () => dialog.current?.close();
  const hrefFor = (item: Item) => localePath(locale, item === "home" ? "/" : `/#${item}`);

  // Both languages are shown with the current one highlighted. Latin codes keep the Arabic font off English pages.
  const languageSwitch = (
    <div dir="ltr" className="flex items-center rounded-full border border-line bg-white p-0.5 text-[0.8125rem] font-semibold">
      {(["en", "ar"] as const).map((code) =>
        code === locale ? (
          <span key={code} aria-current="true" className="flex h-10 min-w-10 items-center justify-center rounded-full bg-accent-deep px-2 text-white">
            {code.toUpperCase()}
          </span>
        ) : (
          <a
            key={code}
            href={otherHref}
            lang={other}
            hrefLang={other}
            aria-label={`${other.toUpperCase()}: ${t.switchLabel}`}
            className="flex h-10 min-w-10 items-center justify-center rounded-full px-2 text-muted transition-colors hover:bg-soft hover:text-accent-deep"
            onClick={(event) => {
              event.preventDefault();
              document.cookie = `lang=${other}; path=/; max-age=31536000; samesite=lax`;
              // Full load: the document's lang, dir and fonts all change.
              window.location.assign(otherHref + window.location.hash);
            }}
          >
            {code.toUpperCase()}
          </a>
        ),
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95">
      <div className="shell flex h-[var(--header-height)] items-center justify-between gap-4">
        <Link href={hrefFor("home")} className="flex min-h-11 items-center font-display text-[1.75rem] font-bold leading-none tracking-tight">
          {brand.slice(0, -1)}
          <span className="text-accent">.</span>
        </Link>

        <nav aria-label={t.label} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {items.map((item) => (
              <li key={item}>
                <Link
                  href={hrefFor(item)}
                  aria-current={active === item ? "location" : undefined}
                  className="block rounded-full px-4 py-2.5 text-[0.9375rem] font-medium text-body transition-colors hover:bg-white hover:text-accent-deep aria-[current]:bg-soft aria-[current]:text-accent-deep"
                >
                  {t[item]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {languageSwitch}
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center lg:hidden"
            aria-label={t.openMenu}
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={() => {
              dialog.current?.showModal();
              setOpen(true);
            }}
          >
            <Menu aria-hidden="true" className="size-6" />
          </button>
        </div>
      </div>

      {/* A native modal dialog gives focus trapping and Escape for free. */}
      <dialog
        ref={dialog}
        aria-label={t.label}
        onClose={() => setOpen(false)}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-paper text-ink"
      >
        <div className="shell flex h-[var(--header-height)] items-center justify-end">
          <button type="button" autoFocus onClick={close} aria-label={t.closeMenu} className="inline-flex size-11 items-center justify-center">
            <X aria-hidden="true" className="size-6" />
          </button>
        </div>
        {open && (
          <LazyMotion features={loadMotion}>
            <MotionConfig reducedMotion="user">
              <nav aria-label={t.label} className="shell pb-10">
                <ul>
                  {items.map((item, i) => (
                    <m.li
                      key={item}
                      // Position only, so links stay visible if the motion chunk never loads.
                      initial={{ y: 16 }}
                      animate={{ y: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.3 }}
                      className="border-b border-line"
                    >
                      <Link
                        href={hrefFor(item)}
                        onClick={close}
                        aria-current={active === item ? "location" : undefined}
                        className="flex items-baseline justify-between py-4 font-display text-3xl font-medium aria-[current]:text-accent"
                      >
                        {t[item]}
                        <span aria-hidden="true" className="text-xs text-muted">
                          0{i + 1}
                        </span>
                      </Link>
                    </m.li>
                  ))}
                </ul>
              </nav>
            </MotionConfig>
          </LazyMotion>
        )}
      </dialog>
    </header>
  );
}
