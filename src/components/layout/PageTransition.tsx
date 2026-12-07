"use client";

import { type ReactNode, useEffect, useState } from "react";

let hasLoaded = false;

/** Fades in on client-side navigation only, so the first paint is never delayed. */
export function PageTransition({ children }: { children: ReactNode }) {
  const [animate] = useState(() => hasLoaded);
  useEffect(() => {
    hasLoaded = true;
  }, []);
  return <div className={animate ? "page-enter" : undefined}>{children}</div>;
}
