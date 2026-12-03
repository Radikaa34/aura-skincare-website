import type { ReactNode } from "react";
import { RevealWords } from "@/components/motion/RevealWords";
import { PlusGlyph, SectionLabel } from "@/components/ui/Marks";

type PageHeaderProps = {
  id: string;
  eyebrow: string;
  title: readonly [string, string];
  intro?: string;
  children?: ReactNode;
};

/**
 * Inner-page opener using the homepage header rhythm: bracket label in
 * column 1, two-tone uppercase h1 from column 2, "+" intro below it.
 * Top padding clears the fixed nav.
 */
export function PageHeader({ id, eyebrow, title, intro, children }: PageHeaderProps) {
  return (
    <header className="shell pb-16 pt-[calc(var(--nav-h)+clamp(4rem,9vw,8rem))] lg:pb-24">
      <div className="grid gap-5 lg:grid-cols-4 lg:gap-2">
        <SectionLabel className="lg:pt-[0.6em]">{eyebrow}</SectionLabel>
        <RevealWords
          as="h1"
          id={id}
          className="type-headline lg:col-span-3"
          lines={[{ text: title[0] }, { text: title[1], className: "text-bone-80" }]}
        />
      </div>
      {intro || children ? (
        <div className="mt-10 grid lg:mt-14 lg:grid-cols-4 lg:gap-2">
          <div className="flex gap-5 lg:col-span-2 lg:col-start-2 lg:gap-7">
            {intro ? <PlusGlyph className="mt-0.5 text-muted" /> : null}
            <div>
              {intro ? <p className="max-w-[30rem] type-lead">{intro}</p> : null}
              {children}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
