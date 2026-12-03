import Image from "next/image";
import type { CSSProperties } from "react";
import { CampaignMotion } from "@/components/motion/CampaignMotion";
import { PillLink } from "@/components/ui/PillLink";
import { PlusGlyph } from "@/components/ui/Marks";
import { images, type ImageKey } from "@/lib/images";
import { campaign } from "@/lib/site-content";

/**
 * Placement of the five rising images, measured from the reference
 * (left / top / width as % of the band; aspect from the reference crops).
 * `m` values are the mobile arrangement.
 */
const layout: { l: string; t: string; w: string; ar: string; lm: string; tm: string; wm: string }[] = [
  { l: "10.1%", t: "10%", w: "24.6%", ar: "354 / 303", lm: "5%", tm: "6%", wm: "46%" },
  { l: "65.2%", t: "12%", w: "24.6%", ar: "354 / 303", lm: "52%", tm: "20%", wm: "43%" },
  { l: "37.3%", t: "26%", w: "25.4%", ar: "366 / 347", lm: "22%", tm: "37%", wm: "52%" },
  { l: "4%", t: "42%", w: "28.5%", ar: "411 / 401", lm: "4%", tm: "54%", wm: "48%" },
  { l: "67.4%", t: "42%", w: "28.5%", ar: "411 / 401", lm: "50%", tm: "66%", wm: "46%" },
];

/**
 * Layout role: reference "Concept" — full-bleed accent band with grain;
 * a sticky full-height stage holds the centred label, display headline and
 * pill CTA; campaign images scroll up through the stage, in front of the type.
 */
export function BrandCampaignSection() {
  return (
    <section
      id={campaign.id}
      aria-labelledby="campaign-title"
      className="grain relative z-10 bg-ember text-ink [--grain-opacity:0.14]"
    >
      <CampaignMotion className="relative z-[2]">
        <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden">
          <div data-campaign-content className="flex flex-col items-center px-(--gutter) text-center">
            <p className="type-label">[{campaign.eyebrow}]</p>
            <h2 id="campaign-title" className="mt-5 type-display">
              <span className="block">{campaign.headline[0]}</span>
              <span className="block">{campaign.headline[1]}</span>
            </h2>
            <p className="mt-6 max-w-[24rem] type-lead">{campaign.copy}</p>
            <PillLink href={campaign.cta.href} className="relative z-20 mt-8">
              {campaign.cta.label}
            </PillLink>
          </div>
          <PlusGlyph className="absolute bottom-[clamp(1.25rem,3vw,2.25rem)] left-[clamp(1.25rem,3vw,2.25rem)] size-6 text-ink/70" />
          <PlusGlyph className="absolute bottom-[clamp(1.25rem,3vw,2.25rem)] right-[clamp(1.25rem,3vw,2.25rem)] size-6 text-ink/70" />
        </div>

        {/* Rising image field — follows the stage in flow, so it scrolls over the stuck stage. */}
        <div className="pointer-events-none relative h-[190svh] md:h-[175svh]">
          {campaign.images.map((key: ImageKey, i) => {
            const img = images[key];
            const p = layout[i];
            return (
              <figure
                key={key}
                data-campaign-image
                className="absolute left-(--lm) top-(--tm) w-(--wm) overflow-hidden rounded-xl md:left-(--l) md:top-(--t) md:w-(--w) md:rounded-2xl"
                style={{ "--l": p.l, "--t": p.t, "--w": p.w, "--lm": p.lm, "--tm": p.tm, "--wm": p.wm, aspectRatio: p.ar } as CSSProperties}
              >
                <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 30vw, 50vw" className="object-cover" />
              </figure>
            );
          })}
        </div>
        {/* Tail: headline alone again before the band ends (reference end state) */}
        <div aria-hidden="true" className="h-[40svh]" />
      </CampaignMotion>
    </section>
  );
}
