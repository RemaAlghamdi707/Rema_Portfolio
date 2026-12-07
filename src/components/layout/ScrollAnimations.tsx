"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Progressive enhancement for elements marked with data-reveal, data-stagger
 * and data-image-reveal. Content is visible without it, and only elements still
 * below the fold are ever hidden.
 */
export function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    let revert: (() => void) | undefined;

    // Loaded on the first scroll, so GSAP never competes with the initial render.
    const start = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const media = gsap.matchMedia();
      const belowFold = (selector: string) =>
        gsap.utils
          .toArray<HTMLElement>(selector)
          .filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);
      const once = (trigger: Element) => ({ trigger, start: "top 90%", once: true });

      media.add("(prefers-reduced-motion: no-preference)", () => {
        for (const el of belowFold("[data-reveal]")) {
          gsap.from(el, { y: 32, opacity: 0, duration: 0.7, ease: "power2.out", clearProps: "all", scrollTrigger: once(el) });
        }
        for (const el of belowFold("[data-stagger]")) {
          gsap.from(el.children, { y: 24, opacity: 0, duration: 0.6, stagger: 0.07, ease: "power2.out", clearProps: "all", scrollTrigger: once(el) });
        }
        for (const el of belowFold("[data-image-reveal]")) {
          gsap.from(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, ease: "power3.inOut", clearProps: "clipPath", scrollTrigger: once(el) });
        }
      });

      revert = () => media.revert();
    };
    window.addEventListener("scroll", start, { once: true, passive: true });

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", start);
      revert?.();
    };
  }, [pathname]);

  return null;
}
