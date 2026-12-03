"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";

/**
 * Reference A15–A16 (Concept section).
 *  A15 [data-campaign-content] scale 0.2 → 1 and opacity 0 → 1, scrubbed
 *      (with smoothing) while the band's top travels from mid-viewport to the top.
 *  A16 [data-campaign-image]   perspective(1200px) rotateX(12deg) → 0, scrubbed
 *      as each image rises through the sticky stage.
 * The stage itself is CSS `position: sticky` — no GSAP pinning, so document
 * flow and native scrolling are untouched (safe on mobile too).
 */
export function CampaignMotion({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          root.querySelector("[data-campaign-content]"),
          { scale: 0.2, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top 55%", end: "top top", scrub: 0.8 },
          },
        );

        gsap.utils.toArray<HTMLElement>("[data-campaign-image]", root).forEach((el) => {
          gsap.fromTo(
            el,
            { rotateX: 12, transformPerspective: 1200, transformOrigin: "50% 100%" },
            {
              rotateX: 0,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "top -40%", scrub: 0.6 },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
