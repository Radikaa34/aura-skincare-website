"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { INTRO_SEEN_KEY, introSkipped, releaseIntro } from "@/lib/intro";
import { brand } from "@/lib/site-content";

/**
 * Reference A1–A2: dark grain panel; the serif wordmark's letters sweep in
 * along an arc (offset + rotation + blur → sharp), hold, then the whole
 * panel wipes upward while the hero settles underneath (A3).
 *
 * Visible from first paint via CSS (html.motion:not([data-intro=seen])),
 * so there is no flash of the hero before it. Plays once per session and
 * never under prefers-reduced-motion (the element is display:none then).
 */
export function Preloader() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const panel = ref.current;
      if (!panel || !contextSafe) return;

      if (introSkipped()) {
        releaseIntro();
        return;
      }

      const html = document.documentElement;
      html.classList.add("intro-lock");
      const logo = panel.querySelector<HTMLElement>("[data-preloader-logo]")!;
      let split: SplitText | undefined;

      const finish = () => {
        html.classList.remove("intro-lock");
        html.dataset.intro = "seen";
        try {
          sessionStorage.setItem(INTRO_SEEN_KEY, "1");
        } catch {
          /* storage unavailable — intro will simply replay */
        }
      };

      // Safety net: never leave the page locked behind the panel.
      const failSafe = window.setTimeout(() => {
        releaseIntro();
        gsap.set(panel, { display: "none" });
        finish();
      }, 6000);

      const run = contextSafe(() => {
        split = SplitText.create(logo, { type: "chars", aria: "hidden" });
        gsap
          .timeline({
            onComplete() {
              window.clearTimeout(failSafe);
              gsap.set(panel, { display: "none" });
              finish();
            },
          })
          .set(logo, { opacity: 1 })
          .from(split.chars, {
            opacity: 0,
            xPercent: -60,
            yPercent: 110,
            rotate: -32,
            filter: "blur(10px)",
            transformOrigin: "0% 100%",
            duration: 0.75,
            ease: "power3.out",
            stagger: 0.05,
          })
          .add(() => releaseIntro(), "+=0.45")
          .to(panel, { yPercent: -100, duration: 0.95, ease: "power3.inOut" }, "<")
          .to(logo, { yPercent: -60, opacity: 0, duration: 0.7, ease: "power2.in" }, "<");
      });

      document.fonts.ready.then(run);

      return () => {
        window.clearTimeout(failSafe);
        split?.revert();
        html.classList.remove("intro-lock");
      };
    },
    { scope: ref },
  );

  return (
    <div ref={ref} aria-hidden="true" className="preloader grain fixed inset-0 z-[60] bg-ink [--grain-opacity:0.06]">
      <div className="relative z-10 grid h-full place-items-center">
        <p
          data-preloader-logo
          className="font-serif text-[clamp(3.25rem,5vw,4.5rem)] leading-none tracking-[-0.02em] text-ember opacity-0"
        >
          {brand.name}
        </p>
      </div>
    </div>
  );
}
