import type { ReactNode } from "react";
import { RevealWords } from "@/components/motion/RevealWords";
import { SectionLabel } from "@/components/ui/Marks";

type SectionHeaderProps = {
  id: string;
  eyebrow: string;
  /** Line 1 renders full-strength, line 2 at 80% (reference two-tone headline). */
  lines: [ReactNode, ReactNode];
  secondLineClassName?: string;
};

/**
 * Reference header rhythm: bracket label in grid column 1, uppercase
 * two-line headline starting at column 2 (4 × 304px columns, 8px gaps).
 * Stacks (label above headline) below 1024px.
 */
export function SectionHeader({ id, eyebrow, lines, secondLineClassName = "text-bone-80" }: SectionHeaderProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-4 lg:gap-2">
      <SectionLabel className="lg:pt-[0.6em]">{eyebrow}</SectionLabel>
      <RevealWords
        id={id}
        className="type-headline lg:col-span-3"
        lines={[{ text: lines[0] }, { text: lines[1], className: secondLineClassName }]}
      />
    </div>
  );
}

