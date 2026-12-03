"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";

type Line = { text: ReactNode; className?: string };

type RevealWordsProps = {
  as?: "h1" | "h2" | "h3";
  lines: Line[];
  className?: string;
  id?: string;
  /** Stagger between words (ref ≈0.05–0.1s). */
  stagger?: number;
};

/**
 * Reference A9: section headlines reveal word by word on viewport entry —
 * each word rises 10px from opacity 0, ~0.8s ease-out, staggered.
 * Plays once. Skipped entirely under prefers-reduced-motion.
 */
export function RevealWords({ as: Tag = "h2", lines, className = "", id, stagger = 0.07 }: RevealWordsProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el || !contextSafe) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // Hide immediately (before paint) so words do not flash, then split once fonts are ready.
        gsap.set(el, { opacity: 0 });
        let split: SplitText | undefined;
        const run = contextSafe(() => {
          split = SplitText.create(el, { type: "words", aria: "auto" });
          gsap.set(el, { opacity: 1 });
          gsap.from(split.words, {
            y: 10,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger,
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          });
        });
        document.fonts.ready.then(run);
        return () => split?.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      {lines.map((line, i) => (
        <span key={i} className={`block ${line.className ?? ""}`}>
          {line.text}
        </span>
      ))}
    </Tag>
  );
}
