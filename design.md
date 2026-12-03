# Aura — Design and Motion Specification

## 1. Reference

**Primary reference:** https://sensoria.framer.website/

The reference is the layout and interaction foundation. Aura is an adaptation, not a new layout concept.

Before implementation, inspect the full reference page and record what is actually visible and interactive. Do not rely on assumptions based on a screenshot or on the written brief alone.

## 2. Design objective

Create a premium, image-led skincare website that retains Sensoria's:
- page architecture and section rhythm
- navigation composition
- hero proportions
- typography hierarchy
- asymmetrical content layouts
- image scale and cropping approach
- background and section transitions
- CTA placement
- footer composition
- observable interaction and animation patterns

Elevate the execution through more considered photography, precise spacing, strong typography, coherent art direction and disciplined motion.

## 3. Approved Aura homepage order

1. Navigation
2. Hero — Brand Introduction
3. Brand Philosophy
4. Featured Collection
5. The Aura Difference
6. Your Skincare Ritual
7. Brand Campaign
8. Customer Stories
9. Final CTA
10. Footer

Do not add separate:
- Ingredient Stories
- Journal / blog
- Newsletter
- Lead-generation form

The reference may contain sections with a different business purpose. Adapt their layout role to the approved Aura content while preserving the overall visual rhythm.

## 4. Visual direction

**Mood:** Premium editorial beauty, contemporary, tactile, expressive and restrained.

### Photography
Use a coherent visual system:
- editorial beauty portraits
- natural-looking skin texture
- premium skincare product still-life
- macro material and texture photography
- controlled studio lighting
- intentional negative space
- consistent art direction and colour treatment

Do not repeat the same image in multiple sections. Do not use random unrelated stock images. Do not use imagery with embedded text, watermarks or visibly artificial skin retouching.

### Typography
Study the reference typography first. Reproduce its scale contrast, hierarchy, line breaks and alignment as closely as possible. Choose a production-appropriate typeface with a similar character if the exact font cannot be identified or legally used.

Use a clear type system for:
- display headlines
- section headings
- body copy
- eyebrow labels
- navigation
- product information
- buttons

Avoid arbitrary font-size choices between sections.

### Colour
Extract the reference's actual colour relationships and adapt them to Aura's brand. Do not assume the palette should be beige, pink or green simply because Aura is a skincare brand.

Use a restrained palette with deliberate contrast and accessible text colours. Document the final tokens in the implementation.

### Layout
Measure and reproduce:
- maximum content width
- section padding
- column proportions
- image aspect ratios
- grid gaps
- text measure
- alignment
- section overlap
- mobile stacking order

Do not replace distinctive reference layouts with generic card grids.

## 5. Motion direction — GSAP

GSAP is mandatory and must power the main animation system.

### Required packages
- `gsap`
- `@gsap/react`

Use `ScrollTrigger`. Use `SplitText` only if available in the installed GSAP package and the project's licence permits it.

### Reference-first animation audit
For every visible reference animation, record:
- target element
- trigger (page load, viewport entry, scroll progress, hover, click)
- movement direction
- from / to state
- duration
- delay and stagger
- easing
- scrub behaviour
- pin behaviour
- repeat / loop behaviour
- mobile variation

Do not claim exact original timings if they cannot be measured. Approximate the observable result and note the approximation.

### Animation mapping

| Aura area | Motion intent | Implementation |
|---|---|---|
| Navigation | Match reference entrance and hover behaviour | GSAP timeline / CSS hover |
| Hero | Recreate observed image and typography entrance | GSAP timeline, masks, stagger |
| Philosophy | Match reference text and image reveals | ScrollTrigger |
| Featured collection | Product image / content transitions | GSAP where reference supports it; CSS for simple hover |
| Aura Difference | Match reference scroll reveals | ScrollTrigger |
| Skincare Ritual | Recreate reference step progression if applicable | Timeline / ScrollTrigger |
| Brand Campaign | Match large image and type transition | ScrollTrigger |
| Customer Stories | Match reference testimonial transition | GSAP only if interaction is present |
| Final CTA | Match reference closing reveal | ScrollTrigger |
| Footer | Match reference entrance / reveal if present | ScrollTrigger |

