import Link from "next/link";
import type { ComponentProps } from "react";

type TextLinkProps = ComponentProps<typeof Link> & { arrow?: boolean };

/** Secondary CTA: plain text with the reference's ember underline grow on hover. */
export function TextLink({ children, arrow = true, className = "", ...rest }: TextLinkProps) {
  return (
    <Link {...rest} className={`inline-flex min-h-12 items-center gap-2 type-lead ${className}`}>
      <span className="u-grow">{children}</span>
      {arrow ? (
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0">
          <path d="M3 11 11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      ) : null}
    </Link>
  );
}
