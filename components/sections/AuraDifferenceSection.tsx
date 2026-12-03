import { Reveal } from "@/components/motion/Reveal";
import { PillLink } from "@/components/ui/PillLink";
import { PlusGlyph } from "@/components/ui/Marks";
import { brand, difference } from "@/lib/site-content";
import { SectionHeader } from "./SectionHeader";

/**
 * Layout role: reference founder statement + FAQ composition —
 * two-tone 28px statement with "+", then a column-1 card with a CTA beside
 * bordered rows in columns 2–4. Rows are static (no accordion): the three
 * brand themes have no approved expanded copy, and none is invented.
 */
export function AuraDifferenceSection() {
  return (
    <section id={difference.id} aria-labelledby="difference-title" className="relative z-10 bg-ink pb-(--section-y)">
      <div className="shell">
        <SectionHeader id="difference-title" eyebrow={difference.eyebrow} lines={[difference.headline[0], difference.headline[1]]} />

        <div className="mt-12 grid lg:mt-16 lg:grid-cols-4 lg:gap-2">
          <Reveal className="flex gap-5 lg:col-span-3 lg:col-start-2 lg:gap-7">
            <PlusGlyph className="mt-1 text-muted" />
            <p className="max-w-[44rem] type-statement">
              <span className="text-muted">{difference.copyLead}</span> {difference.copyRest}
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-2 lg:mt-16 lg:grid-cols-4">
          <Reveal y={20} className="flex flex-col gap-10 rounded-2xl border border-line p-6 lg:min-h-full">
            <p aria-hidden="true" className="font-serif text-[1.75rem] leading-none">
              {brand.name}
            </p>
            <div className="mt-auto">
              <p className="type-lead text-muted">{difference.cardCopy}</p>
              <PillLink href={difference.cta.href} block className="mt-6">
                {difference.cta.label}
              </PillLink>
            </div>
          </Reveal>

          <Reveal y={20} delay={0.08} className="lg:col-span-3">
            <ol className="flex flex-col gap-2" aria-label="What makes Aura different">
              {difference.points.map((point, i) => (
                <li
                  key={point}
                  className="flex min-h-[5.5rem] items-center justify-between gap-6 rounded-2xl border border-line px-6 py-6 lg:min-h-[7rem]"
                >
                  <span className="type-title">{point}</span>
                  <span className="type-label tabular-nums text-ember">{String(i + 1).padStart(2, "0")}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
