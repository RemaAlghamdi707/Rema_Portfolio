"use client";

import { Check, Copy } from "lucide-react";
import { AnimatePresence, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState } from "react";

const loadMotion = () => import("@/lib/motion-features").then((mod) => mod.default);

export function CopyEmail({
  email,
  labels,
}: {
  email: string;
  labels: { copy: string; copied: string; copyFailed: string };
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), 2500);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" onClick={copy} className="btn btn-ghost">
        {labels.copy}
        {status === "copied" ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
      </button>
      <div role="status" className="font-medium text-accent-deep">
        <LazyMotion features={loadMotion}>
          <MotionConfig reducedMotion="user">
            <AnimatePresence>
              {status !== "idle" && (
                <m.p initial={{ y: 6 }} animate={{ y: 0 }} exit={{ opacity: 0 }}>
                  {status === "copied" ? labels.copied : labels.copyFailed}
                </m.p>
              )}
            </AnimatePresence>
          </MotionConfig>
        </LazyMotion>
      </div>
    </div>
  );
}
