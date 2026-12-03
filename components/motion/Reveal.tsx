"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Vertical offset in px (ref: 20 for short copy, 50 for card groups). */
  y?: number;
  /** Horizontal offset in px (ref: -40 for the results image). */
  x?: number;
  delay?: number;
  duration?: number;
  as?: "div" | "li" | "figure";
};

/**
 * Reference A10–A12: blocks fade up (or in from the side) once when they
 * enter the viewport. Opacity + transform only. Content is never set to
 * `visibility:hidden`, so keyboard focus still reaches it.
 */
export function Reveal({ children, className = "", y = 50, x = 0, delay = 0, duration = 0.8, as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from(el, {
          y,
          x,
          opacity: 0,
          delay,
          duration,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 94%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  const Comp = Tag as "div";
  return (
    <Comp ref={ref} className={className}>
      {children}
    </Comp>
  );
}
