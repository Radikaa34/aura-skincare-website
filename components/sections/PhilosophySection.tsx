import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { PlusGlyph } from "@/components/ui/Marks";
import { TextLink } from "@/components/ui/TextLink";
import { images } from "@/lib/images";
import { philosophy } from "@/lib/site-content";
import { SectionHeader } from "./SectionHeader";

/**
 * Layout role: reference "Analysis" — label + headline, a full-width
 * rounded media card, then a lower row. The reference's stats are not
 * reproduced (no approved figures); the row carries the philosophy copy
 * as a two-tone statement with the "+" lead-in and the CTA.
 */
export function PhilosophySection() {
  const img = images[philosophy.image];
  return (
    <section id={philosophy.id} aria-labelledby="philosophy-title" className="relative z-10 bg-ink py-(--section-y)">
      <div className="shell">
        <SectionHeader id="philosophy-title" eyebrow={philosophy.eyebrow} lines={[philosophy.headline[0], philosophy.headline[1]]} />

        <div className="relative mt-14 aspect-[4/5] overflow-hidden rounded-[1.25rem] sm:aspect-[16/10] lg:mt-20 lg:aspect-[1240/700] lg:rounded-3xl">
          <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1440px) 1240px, 92vw" className="object-cover object-[55%_50%]" />
        </div>

        <div className="mt-14 grid lg:mt-16 lg:grid-cols-4 lg:gap-2">
          <Reveal y={20} className="flex gap-5 lg:col-span-3 lg:col-start-2 lg:gap-7">
            <PlusGlyph className="mt-1 text-muted" />
            <div className="max-w-[40rem]">
              <p className="type-statement">
                {philosophy.lead} <span className="text-muted">{philosophy.body}</span>
              </p>
              <TextLink href={philosophy.cta.href} className="mt-6">
                {philosophy.cta.label}
              </TextLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
