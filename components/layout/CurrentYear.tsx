"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Current year, read on the client so the static shell never bakes in a stale year. */
export function CurrentYear({ fallback = "" }: { fallback?: string }) {
  const year = useSyncExternalStore(
    subscribe,
    () => String(new Date().getFullYear()),
    () => fallback,
  );
  return <span suppressHydrationWarning>{year}</span>;
}
