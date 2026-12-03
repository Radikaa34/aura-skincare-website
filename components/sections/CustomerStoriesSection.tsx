import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { PillLink } from "@/components/ui/PillLink";
import { SampleTag } from "@/components/ui/Marks";
import { images } from "@/lib/images";
import { brand, stories } from "@/lib/site-content";
import { SectionHeader } from "./SectionHeader";

/**
 * Layout role: reference "Results" — headline with a bracketed accent,
 * brand card (col 1), stacked attribution + quote cards (col 2), large
 * image (cols 3–4). The reference before/after slider is replaced by a
 * single editorial image (before/after imagery implies unapproved efficacy).
 * The review is SAMPLE content (marked on the page) until Aura supplies a real one.
 */
export function CustomerStoriesSection() {
  const img = images[stories.image];
  const s = stories.story;
  return (
    <section id={stories.id} aria-labelledby="stories-title" className="relative z-10 bg-ink py-(--section-y)">
      <div className="shell">
        <SectionHeader
          id="stories-title"
          eyebrow={stories.eyebrow}
          lines={[stories.headline.plain, stories.headline.accent]}
          secondLineClassName="text-ember"
        />

        <div className="mt-12 grid gap-2 md:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          <Reveal y={0} className="flex flex-col rounded-2xl border border-line p-6 sm:p-8">
            <p aria-hidden="true" className="font-serif text-[1.75rem] leading-none">
              {brand.name}
            </p>
            <p className="mt-8 type-lead text-muted lg:mt-10">{stories.note}</p>
            <PillLink href={stories.cta.href} block className="mt-10 lg:mt-auto">
              {stories.cta.label}
            </PillLink>
          </Reveal>

          <Reveal y={0} delay={0.08} className="flex flex-col gap-2">
            <div className="flex items-center gap-4 rounded-2xl border border-line p-6 sm:px-8">
              <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-ember type-label text-ink">
                {s.initials}
              </span>
              <div>
                <p className="type-lead">{s.attribution}</p>
                <p className="type-body text-muted">{s.product}</p>
              </div>
            </div>
            <figure className="flex flex-1 flex-col justify-between gap-10 rounded-2xl border border-line p-6 sm:p-8">
              <blockquote className="type-statement">
                <p>&ldquo;{s.quote}&rdquo;</p>
              </blockquote>
              <figcaption>
                <SampleTag className="text-muted">{s.sampleNotice}</SampleTag>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal x={-40} y={0} className="relative aspect-[4/5] overflow-hidden rounded-2xl md:col-span-2 md:aspect-[16/11] lg:aspect-[616/520]">
            <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1440px) 616px, (min-width: 768px) 46vw, 92vw" className="object-cover object-[50%_35%]" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
