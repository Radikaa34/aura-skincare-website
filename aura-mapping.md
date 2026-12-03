# Aura ↔ Sensoria Section Mapping

Aura's approved order (from `content.md`) is fixed. Each Aura section takes the layout role of the reference section whose **composition** best fits its content, so the reference's dark → dark → full-bleed accent → dark → closing rhythm survives. No sections have been added beyond `content.md`.

| Aura section (approved order) | Reference composition used | Why this pairing | Adaptations |
|---|---|---|---|
| **Preloader** (brand moment, not a content section) | Preloader A1–A2 | Part of the reference's load sequence | Serif "Aura" wordmark, letters arc in, panel wipes upward. Runs once per session and is skipped for reduced motion. |
| **01 Navigation** | Nav + dropdown menu (A7, A8) | Direct | Logo + menu button as in the reference. **Cart** is added as a small text control beside the menu button because shopping needs it. The menu panel lists Shop / Our Philosophy / About Aura and an "Explore the collection" pill. The panel's support/legal row uses footer placeholders. |
| **02 Hero** | Hero (A3–A6) | Direct | Full-bleed portrait. Huge image-filled **AURA** wordmark bottom-left. The sub-headline slot holds the H1 "Skincare, elevated." The mid-left indented paragraph slot holds the eyebrow label + supporting copy, with **primary and secondary CTAs added beneath** (required by content). The vertical "© year" tick label on the right is kept. |
| **03 Brand Philosophy** | **Analysis** (label + headline + full-width rounded media + lower row) | An image-led, asymmetric statement section | The wide media card shows an editorial image (no video, so **no play button or pulse ring**). Stats are not invented: the lower row holds the body copy as a 28px two-tone statement plus a "+" glyph and the CTA "Discover our philosophy". |
| **04 Featured Collection** | **About Us** (label + 2-tone headline + "+" subtitle + three bordered cards) | Three bordered cards with a visual at the bottom map cleanly onto product cards | Product cards show category, name, description, price and a "View product" link, all as **clearly marked placeholders** driven by `lib/site-content.ts`. The image sits at the bottom like the reference cards. "Shop all" pill sits below. The reference's chat and chart UIs are not reproduced (there is no equivalent content). |
| **05 The Aura Difference** | **Founder statement + FAQ** (column-1 card with CTA, columns 2–4 bordered rows) | Three content points need a list composition, not a card grid | Supporting copy uses the 28px two-tone statement with "+". Column 1 holds a card with the "About Aura" CTA. Columns 2–4 hold three numbered bordered rows (Considered routines / Thoughtful product selection / Everyday care). The rows are **not accordions**, because no expandable copy exists and none is invented. |
| **06 Your Skincare Ritual** | **How it Works** (tall image + numbered step cards + pill CTA) | Direct: numbered steps | Three steps instead of four: 01 and 02 side by side, 03 spanning both columns. Each card adds a placeholder product line. CTA "Explore the collection". |
| **07 Brand Campaign** | **Concept** (full-bleed accent, sticky centred headline, tilting images rising through) (A15, A16) | Large type with one CTA and campaign imagery; the high-impact moment | "Care, with intention." + supporting copy + "Discover Aura". Five campaign images in the reference's left/centre/right stagger. **Position change:** this is the reference's 5th section but Aura's 7th, so the accent band now sits later in the page. The approved order takes precedence. |
| **08 Customer Stories** | **Results** (headline with bracketed accent, brand card, testimonial card, large image) | Direct: testimonial composition | Headline: "EXPERIENCES, [IN THEIR OWN WORDS]". Both quote cards are **visibly labelled sample placeholders**, with no names, ratings or avatars. The before/after slider is replaced by a single editorial image, because before/after imagery implies efficacy claims Aura has not approved. |
| **09 Final CTA** | **Get Started** (marquee strip + left headline + image + "+" lead-in + content) | Direct: the closing conversion section | The marquee repeats approved phrases only. The form is **removed** (no lead-gen per brief) and the column holds supporting copy + "Shop the collection". |
| **10 Footer** | Footer | Direct | Full-bleed dark image (a different image from the hero, per the no-repeat rule). Serif logo, hairline, indented short description. The newsletter is removed and replaced by the Shop / Explore / Help / Legal / Social groups. Placeholder links are marked. Bottom bar: © year Aura, Privacy, Terms. |

## Reference sections with no Aura equivalent
| Reference | Decision |
|---|---|
| Pricing (toggle + plans) | Dropped: no pricing content exists. Its founder statement composition is reused in **The Aura Difference**. |
| FAQ accordion | Its composition is reused (statically) for **The Aura Difference**. No FAQ content is invented. |
| Lead form in Get Started | Removed per brief. |
| Analysis stats row | Removed: efficacy figures must not be invented. |
| Before/after slider | Removed (claims risk). |

## Motion carried over (see the README animation inventory for files)
A1–A2 preloader · A3–A5 hero load · A6 hero parallax-lag · A7 nav hide/show · A8 menu · A9 headline word reveal · A10–A11 block reveals · A12 story image slide-in · A15 campaign content scale-in · A16 campaign image tilt · A17 marquee · A18 grain · H1 button text roll · H2 link underline.

**Not carried over:** A13 (image strip), A14 (play pulse), H3–H5. Their source content does not exist in Aura.
