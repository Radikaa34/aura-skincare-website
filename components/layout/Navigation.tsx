"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { brand, footer, navigation } from "@/lib/site-content";
import { PillLink } from "@/components/ui/PillLink";

/**
 * Reference nav: transparent fixed bar with the serif logo left and a
 * two-line menu button right. On desktop/tablet it hides on scroll-down
 * (y -40px, fade) and returns on scroll-up (A7). The menu opens a dark
 * dropdown panel from the top with large links (A8).
 * Aura adds a Cart control because the site is a shop.
 */
export function Navigation() {
  const rootRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [open, setOpen] = useState(false);
  const openRef = useRef(open);
  const panelId = useId();

  useGSAP(
    () => {
      const root = rootRef.current!;
      const panel = panelRef.current!;
      const items = panel.querySelectorAll("[data-menu-item]");
      const mm = gsap.matchMedia();

      // Solid bar once the page has scrolled, so the logo never sits on top of body copy.
      // A plain threshold, not an animation, so a passive listener is enough.
      const syncScrolled = () => root.toggleAttribute("data-scrolled", window.scrollY > 40);
      syncScrolled();
      window.addEventListener("scroll", syncScrolled, { passive: true });

      // Menu timeline — built per motion preference so reduced motion is instant.
      mm.add({ motion: MQ.motion, reduce: MQ.reduce }, (ctx) => {
        const reduce = ctx.conditions?.reduce;
        const tl = gsap.timeline({ paused: true });
        tl.set(panel, { visibility: "visible" })
          .fromTo(
            panel,
            { clipPath: "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: reduce ? 0 : 0.6, ease: "power3.inOut" },
          )
          .fromTo(
            items,
            { y: reduce ? 0 : 24, opacity: 0 },
            { y: 0, opacity: 1, duration: reduce ? 0 : 0.6, stagger: reduce ? 0 : 0.05, ease: "power3.out" },
            reduce ? 0 : "-=0.25",
          );
        tlRef.current = tl;
        if (openRef.current) tl.progress(1);
      });

      // Hide on scroll down / show on scroll up — desktop & tablet only (mobile keeps it visible, as in the reference).
      mm.add(`${MQ.motion} and ${MQ.desktop}`, () => {
        const bar = root.querySelector("[data-nav-bar]");
        const show = gsap.quickTo(bar, "y", { duration: 0.35, ease: "power3.out" });
        const fade = gsap.quickTo(bar, "opacity", { duration: 0.3, ease: "power2.out" });
        const st = ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate(self) {
            const hide = self.direction === 1 && self.scroll() > 80 && !openRef.current;
            show(hide ? -40 : 0);
            fade(hide ? 0 : 1);
          },
        });
        return () => {
          st.kill();
          gsap.set(bar, { clearProps: "transform,opacity" });
        };
      });

      return () => {
        window.removeEventListener("scroll", syncScrolled);
        mm.revert();
      };
    },
    { scope: rootRef },
  );

  const setMenu = useCallback((next: boolean) => {
    openRef.current = next;
    setOpen(next);
    const tl = tlRef.current;
    if (!tl) return;
    if (next) {
      gsap.to(rootRef.current!.querySelector("[data-nav-bar]"), { y: 0, opacity: 1, duration: 0.2 });
      tl.timeScale(1).play();
    } else {
      tl.timeScale(1.6).reverse();
    }
  }, []);

  // Escape closes, focus moves into the panel on open and back to the button on close.
  useEffect(() => {
    if (!open) return;
    // The panel turns visible on the timeline's first tick; focus after that frame.
    const raf = requestAnimationFrame(() =>
      requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>("a, button")?.focus({ preventScroll: true })),
    );
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, setMenu]);

  const close = () => setMenu(false);

  return (
    <header ref={rootRef} className="fixed inset-x-0 top-0 z-50">
      {/* Dropdown panel (sits behind the bar so the bar stays on top) */}
      <div
        ref={panelRef}
        id={panelId}
        inert={!open}
        className="invisible absolute inset-x-0 top-0 border-b border-line bg-ink [clip-path:inset(0_0_100%_0)]"
      >
        <div className="flex flex-col px-[clamp(1.25rem,2.5vw,2.25rem)] pb-10 pt-[calc(var(--nav-h)+1rem)]">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <nav aria-label="Menu">
              <ul className="flex flex-col gap-1">
                {navigation.primary.map((item) => (
                  <li key={item.label} data-menu-item>
                    <Link href={item.href} onClick={close} className="u-grow inline-block type-nav-xl">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div data-menu-item>
              <PillLink href={navigation.menuCta.href} onClick={close}>
                {navigation.menuCta.label}
              </PillLink>
            </div>
          </div>
          <div data-menu-item className="mt-10 flex flex-col gap-6 border-t border-line pt-10 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="type-body text-muted">Need help?</p>
              <Link href="/contact" onClick={close} className="u-grow mt-1 inline-block type-sub">
                Contact Aura
              </Link>
            </div>
            <ul className="flex gap-8 type-lead">
              {footer.legal.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} onClick={close} className="u-grow">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bar */}
      <div
        data-nav-bar
        className="relative flex h-(--nav-h) items-center justify-between border-b border-transparent px-[clamp(1.25rem,2.5vw,2.25rem)] transition-[background-color,border-color] duration-300 in-data-scrolled:border-line in-data-scrolled:bg-ink"
      >
        <Link href="/" className="font-serif text-[1.75rem] leading-none tracking-[-0.03em]" aria-label={`${brand.name} — home`}>
          {brand.name}
        </Link>
        <div className="flex items-center gap-2 sm:gap-5">
          <Link href={navigation.cart.href} className="u-grow flex min-h-11 items-center type-label">
            {navigation.cart.label} <span className="ml-1 tabular-nums text-muted">({navigation.cart.count})</span>
            <span className="sr-only">items</span>
          </Link>
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setMenu(!open)}
            className="group relative grid size-11 place-items-center"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="relative block h-3 w-9">
              <span
                className={`absolute right-0 top-0 h-[1.5px] w-9 bg-current transition-transform duration-500 ease-(--ease-out-expo) ${open ? "translate-y-[5px] rotate-[18deg]" : ""}`}
              />
              <span
                className={`absolute bottom-0 right-0 h-[1.5px] bg-current transition-all duration-500 ease-(--ease-out-expo) ${open ? "w-9 -translate-y-[5px] -rotate-[18deg]" : "w-6 group-hover:w-9"}`}
              />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
