# Sensoria Reference Audit

**Reference:** https://sensoria.framer.website/
**Audited:** 2 Dec 2026. Headless Chrome (Playwright) at 1440×900 (desktop) and 390×844 (mobile).
**Method:** viewport screenshots through the full page, DOM and computed-style probes, rAF-sampled transform/opacity traces during load, and a scroll trace. At each scroll step the trace read every animated node twice, at +60 ms and at +1.1 s. That separates **time-based, triggered** tweens from **scroll-scrubbed** values. Numbers marked "≈" are inferred from samples. They are not the original Framer parameters, which are not accessible.

---

## 1. Global system

| Token | Observed |
|---|---|
| Page background | `#111111` (rgb 17,17,17) |
| Primary text | `#FFFFFF`; secondary lines use `rgba(255,255,255,0.8)`; muted copy ≈ 60–70% white |
| Accent | Hot pink `#F5699C`, used for bracket labels `[About Us]`, step numbers, the bracketed headline accent `[IN 7 DAYS]`, and one full-bleed section |
| Ink on light | `#0A0A0A` (button labels) |
| Borders | 1px hairline ≈ `rgba(255,255,255,0.08)` around cards; card radius 16px; media radius 16–24px |
| Texture | Animated film grain overlay (noise PNG, opacity 0.02–0.05, jittered `translate` in steps) on dark and pink sections |
| Display font | **Inter Display** 500/600/700, uppercase headlines, very tight tracking (−0.04em to −0.05em), line-height 1.0 |
| Logo font | **Instrument Serif** 400 (wordmark "Sensoria" in nav 28px, preloader 50px pink, footer 62px) |
| Body | Inter Display 500, 18px/1.2, tracking −0.04em; small 16px/1.3 |

### Type scale (desktop 1440)
| Role | Size / LH / tracking / weight |
|---|---|
| Hero wordmark | 190 / 190 / −7.6px / 700, uppercase, **image-filled letters** (`background-clip:text`) |
| Concept display | 144 / 128 / −7.2px / 600 |
| Section headline | 80 / 80 / −3.2px / 500, uppercase, 2 lines: line 1 white, line 2 white 80% |
| Stats | 64 / normal / −4.48px / 500 |
| Hero sub-headline | 32 / 38.4 / −0.64px / 500 |
| Statement / quote | 28 / 36.4 / −0.56px / 500, two-tone (muted lead-in + white) |
| Card title | 24 / 31.2 / −0.96px / 500 |
| Body lead | 18–20 / 1.2–1.3 / −0.72px / 500 |
| Label | 16 / 20.8 / −0.5px / 500, accent colour, in square brackets |

### Grid
- Content width **1240px** (gutter 100px at 1440). The hero and footer bottom bar use 40–60px gutters.
- A 4-column module of **304px** columns with **8px** gaps. The bracket label sits in column 1 and headlines start at column 2 (x = 412). Image + card layouts use 304 + 2×460 or 304 + 3×304.
- Section vertical rhythm ≈ 200px top padding on desktop and ≈ 48–64px on mobile.

---

## 2. Section-by-section composition (desktop, top → bottom; page height ≈ 12,570px)

