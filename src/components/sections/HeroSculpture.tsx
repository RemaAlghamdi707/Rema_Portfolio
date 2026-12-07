"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** Back to front. Depth is relative to the sculpture's width, so it scales with the screen. */
const layers = [
  { name: "open", depth: "-3cqw", delay: "120ms" },
  { name: "close", depth: "-3cqw", delay: "360ms" },
  { name: "slash", depth: "7cqw", delay: "240ms" },
];

const PARALLAX_QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * A pre-rendered glass "</>" (see scripts/render-hero.mjs) staged in CSS 3D.
 * Entrance, float and rotation are pure CSS; the script only feeds the pointer position.
 */
export function HeroSculpture() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const query = window.matchMedia(PARALLAX_QUERY);
    if (!el) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      frame = 0;
      el.style.setProperty("--pointer-x", x.toFixed(3));
      el.style.setProperty("--pointer-y", y.toFixed(3));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(apply);
    };
    const clamp = (value: number) => Math.max(-1, Math.min(1, value));
    const move = (event: PointerEvent) => {
      if (!query.matches) return;
      const box = el.getBoundingClientRect();
      x = clamp((event.clientX - box.left - box.width / 2) / (window.innerWidth / 2));
      y = clamp((event.clientY - box.top - box.height / 2) / (window.innerHeight / 2));
      schedule();
    };
    const reset = () => {
      x = 0;
      y = 0;
      schedule();
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    query.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      query.removeEventListener("change", reset);
    };
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="code-sculpture relative aspect-square w-full">
      <div className="absolute inset-[6%] rounded-[45%_55%_60%_40%] bg-soft/70" />
      <div className="code-shadow absolute inset-x-[16%] bottom-[8%] h-[7%] rounded-[50%] bg-accent-night/25 blur-xl" />
      <div className="code-stage absolute inset-0">
        <div className="code-tilt absolute inset-0">
          <div className="code-drift absolute inset-0">
            {layers.map((layer) => (
              <div
                key={layer.name}
                className="code-layer absolute inset-0"
                style={{ "--depth": layer.depth, "--delay": layer.delay } as React.CSSProperties}
              >
                <Image
                  src={`/images/hero-code/${layer.name}.webp`}
                  alt=""
                  fill
                  loading="eager"
                  sizes="(min-width: 1024px) 34rem, (min-width: 640px) 16rem, 10rem"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
