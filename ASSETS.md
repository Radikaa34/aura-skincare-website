# Assets and licensing

All imagery is stand-in photography from Unsplash, used under the **Unsplash License** (https://unsplash.com/license). The licence allows free commercial and non-commercial use without permission or attribution. It does **not** allow:
- selling unaltered copies
- compiling the photos into a competing image service
- implying that a person in a photo endorses the brand

Crediting the photographers is courteous, but not required.

None of these photos show Aura products. The three "product" images are **unlabelled, unbranded bottles** used only as placeholders. Images showing visible third-party brand labels were rejected during selection.

**Recommendation:** replace every image with Aura-owned photography before launch, starting with the product images. Real people in stock photos should not be read as Aura customers or ambassadors.

## How images are handled

- The files live in `public/images/` as optimised JPEGs, 3.0 MB in total and ≤ 2400 px on the long edge.
- Each image is registered once in `lib/images.ts` with its intrinsic width, height and alt text. Components read from that registry, which reserves space and prevents layout shift.
- Images are rendered with `next/image`, which serves responsive AVIF/WebP sizes. Only the hero image is preloaded.
- The hero wordmark texture goes through `getImageProps`, because `background-clip: text` cannot use an `<img>`.
- Decorative images (the wordmark texture and the footer background) have empty alt text.
- **To swap an image:** replace the file, or add a new one, then update its entry in `lib/images.ts` (src, width, height, alt).

## Image list

| File | Used in | Photographer | Source |
|---|---|---|---|
| `hero-window-light.jpg` | Hero | Andras Vas | https://unsplash.com/photos/a-woman-standing-in-front-of-a-window-with-the-sun-shining-through-the-blinds-f-Nj5p6EBJI |
| `texture-amber-droplets.jpg` | Hero "AURA" wordmark fill (decorative) | Alek Newton | https://unsplash.com/photos/close-up-of-water-droplets-on-a-textured-surface-vgaWp16F0d8 |
| `philosophy-golden-hour.jpg` | Philosophy | Alef Morais | https://unsplash.com/photos/young-woman-with-eyes-closed-in-warm-sunset-light-HTZLfLB4sBg |
| `product-placeholder-amber-dropper.jpg` | Featured Collection, card 1 (placeholder) | Kadarius Seegars | https://unsplash.com/photos/gold-and-black-bottle-on-white-wooden-table-0FHNXqyqgg4 |
| `product-placeholder-pump-bottle.jpg` | Featured Collection, card 2 (placeholder) | montatip lilitsanong | https://unsplash.com/photos/clear-glass-bottle-with-black-lid-31t5trj9esg |
| `product-placeholder-amber-bottle.jpg` | Featured Collection, card 3 (placeholder) | Kelly Sikkema | https://unsplash.com/photos/a-brown-bottle-sitting-on-top-of-a-white-table-10EA3ZahlGU |
| `ritual-dappled-light.jpg` | Skincare Ritual | Apostolos Vamvouras | https://unsplash.com/photos/woman-in-white-floral-long-sleeve-shirt-Z8SVFRjxfsY |
| `campaign-neck-hand.jpg` | Brand Campaign | Angélica Echeverry | https://unsplash.com/photos/person-with-gold-ring-on-neck-5KY5LP_zc44 |
| `campaign-colour-light.jpg` | Brand Campaign | febri sym | https://unsplash.com/photos/HKuhUKNWFtY |
| `campaign-freckles.jpg` | Brand Campaign | bahareh moradian | https://unsplash.com/photos/a-woman-with-freckles-and-her-hand-on-her-lips-S5Gipx7uMCU |
| `campaign-shoulder-texture.jpg` | Brand Campaign | Sam Badmaeva | https://unsplash.com/photos/a-close-up-of-a-woman-with-freckles-on-her-arm-7m_jsxQRqoI |
| `campaign-arm-light.jpg` | Brand Campaign | Omar Roque | https://unsplash.com/photos/a-close-up-of-a-persons-arm-with-a-blurry-background-HWURO5DSCw4 |
| `stories-window-profile.jpg` | Customer Stories | Zubin Mehta | https://unsplash.com/photos/a-woman-with-her-eyes-closed-pyuRUmLz7HY |
| `final-cta-glow.jpg` | Final CTA | Charlie Octavia | https://unsplash.com/photos/woman-with-orange-eyeshadow-portrait-01kXpvhhrnY |
| `footer-eye-shadow.jpg` | Footer background (decorative) | Nora Hutton | https://unsplash.com/photos/persons-eye-in-close-up-photography-vUWo4-5vsv4 |

## Other assets

- **Fonts:** Inter and Instrument Serif, loaded through `next/font/google` and self-hosted at build time. Both are under the SIL Open Font License 1.1.
- **Icon:** `app/icon.svg`, original artwork made for this project.
- **Film grain:** an inline SVG `feTurbulence` noise pattern in `app/globals.css`. It is generated, not a photo.
- **GSAP** (including ScrollTrigger and SplitText): distributed under GSAP's standard no-charge licence (https://gsap.com/standard-license). Check that its terms suit Aura's use before launch.
