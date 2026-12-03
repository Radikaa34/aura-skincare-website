"use client";

/**
 * Single GSAP setup module. Every animated component imports gsap from
 * here so plugins are registered exactly once (safe under HMR — repeated
 * registerPlugin calls are idempotent).
 *
 * SplitText ships in the public `gsap` package (3.13+) under GSAP's
 * standard no-charge licence.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.defaults({ ease: "power3.out", duration: 0.9 });
  // Avoid jumpy refreshes when mobile browser chrome shows/hides.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** Breakpoints mirror the reference's Framer breakpoints. */
export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 810px)",
} as const;

export { gsap, ScrollTrigger, SplitText, useGSAP };
