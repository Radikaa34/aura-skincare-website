"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { onIntro } from "@/lib/intro";

/**
 * Reference A3–A6 for the hero.
 *  A3  [data-hero-media]   scale 1.5 → 1, ~1.6s expo-out, starting as the preloader panel leaves
 *  A4  [data-hero-fade=1]  y -40 → 0, opacity 0 → 1, ~1.1s (sub-headline + wordmark drop in)
 *  A5  [data-hero-fade=2]  same, +0.3s (side paragraph, ticker)
 *  A6  [data-hero-parallax] scrubbed y = 20% of hero height while the hero scrolls out
 * Pre-states come from CSS (html.motion …) so nothing flashes before hydration.
 */
export function HeroMotion({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, (ctx) => {
        const media = root.querySelector("[data-hero-media]");
        const first = root.querySelectorAll('[data-hero-fade="1"]');
        const second = root.querySelectorAll('[data-hero-fade="2"]');

        // Registered on this matchMedia context (not via useGSAP's contextSafe):
        // `onIntro` calls it synchronously when the intro was already released
        // (e.g. client-side navigation back to the homepage), and a contextSafe
        // call made inside mm.add nests the context into itself, so reverting
        // recurses forever ("Maximum call stack size exceeded").
        const play = ctx.add("playIntro", () => {
          gsap
            .timeline()
            .fromTo(media, { scale: 1.5 }, { scale: 1, duration: 1.6, ease: "expo.out" }, 0)
            .fromTo(first, { y: -40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "power3.out" }, 0.05)
            .fromTo(second, { y: -40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "power3.out", stagger: 0.08 }, 0.35);
        });
        const unsubscribe = onIntro(() => play());

        // A6: hero lags behind the page as the next section slides over it.
        const parallax = root.querySelector("[data-hero-parallax]");
        gsap.to(parallax, {
          y: () => root.offsetHeight * 0.2,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
        });

        return () => unsubscribe();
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
