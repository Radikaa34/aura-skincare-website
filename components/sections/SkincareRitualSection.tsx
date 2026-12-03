import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { PillLink } from "@/components/ui/PillLink";
import Link from "next/link";
import { PlusGlyph } from "@/components/ui/Marks";
import { images } from "@/lib/images";
import { ritual } from "@/lib/site-content";
import { SectionHeader } from "./SectionHeader";

/**
 * Layout role: reference "How it Works" — tall image in column 1,
 * numbered bordered step cards in columns 2–4, pill CTA at column 2.
 * Three steps: 01 + 02 side by side, 03 spans the row.
 * (Reference step cards are not animated; only the headline is.)
 */
export function SkincareRitualSection() {
  const img = images[ritual.image];
  return (
    <section id={ritual.id} aria-labelledby="ritual-title" className="relative z-10 bg-ink pb-(--section-y)">
      <div className="shell">
        <SectionHeader id="ritual-title" eyebrow={ritual.eyebrow} lines={[ritual.headline[0], ritual.headline[1]]} />

        <div className="mt-12 grid lg:mt-16 lg:grid-cols-4 lg:gap-2">
          <Reveal y={20} className="flex gap-5 lg:col-start-2 lg:col-span-2 lg:gap-7">
            <PlusGlyph className="mt-0.5 text-muted" />
            <p className="max-w-[22rem] type-lead">{ritual.intro}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-2 lg:mt-16 lg:grid-cols-4">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl sm:aspect-[16/11] lg:aspect-auto lg:min-h-[26rem]">
            <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 304px, 92vw" className="object-cover object-[50%_30%]" />
          </div>

          <ol className="grid gap-2 sm:grid-cols-2 lg:col-span-3">
            {ritual.steps.map((step, i) => (
              <li
                key={step.number}
                className={`flex min-h-[13rem] flex-col rounded-2xl border border-line p-6 ${i === ritual.steps.length - 1 ? "sm:col-span-2" : ""}`}
              >
                <span className="type-lead text-ember" aria-hidden="true">
                  {step.number}
                </span>
                <h3 className="mt-auto pt-10 type-title">
                  <span className="sr-only">Step {step.number}: </span>
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[26rem] type-body text-muted">{step.copy}</p>
                <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-line pt-4">
                  <Link href={step.product.href} className="u-grow type-label">
                    {step.product.name}
                  </Link>
                  <span className="type-body text-muted">
                    {step.product.price} · {step.product.size}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10 grid lg:grid-cols-4 lg:gap-2">
          <PillLink href={ritual.cta.href} className="justify-self-start lg:col-start-2">
            {ritual.cta.label}
          </PillLink>
        </div>
      </div>
    </section>
  );
}