This table describes intended mapping, not permission to invent effects. The reference audit determines the final implementation.

### GSAP engineering rules
- Register plugins in one shared setup module.
- Use `useGSAP()` from `@gsap/react`.
- Scope animations with refs / GSAP context.
- Revert animations on unmount.
- Avoid duplicate ScrollTrigger instances.
- Avoid animating layout properties when transforms can be used.
- Avoid animating large numbers of DOM nodes simultaneously.
- Ensure pinned sections do not break document flow.
- Refresh ScrollTrigger after relevant layout or image changes when needed.
- Respect `prefers-reduced-motion`.
- Provide a non-pinned or simplified mobile version where necessary.
- Do not hijack normal scrolling.
- Do not use a smooth-scroll library unless the reference clearly requires it and the implementation remains accessible.

## 6. Next.js implementation

Use:
- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- GSAP
- `@gsap/react`

Recommended component organisation:

```text
app/
  layout.tsx
  page.tsx
  globals.css

components/
  layout/
    Navigation.tsx
    Footer.tsx
  sections/
    HeroSection.tsx
    PhilosophySection.tsx
    FeaturedCollectionSection.tsx
    AuraDifferenceSection.tsx
    SkincareRitualSection.tsx
    BrandCampaignSection.tsx
    CustomerStoriesSection.tsx
    FinalCtaSection.tsx
  products/
    ProductCard.tsx
  motion/
    GsapProvider.tsx
    useReducedMotion.ts

lib/
  gsap.ts
  site-content.ts

public/
  images/
  products/
  fonts/
```

This is a suggested structure; adjust it where a better component architecture is justified.

Use Server Components by default. Isolate client-side animation and interaction in small client components.

## 7. Responsive and accessible behaviour

- Desktop fidelity is the first visual target.
- Then adapt the same design language to tablet and mobile.
- Do not merely scale down desktop.
- Keep touch targets usable.
- Keep keyboard focus visible.
- Use semantic headings and landmarks.
- Give meaningful imagery descriptive alt text; decorative imagery should use empty alt text.
- Ensure text contrast meets WCAG AA where practical.
- Support reduced motion.
- Prevent horizontal overflow.
- Do not rely on hover as the only way to access important information.

## 8. Anti-AI-slop quality controls

Do not use:
- gratuitous gradients
- glassmorphism
- glowing borders
- random floating blobs
- decorative sparkles
- repeated rounded cards
- excessive pill buttons
- generic three-column feature grids
- random parallax
- identical fade-up animations on every section
- excessive scroll effects
- generic stock imagery
- fake reviews or product claims

Every visual element must serve the brand, content hierarchy or user task.

## 9. Quality assurance checklist

### Reference fidelity
- [ ] Full reference inspected
- [ ] Section order and rhythm mapped
- [ ] Hero proportions compared
- [ ] Typography hierarchy compared
- [ ] Image crops and compositions compared
- [ ] Background transitions compared
- [ ] Footer composition compared
- [ ] Hover and scroll behaviours compared

### GSAP
- [ ] GSAP is installed and used for primary motion
- [ ] `useGSAP()` lifecycle is correct
- [ ] ScrollTriggers are cleaned up
- [ ] No duplicate triggers
- [ ] No layout shifts caused by animation
- [ ] Reduced-motion behaviour works
- [ ] Mobile animation fallbacks work

### Product and content
- [ ] No invented products or prices
- [ ] No unsupported ingredient or clinical claims
- [ ] No fake testimonials
- [ ] Missing content clearly marked

### Responsive and accessibility
- [ ] Desktop checked
- [ ] Tablet checked
- [ ] Mobile checked
- [ ] Keyboard navigation checked
- [ ] Focus states checked
- [ ] Text contrast checked
- [ ] No horizontal overflow
- [ ] Images have appropriate alt text

## 10. Final acceptance criteria

The website is ready for review when:
1. It runs as a Next.js application.
2. All approved Aura homepage sections are implemented.
3. The layout closely follows the Sensoria reference.
4. Observable reference animation behaviours are recreated with GSAP as closely as possible.
5. Desktop, tablet and mobile layouts are usable.
6. No unsupported brand claims or fabricated reviews are presented as facts.
7. The project includes clear setup instructions and a concise animation inventory.
