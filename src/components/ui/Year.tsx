"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Build-time year in the HTML, the visitor's current year after hydration. */
export function Year({ buildYear }: { buildYear: number }) {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => buildYear,
  );
}
