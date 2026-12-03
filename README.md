# Aura — homepage (Next.js + GSAP)

The Aura skincare homepage. It is built with Next.js App Router, React, TypeScript, Tailwind CSS and GSAP. Its layout and motion follow the reference site https://sensoria.framer.website/, adapted to Aura's approved copy in `content.md`.

| Document | Purpose |
|---|---|
| `CLAUDE.md`, `design.md`, `content.md` | The original brief: instructions, design requirements and approved copy |
| `reference-audit.md` | Section-by-section audit of the reference, with observed animations A1–A18 and H1–H5 |
| `aura-mapping.md` | How each reference section maps to Aura content, and what was dropped |
| `ASSETS.md` | Image sources, licences and replacement guidance |

## Setup and run

You need Node.js 20.9 or later. It was tested on Node 26.

```bash
npm install
npm run dev        # http://localhost:3000 (Turbopack dev server)
npm run build      # production build
npm start          # serve the production build
npm run lint       # ESLint
npx tsc --noEmit   # type-check
```

`next.config.ts` enables `cacheComponents` and `partialPrefetching`. Every page, including the three product pages, is prerendered as static HTML.

## Project structure

```
app/
  layout.tsx            fonts, metadata, pre-paint motion script, nav + footer
  page.tsx              homepage section order
  shop/                 collection grid + shop/[slug] product pages
  about/ contact/ faqs/ cart/            inner pages
  shipping-returns/ privacy/ terms/      policy pages (shared PolicyDocument layout)
  not-found.tsx         styled 404
  globals.css           design tokens (@theme), type scale, grain, button roll, underline
components/
  layout/               Navigation, Footer, Preloader, CurrentYear
  sections/             one component per homepage section + SectionHeader
  motion/               GSAP client wrappers (HeroMotion, CampaignMotion, RevealWords, Reveal, Marquee)
  products/ProductCard  product card (homepage, shop, product pages)
  pages/                PageHeader, PolicyDocument, FaqList, SampleNotice
  ui/                   PillLink, TextLink, SectionLabel / PlusGlyph / PlaceholderTag
lib/
  site-content.ts       homepage copy, navigation, sample product catalogue
  pages-content.ts      inner-page copy (about, contact, FAQs, policies, cart)
  images.ts             image registry: path, intrinsic size, alt text
  gsap.ts               single GSAP setup module (plugins registered once, media queries)
  intro.ts              preloader → hero hand-off
public/images/          15 optimised JPGs (see ASSETS.md)
```

Sections are server components. Only the motion wrappers, the navigation, the preloader and the year label are client components.

## Implemented sections

| # | Aura section (content.md) | Reference composition used |
|---|---|---|
| 0 | Preloader | "Finish" preloader: ember serif wordmark on a grain panel. It runs once per browser session. |
| — | Navigation | Fixed transparent bar with serif logo, cart and two-line menu button. The dropdown panel holds large links, a CTA, help and legal links. The bar turns solid ink once the page scrolls. |
| 1 | Hero | Full-bleed portrait, indented paragraph with eyebrow and CTAs, sub-headline over an image-filled "AURA" wordmark, and a vertical tick label. |
| 2 | Philosophy | Analysis: label + 2-line headline, wide rounded image, "+" statement. |
| 3 | Featured Collection | About Us cards: three bordered product cards (sample catalogue). |
| 4 | The Aura Difference | Founder statement + FAQ rows: brand card and three numbered rows. These are static, with no accordion. |
| 5 | Skincare Ritual | How it Works: image column and three numbered step cards. |
| 6 | Brand Campaign | Concept: ember band with a sticky centred stage. Five images rise through it with a 3D tilt. |
| 7 | Customer Stories | Results: brand card, attribution card, quote (clearly marked sample), and an image. |
| 8 | Final CTA | Get Started: marquee strip, "Find your Aura." headline, image and CTA. There is no form. |
| — | Footer | Darkened full-bleed image, serif logo, description, link groups and a legal bar. There is no newsletter. |