| # | Framer name | Composition |
|---|---|---|
| 0 | **Preloader ("Finish")** | Fixed full-screen `#111` panel with grain. The pink serif wordmark's letters sweep in along an arc (rotate + blur → sharp), hold, then the panel wipes **upward** off-screen and reveals the hero. |
| 1 | **Nav** | Fixed, transparent, 76px tall. Serif logo top-left (36px inset); two-line hamburger (lines of unequal length) top-right. No visible link row. The menu opens a **top dropdown panel** (`#111`): large 32px links stacked left, a pill CTA right, a hairline divider, then "Need Support?" + email left and legal links right. The rest of the hero remains visible below the panel. |
| 2 | **Hero** (100vh) | Full-bleed art-directed portrait (motion-blurred colour). Bottom-left is a 32px sub-headline above a **190px image-filled uppercase wordmark**. Mid-left is a 20px paragraph (≈340px measure, first line indented). Right edge has a vertical "© 2026 · 18'" label with a tick ruler. No CTA in the hero. |
| 3 | **About Us** | Pink `[About Us]` label in column 1. A 2-line 80px headline starts at column 2 (line 2 at 80% white). A "+" glyph sits beside an 18px subtitle. Below are **3 bordered cards**, each with icon + title, a 24px description, and a visual at the bottom: an auto-scrolling image strip, a chat UI, and a bar chart. |
| 4 | **Analysis** | Label + a one-word 80px headline. Then a **full-width (1240) rounded media card** (video poster) with a white circular play button that has a looping pulse ring. Below is a 4-column row: three 64px stats and a "+" two-tone paragraph. |
| 5 | **Concept** (≈3.3× viewport tall) | **Full-bleed pink** with grain. A sticky 100vh stage holds a centred `[Concept]` label, a 144px two-line headline, and a white pill CTA. **Five rounded portrait images (≈350–410px)** scroll up through the stage in a staggered left/centre/right pattern, passing in front of the sticky type. White "+" glyphs mark the corners. |
| 6 | **How it Works** | Label + 2-tone headline. A tall image (304×406) sits in column 1, with a **2×2 grid of bordered step cards** (pink "01–04", 24px title, 16px copy). A white pill CTA is aligned to column 2 below. |
| 7 | **Results** | Headline with a pink bracketed accent (`VISIBLE [IN 7 DAYS]`). Three blocks follow: a brand card (serif logo, title, small quote, full-width pill button), a testimonial card (avatar, name, role, 28px two-tone quote, metric), and a **draggable before/after image comparison** with "Before"/"After" chips and a round handle. |
| 8 | **Pricing** + founder quote | 2-tone headline and a segmented Monthly/Yearly toggle. Below are an image card with an email plus two plan cards (price, copy, dashed divider, "+" feature list, full-width pill). Then a "Sensoria Team" label and a 28px two-tone statement with a "+" glyph, followed by an avatar and name. |
| 9 | **FAQ** | 2-tone headline. Column 1 holds a "Talk to us" card (icon, title, copy, pill CTA). Columns 2–4 hold **5 bordered accordion rows** with "+" icons, and the first row is open. |
| 10 | **Get Started** | A **pink marquee strip** of uppercase phrases separated by "•". Then a left-aligned 80px 2-tone headline (gutter 60). An image (308×552) sits on the left, and on the right a "+" lead-in plus an underlined-field form (Name, Email, Routine) with a pill submit and a privacy line. |
| 11 | **Footer** | **Full-bleed dark, desaturated version of the hero image.** Left: 62px serif logo, a 54px hairline, an 18px indented description, and "Get in touch" above a 32px email. Right: newsletter field with an arrow, and Navigation and Social columns with 20px links. Bottom bar (`#111`): © line, creator credit, and legal links. |

---

## 3. Desktop vs mobile (390px)
- **Nav:** always visible on mobile. It does not hide on scroll-down; the hide/show behaviour is desktop/tablet only. Logo + hamburger are retained.
- **Hero:** a portrait crop of the same image. The paragraph moves to the lower third and the wordmark is cropped and scaled (≈64px).
- **Headlines:** scale to ≈28–32px and wrap to 3 lines. The label moves above the headline in a single column.
- **Cards and grids:** stack to one column; the 2×2 step grid becomes a vertical list. The image is placed above the steps.
- **Concept:** the sticky stage is kept, with a smaller headline (≈40px). Images are smaller (≈120–140px) and fewer appear at once.
- **Results:** the cards stack, and the before/after comparison runs full width.
- **Footer:** single column. Logo, description, email, newsletter, then the two link columns side by side, then the bottom bar.
- No horizontal-scroll or pinned-horizontal sections exist at any size.

---

## 4. Observed interactions & animation (with GSAP equivalents)

