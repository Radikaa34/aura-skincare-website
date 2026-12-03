/** Reference-derived typographic marks. */

/** Accent bracket label, e.g. "[Our Philosophy]" (ref 16px/500 accent). */
export function SectionLabel({ children, className = "" }: { children: string; className?: string }) {
  return <p className={`type-label text-ember ${className}`}>[{children}]</p>;
}

/** Thin "+" glyph that precedes lead-in paragraphs (ref 24px, 1px stroke). */
export function PlusGlyph({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" className={`shrink-0 ${className}`}>
      <path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/** Small visible marker for dummy content that Aura must replace before launch. */
export function SampleTag({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span className={`inline-block font-mono text-[0.6875rem] uppercase tracking-[0.08em] ${className}`}>{children}</span>
  );
}