Per the brief, no Ingredient Stories, Journal, Newsletter, Pricing or lead-form sections were added.

## GSAP animation inventory

GSAP 3.15 with ScrollTrigger and SplitText (bundled in the `gsap` package under its standard no-charge licence) plus `@gsap/react` (`useGSAP`).
- Plugins are registered once, in `lib/gsap.ts`.
- Every animation is scoped to a component ref and reverted on unmount.
- Motion is set up inside `gsap.matchMedia()` so it reacts to `prefers-reduced-motion` and breakpoint changes.

The IDs in the Ref column refer to `reference-audit.md`.

| Ref | Where | Trigger | Behaviour |
|---|---|---|---|
| A1 | `Preloader` | Load | SplitText chars arrive from `xPercent -60, yPercent 110, rotate -32, blur(10px), opacity 0` (0.75s, 0.05s stagger, expo.out). |
| A2 | `Preloader` | After a 0.45s hold | Panel `yPercent -100` (0.95s, power3.inOut). The logo rises and fades with it, the scroll lock is released, and the preloader is then skipped for the rest of the session. |
| A3 | `HeroMotion` | Intro release | Image `scale 1.5 → 1` (1.6s, expo.out). |
| A4 | `HeroMotion` | Intro release | Sub-headline and wordmark `y -40 → 0`, fade in (1.1s). |
| A5 | `HeroMotion` | Intro release +0.3s | Paragraph block and tick label `y -40 → 0`, fade in (staggered). |
| A6 | `HeroMotion` | Scroll, scrubbed | Hero content `y` = 20% of the hero height while it leaves the viewport. |
| A7 | `Navigation` | Scroll direction, ≥810px only | Down: bar `y -40, opacity 0`. Up: returns. Uses `quickTo` at 0.3–0.35s and is never applied while the menu is open. |
| A8 | `Navigation` | Menu button | Panel `clip-path` reveal (0.6s, power3.inOut), then items rise 24px with a 0.05s stagger. Closes by reversing at 1.6× speed. |
| A9 | `RevealWords` (all section headlines) | Element top at 92% of viewport, once | SplitText words `y 10, opacity 0 → 0, 1` (0.8s, 0.07s stagger). |
| A10/A11 | `Reveal` (statements, cards, image groups) | Element top at 94% of viewport, once | `y 20–50, opacity 0 → 0, 1` (0.8s, power3.out). |
| A12 | `Reveal x={-40}` (Stories image) | Viewport entry, once | `x -40, opacity 0 → 0, 1`. |
| A15 | `CampaignMotion` | Scroll, scrubbed (0.8s smoothing) | Stage content `scale 0.2 → 1, opacity 0 → 1` from "top 55%" to "top top". |
| A16 | `CampaignMotion` | Scroll, scrubbed (0.6s smoothing) | Each image `rotateX 12° → 0` with 1200px perspective, origin at the bottom, while it rises. |
| A17 | `Marquee` | Time; plays only while on screen | Two copies of the track loop at `xPercent -50` at 40px/s, paused while off screen. |

The following are CSS rather than GSAP, as the brief allows for hover states and decorative loops:
- **A18:** film grain. A `steps()` keyframe on a noise layer, frozen under reduced motion.
- **H1:** pill label roll with blur.
- **H2:** underline grow.
- The menu-icon morph.

The following reference items were intentionally not used:
- A13 (auto-scrolling card strip)
- A14 (video play ring)
- H3 (FAQ accordion)
- H4 (pricing toggle)
- H5 (before/after slider)

`aura-mapping.md` gives the reasons.

### Reduced motion and resilience

