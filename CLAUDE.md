# Claude Code Instructions — Aura

You are implementing a production-quality website for **Aura**, a premium skincare brand.

## Mandatory first steps
1. Read `design.md` and `content.md` completely.
2. Inspect the reference website: https://sensoria.framer.website/
3. Browse the full reference page at desktop and mobile sizes where possible.
4. Record its actual section order, section compositions, spacing, typography hierarchy, image treatment, navigation behaviour, hover states and observable animations.
5. Create a concise implementation plan before coding.
6. Do not start by inventing a generic skincare template.

## Reference fidelity
Sensoria is the primary layout and motion reference. Reproduce its observable layout architecture and interaction patterns as closely as practical, adapting the content to Aura.

Do not claim to have copied the original Framer source or exact animation parameters. Those are not necessarily accessible. Instead, inspect and reproduce the visible behaviour: trigger points, direction, sequencing, duration, easing, stagger, pinning, scrubbing, masking and transitions.

Preserve the reference's overall section rhythm and composition. If a reference section has no equivalent in Aura's approved homepage, adapt its layout role to the closest approved Aura content rather than adding an unrelated section.

Do not add separate Ingredient Stories, Journal, Newsletter, blog listing or lead-generation form sections.

## Required stack
- Next.js using App Router
- React
- TypeScript
- Tailwind CSS
- GSAP
- `@gsap/react`
- GSAP `ScrollTrigger`
- `SplitText` only if available in the installed GSAP package and licence

Use Next.js conventions and server components by default. Add `"use client"` only to components that require browser interaction or GSAP.

## GSAP requirements
- GSAP is the primary animation engine.
- Use `useGSAP()` from `@gsap/react` for React lifecycle integration.
- Register plugins once in a dedicated GSAP setup module.
- Scope animations to component refs or GSAP contexts.
- Clean up animations and ScrollTriggers correctly.
- Avoid duplicate triggers during route changes or hot reload.
- Recreate only animations observed in the reference; do not add motion for decoration.
- Use transforms and opacity where possible.
- Respect `prefers-reduced-motion`.
- Provide mobile-safe alternatives for pinned or horizontal sections.
- Do not use Framer Motion or another animation library as a replacement for GSAP.
- CSS transitions are acceptable for simple hover and focus states.

## Engineering quality
- Build reusable, clearly named components.
- Keep content data separate from presentation where practical.
- Use semantic HTML and accessible controls.
- Ensure keyboard navigation and visible focus states.
- Provide descriptive image alt text.
- Prevent layout shifts by reserving image dimensions / aspect ratios.
- Optimise images and avoid shipping unnecessarily large assets.
- Ensure no horizontal overflow at mobile widths.
- Keep components maintainable; do not put the whole site in one giant component.
- Use `next/image` where suitable.
- Do not use arbitrary external image URLs that are likely to break. Organise selected assets in `public/` and document asset sources/licensing.

## Brand and content integrity
Use the approved copy in `content.md` as the source of truth. Copy can be polished for clarity but must not introduce unsupported product facts.

Do not invent:
- Product names, SKUs or prices
- Ingredients or ingredient concentrations
- Clinical, dermatological or medical claims
- Efficacy percentages or timelines
- Customer names, ratings or testimonials
- Certifications, sustainability claims or awards
- Company address, email or social accounts

Where information is missing, use clearly labelled content placeholders and explain what the owner must provide.

## Design quality bar
Avoid generic AI-generated design patterns:
- no gratuitous gradients, glows, glassmorphism or floating blobs
- no repetitive rounded-card grids
- no excessive pill-shaped UI
- no random parallax
- no animation on every element
- no generic dashboard styling
- no stock-photo repetition

Use the reference's distinctive composition, art-directed skincare photography, deliberate whitespace, strong typography and restrained motion.

## Required workflow
### Phase 1 — Audit
Inspect Sensoria and create `reference-audit.md` documenting:
- section-by-section composition
- desktop and mobile differences
- observed interactions
- animation behaviour and likely GSAP equivalents
- elements that cannot be verified

### Phase 2 — Mapping
Create `aura-mapping.md` mapping each reference section to Aura's approved homepage content. Do not add sections outside `content.md`.

### Phase 3 — Build
Implement the complete homepage in Next.js App Router with reusable components and GSAP.

### Phase 4 — QA
Run the project and inspect it at desktop, tablet and mobile widths. Fix:
- layout mismatches
- typography and spacing inconsistencies
- broken assets
- animation lifecycle issues
- console errors
- accessibility issues
- mobile overflow
- reduced-motion behaviour

### Phase 5 — Handoff
Provide:
- setup and run instructions
- list of implemented sections
- GSAP animation inventory
- asset list and any licensing notes
- remaining placeholders / content needed from Aura
- known limitations versus the reference

Do not stop after producing a static mockup. Deliver a working Next.js implementation.
