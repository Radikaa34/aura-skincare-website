"use client";

import { useRef } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Reference A17: accent strip of uppercase phrases drifting left at a
 * constant ≈40px/s, separated by "•". The track holds two identical
 * copies and loops at -50%. Paused while off-screen; static under
 * reduced motion. Decorative repetition of approved phrases → aria-hidden.
 */
export function Marquee({ items, speed = 40 }: { items: string[]; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current!;
      const track = root.querySelector<HTMLElement>("[data-marquee-track]")!;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tween = gsap.to(track, {
          xPercent: -50,
          ease: "none",
          paused: true,
          repeat: -1,
          duration: Math.max(10, track.scrollWidth / 2 / speed),
        });
        const st = ScrollTrigger.create({
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? tween.play() : tween.pause()),
        });
        if (st.isActive) tween.play();
        return () => st.kill();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  const sequence = (copy: number) =>
    items.map((item) => (
      <li key={`${copy}-${item}`} className="flex shrink-0 items-center">
        <span className="px-[1.125rem]">{item}</span>
        <span className="text-[0.75em]">•</span>
      </li>
    ));

  return (
    <div ref={ref} aria-hidden="true" className="overflow-hidden bg-ember py-4 text-ink">
      <ul data-marquee-track className="flex w-max type-lead uppercase">
        {sequence(0)}
        {sequence(1)}
      </ul>
    </div>
  );
}