- An inline script runs before first paint and adds `html.motion` only when reduced motion is **not** requested. Hidden "pre-states" (the hero offsets and the preloader) apply only under that class. With reduced motion, everything renders in its final state, there is no preloader, the grain is static and the menu opens instantly.
- If JavaScript fails, CSS fallbacks reveal the hero after 6s and remove the preloader after 8s.
- Scroll reveals only animate `opacity` and transforms; `visibility` is never touched. Content therefore stays readable to assistive tech and in-page search.
- The Campaign stage uses CSS `position: sticky` rather than a GSAP pin, so it behaves the same on touch devices. On mobile the image positions switch to a separate set tuned for narrow screens.

## QA performed

The production build was checked in headless Chrome at 1440×900, 834×1112 and 390×844, and with reduced motion:
- No console errors or failed requests.
- No horizontal overflow at any width.
- `tsc`, `eslint` and `next build` all pass.

Interaction checks:
- Preloader frame sequence, scroll lock released, and the preloader skipped on reload.
- Tab order begins with the skip link.
- The menu opens from the keyboard, focus moves to the first link, Escape closes it and returns focus to the button, and the panel is `inert` while closed.
- Hover roll and nav hide/show.
- The solid nav background appears only after scrolling.
- The marquee pauses while off screen.
- Every inner page returns 200; unknown pages and unknown product slugs return 404.

## Sample content — replace before launch

Every page is populated with **dummy content** so the site can be reviewed end to end. Wherever it stands in for facts only Aura can supply, the page shows a small "Sample" mark or note. Edit it in `lib/site-content.ts` and `lib/pages-content.ts`.

| Where | Sample content to replace |
|---|---|
| Products (homepage, `/shop`, `/shop/*`, cart, ritual steps) | Names (Aura Gel Cleanser, Aura Daily Serum, Aura Soft Cream), prices, sizes, descriptions, how-to-use text, product photography |
| Product pages → Ingredients | Shows "The full ingredient list (INCI) will be published here". Real ingredient lists were deliberately **not** invented. |
| Customer Stories | The quote from "Maya R." is a dummy review, marked "Sample review" |
| Cart | Two sample items; the count shows 2 in the nav; checkout is disabled |
| Contact | example.com emails, a 555 phone number, a fictional studio address, opening hours |
| Footer → Social | Links to the Instagram, Pinterest and TikTok home pages, not Aura accounts |
| FAQs, Shipping and Returns | Delivery times, costs, the free-shipping threshold and the 30-day return window are invented |
| Privacy Policy, Terms and Conditions | Generic layout text, **not legal advice**; Aura's legal advisers must supply the real policies |
| About | Brand story expanded from `content.md` |
| Photography | Aura-owned imagery to replace the stock photos (see `ASSETS.md`) |
| Metadata | Final SEO description and a social share image (`app/opengraph-image`) |

The sample copy avoids clinical, efficacy, ingredient, certification and sustainability claims.

## Known limitations compared with the reference

- **Timings are measured, not copied.** Framer's source and exact animation parameters are not accessible. Durations, easings and offsets were estimated from screencast frames and computed styles, so treat them as close approximations.
- **The preloader's letter path is approximated** (offset, rotation and blur). The exact arc in the reference could not be extracted.
- **Font.** Sensoria uses Inter Display. Aura uses Inter with optical sizing (`opsz` axis), which renders display sizes in the Display cut. Instrument Serif is used for the logo, as in the reference.
- **Removed reference elements:** Pricing, the FAQ accordion, the stats, the before/after slider, the lead form and the newsletter. The brief excludes some of these, and others would require unsupported claims. Their layout roles were reassigned (see `aura-mapping.md`).
- **The preloader runs once per browser session.** The reference shows it on every hard load. Whether it skips on repeat visits could not be confirmed, and once per session was chosen to avoid repeated friction.
- **Tablet layout (810–1199px)** was inferred from Framer's standard breakpoints, because the reference was not captured at that width.
- **Cart and shop are not functional.** The shop, product and cart pages are static with sample data; "Add to cart" links to the sample cart and checkout is disabled until commerce is integrated.
- **The menu is a disclosure panel, not a modal.** Focus is not trapped. Escape, the button and clicking outside all close it.
