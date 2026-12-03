import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/pages/PageHeader";
import { SampleNotice } from "@/components/pages/SampleNotice";
import { PillLink } from "@/components/ui/PillLink";
import { PlusGlyph, SectionLabel } from "@/components/ui/Marks";
import { images } from "@/lib/images";
import { aboutPage } from "@/lib/pages-content";

export const metadata: Metadata = { title: "About Aura", description: aboutPage.intro };

export default function AboutPage() {
  const hero = images[aboutPage.image];
  const closing = images[aboutPage.closing.image];
  const { story, values } = aboutPage;

  return (
    <>
      <PageHeader id="about-title" eyebrow={aboutPage.eyebrow} title={aboutPage.title} intro={aboutPage.intro} />

      <div className="shell">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[16/10] lg:aspect-[1240/640]">
          <Image src={hero.src} alt={hero.alt} fill preload sizes="(min-width: 1440px) 1240px, 92vw" className="object-cover object-[50%_35%]" />
        </div>
      </div>

      <section aria-labelledby="story-title" className="shell grid gap-6 py-(--section-y) lg:grid-cols-4 lg:gap-2">
        <h2 id="story-title">
          <SectionLabel>{story.eyebrow}</SectionLabel>
        </h2>
        <Reveal y={20} className="flex flex-col gap-8 lg:col-span-2 lg:col-start-2">
          <p className="type-statement">{story.lead}</p>
          {story.body.map((text) => (
            <p key={text} className="max-w-[34rem] type-lead text-bone-80">
              {text}
            </p>
          ))}
        </Reveal>
      </section>

      <section aria-labelledby="values-title" className="shell pb-(--section-y)">
        <div className="grid gap-6 lg:grid-cols-4 lg:gap-2">
          <h2 id="values-title">
            <SectionLabel>{values.eyebrow}</SectionLabel>
          </h2>
          <ol className="grid gap-2 md:grid-cols-3 lg:col-span-3">
            {values.items.map((item, i) => (
              <li key={item.title} className="flex min-h-[15rem] flex-col rounded-2xl border border-line p-6">
                <span className="type-lead text-ember" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-auto pt-10 type-title">{item.title}</h3>
                <p className="mt-2 type-body text-muted">{item.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="closing-title" className="shell grid gap-10 pb-(--section-y) md:grid-cols-2 lg:grid-cols-4 lg:gap-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl lg:col-start-2">
          <Image src={closing.src} alt={closing.alt} fill sizes="(min-width: 1024px) 304px, (min-width: 768px) 46vw, 92vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-end gap-6 lg:col-span-2 lg:pl-6">
          <h2 id="closing-title" className="type-headline">
            {aboutPage.closing.statement}
          </h2>
          <div className="flex gap-5">
            <PlusGlyph className="mt-0.5 text-muted" />
            <p className="max-w-[24rem] type-lead">{aboutPage.closing.copy}</p>
          </div>
          <PillLink href={aboutPage.closing.cta.href} className="self-start">
            {aboutPage.closing.cta.label}
          </PillLink>
        </div>
      </section>

      <SampleNotice>Sample brand story: expanded from content.md for layout. Replace with Aura&apos;s approved About copy.</SampleNotice>
    </>
  );
}
