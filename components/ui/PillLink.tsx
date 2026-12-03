import Link from "next/link";
import type { ComponentProps } from "react";

type PillLinkProps = Omit<ComponentProps<typeof Link>, "children"> & {
  children: string;
  /** "light" = white pill on dark/ember (reference default); "ink" = dark pill on light grounds */
  tone?: "light" | "ink";
  block?: boolean;
};

/**
 * The reference's pill button (18px label, white fill, ink text) with its
 * hover text-roll: label rolls up with motion blur, duplicate rolls in.
 */
export function PillLink({ children, tone = "light", block = false, className = "", ...rest }: PillLinkProps) {
  const toneClass = tone === "light" ? "bg-bone text-ink" : "bg-ink text-bone";
  return (
    <Link
      {...rest}
      className={`roll-host inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 type-lead transition-colors duration-300 ${toneClass} ${block ? "w-full" : ""} ${className}`}
    >
      <span className="roll">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </Link>
  );
}
