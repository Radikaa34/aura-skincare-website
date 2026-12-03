import Image from "next/image";
import { Marquee } from "@/components/motion/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { RevealWords } from "@/components/motion/RevealWords";
import { PillLink } from "@/components/ui/PillLink";
import { PlusGlyph } from "@/components/ui/Marks";
import { images } from "@/lib/images";
import { finalCta } from "@/lib/site-content";

/**
 * Layout role: reference "Get Started" — accent marquee strip, a
 * left-aligned two-tone headline, portrait image in column 1 and a "+"
 * lead-in on the right. The reference's lead form is removed per brief;
 * the column carries the closing copy and primary shopping CTA instead.
 */
export function FinalCtaSection() {
  const img = images[finalCta.image];
  return (
    <section id={finalCta.id} aria-labelledby="final-title" className="grain relative z-10 bg-ink [--grain-opacity:0.05]">
      <div className="relative z-[2]">
        <Marquee items={finalCta.marquee} />
        <div className="shell py-(--section-y)">
          <RevealWords
            id="final-title"
            className="type-headline"
            lines={[{ text: finalCta.headline[0] }, { text: finalCta.headline[1], className: "text-bone-80" }]}
          />

          <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,19rem)_1fr] md:gap-8 lg:mt-16 lg:grid-cols-4 lg:gap-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl md:aspect-[308/552]">
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 308px, (min-width: 768px) 19rem, 92vw" className="object-cover object-[45%_50%]" />
            </div>
            <Reveal y={20} className="flex gap-5 lg:col-span-3 lg:gap-7 lg:pl-6">
              <PlusGlyph className="mt-0.5 text-muted" />
              <div>
                <p className="max-w-[26rem] type-statement">{finalCta.copy}</p>
                <PillLink href={finalCta.cta.href} className="mt-8">
                  {finalCta.cta.label}
                </PillLink>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