| # | Target | Trigger | From → to | Timing / easing (≈) | GSAP equivalent |
|---|---|---|---|---|---|
| A1 | Preloader logo letters | Load | Each char: offset along an arc, rotated, `blur(≈8px)`, opacity 0 → in place, sharp | ≈0.5s total, ≈30ms stagger, soft ease-out | `SplitText` chars + `gsap.from` stagger |
| A2 | Preloader panel | Load, after ≈0.6s hold | `translateY(0)` → `-100%`; logo travels up with it | ≈0.6s, ease-in-out | timeline `yPercent:-100`, `power3.inOut` |
| A3 | Hero image | Same moment as A2 | `scale(1.5)` → `scale(1)` | ≈1.2–1.5s, strong ease-out (spring-like tail) | `fromTo scale`, `expo.out` |
| A4 | Hero sub-headline + wordmark | With A3 | `y:-40px, opacity 0` → `0, 1` (they drop **down**) | ≈1.0s ease-out | `from y:-40` |
| A5 | Hero paragraph | +≈0.3s | same as A4 | ≈1.0s | staggered position in timeline |
| A6 | Hero content | **Scroll (scrubbed)** | `translateY = scrollY × 0.2` while the hero leaves (parallax-lag, next section slides over) | linear | `ScrollTrigger scrub` on `y` |
| A7 | Nav | Scroll direction (desktop/tablet) | down: `y:-40, opacity 0`; up: back to `0, 1` | ≈0.3s ease-out | `ScrollTrigger.onUpdate` + direction |
| A8 | Menu panel | Click | Panel expands from the nav bar; links appear | ≈0.4–0.5s | timeline (clip-path + stagger) |
| A9 | Section headline **words** | Viewport entry (≈ when element top enters the bottom of the viewport) | each word `y:10px, opacity 0` → `0, 1` | ≈0.6–0.8s ease-out, word stagger ≈0.05–0.1s | `SplitText` words, `ScrollTrigger once` |
| A10 | Subtitles / body blocks | Viewport entry | `y:20–50px, opacity 0` → `0, 1` | ≈0.6–0.8s ease-out | `ScrollTrigger` batch |
| A11 | Card groups / FAQ / results cards | Viewport entry | `opacity 0` → 1 (some with `y:50`) | ≈0.6s | same |
| A12 | Before/after image | Viewport entry | `x:-40, opacity 0` → `0, 1` | ≈0.8s | `from x:-40` |
| A13 | About card 1 image strip | Time (loop) | continuous horizontal translate | linear loop | `gsap.to xPercent repeat:-1` |
| A14 | Play-button ring | Time (loop) | `scale 1 → 1.8, opacity 0.3 → 0` | ≈2s, repeat | `repeat:-1` |
| A15 | Concept content (label + headline + CTA) | **Scroll (scrubbed, smoothed)** as the pink section enters | `scale ≈0 → 1`, `opacity 0 → 1` | linear over ≈1 viewport, with inertia/lag | `scrub: 0.6` |
| A16 | Concept images | **Scroll (scrubbed, smoothed)** while they rise through the sticky stage | `perspective(1200px) rotateX(12deg)` → `rotateX(0)` | linear over ≈1.4 viewports | `scrub` per image; CSS `position: sticky` for the stage |
| A17 | Marquee strip | Time (loop) | continuous leftward translate (≈30px/s) | linear | `xPercent:-50 repeat:-1` |
| A18 | Film grain | Time (loop) | random `translate` jumps of the noise layer | stepped (≈8–10 fps) | CSS `steps()` keyframes (decorative texture; not GSAP) |
| H1 | Pill buttons | Hover | label rolls **up** with motion blur; a duplicate rolls in from below | ≈0.4s | CSS transition (permitted for hover) |
| H2 | Footer / menu links | Hover | 2px accent underline grows left → right | ≈0.4s | CSS `scaleX` |
| H3 | FAQ rows | Click | accordion expands; "+" icon | ≈0.3s | not needed for Aura (see mapping) |
| H4 | Pricing toggle | Click | white pill slides between options | — | not used (no pricing content) |
| H5 | Before/after | Drag | split position follows the pointer | — | not used (would imply efficacy claims) |

**Not animated (verified):** step cards in How it Works, the footer (normal flow with no reveal or parallax), and the footer bottom bar.

---

## 5. Elements that could not be fully verified
- **Exact easing curves and durations.** Framer uses spring physics for several tweens. Values above are fitted from samples taken at roughly 16–20ms.
- **Preloader timing on a warm cache.** The preloader runs on every hard load in headless mode. Whether Framer skips it on repeat visits could not be confirmed.
- **Precise preloader letter path.** The screencast (≈30fps) shows letters arcing in with rotation and blur, but the exact path and per-letter values were not extractable.
- **Video content** in the Analysis card. Only the poster and play button were inspected; playback was not tested.
- **Menu close transition** and the morph of the hamburger into an "X". The open state and the "X" icon were captured, but the in-between frames were not.
- **Tablet breakpoint (810–1199px).** It was inferred from Framer's standard breakpoints and was not screenshotted separately.
- **Grain overlay frame rate.** Approximate only.
- Template badges ("Made in Framer", "Sensoria Template") are platform chrome. They are not part of the design and are ignored.
