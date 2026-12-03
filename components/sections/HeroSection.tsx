import Image, { getImageProps } from "next/image";
import { HeroMotion } from "@/components/motion/HeroMotion";
import { PillLink } from "@/components/ui/PillLink";
import { TextLink } from "@/components/ui/TextLink";
import { SectionLabel } from "@/components/ui/Marks";
import { CurrentYear } from "@/components/layout/CurrentYear";
import { images } from "@/lib/images";
import Link from "next/link";
import { SampleTag } from "@/components/ui/Marks";
import { brand, getProduct, hero, type Product } from "@/lib/site-content";

/**
 * Compact featured-product card for the hero's empty bottom-right corner.
 * Solid ink panel (no glass/blur), thumbnail + name + price; the whole card
 * is one link. Hidden below 768px, where the stacked hero has no free space.
 */
function FeaturedProduct({ product }: { product: Product }) {
  const img = images[product.image];
  return (
    <Link
      href={product.href}
      className="group flex w-[clamp(17rem,22vw,21rem)] gap-4 rounded-2xl border border-line bg-ink/85 p-3 pr-5 transition-colors duration-300 hover:border-bone/25"
    >
      <span className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-xl bg-ink-2">
        <Image
          src={img.src}
          alt=""
          fill
          sizes="80px"
          className="object-cover transition-transform duration-700 ease-(--ease-out-expo) group-hover:scale-[1.06]"
        />
      </span>
      <span className="flex min-w-0 flex-1 flex-col py-1">
        <span className="flex items-center justify-between gap-3">
          <span className="type-body text-ember">{hero.featured.eyebrow}</span>
          {product.sample ? <SampleTag className="text-muted">Sample</SampleTag> : null}
        </span>
        <span className="mt-1 type-lead">{product.name}</span>
        <span className="type-body text-muted">{hero.featured.step}</span>
        <span className="mt-auto flex items-center justify-between gap-3 pt-2 type-body">
          <span>
            {product.price} <span className="text-muted">· {product.size}</span>
          </span>
          <span className="u-grow">{hero.featured.cta}</span>
        </span>
      </span>
    </Link>
  );
}

/**
 * Reference hero composition: full-bleed portrait; indented paragraph
 * mid-left; sub-headline over a huge image-filled wordmark bottom-left;
 * vertical "© year" tick label on the right edge.
 * Aura adds the required eyebrow and CTAs under the paragraph.
 */
export function HeroSection() {
  const photo = images[hero.image];
  const texture = images.textureAmberDroplets;
  // Optimised URL for the wordmark fill (background-clip: text cannot use <img>).
  const { props: textureProps } = getImageProps({ src: texture.src, width: 1200, height: 1800, alt: "", sizes: "1200px" });
  const featured = getProduct(hero.featured.slug);

  return (
    <section aria-labelledby="hero-title" className="relative h-svh min-h-[40rem] overflow-hidden bg-ink">
      <HeroMotion className="absolute inset-0">
        <div data-hero-parallax className="absolute inset-0">
          <div data-hero-media className="absolute inset-0 origin-[60%_40%]">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              preload
              sizes="100vw"
              className="object-cover object-[64%_50%]"
            />
          </div>
          {/* Functional scrim so the wordmark and copy keep contrast over the photo */}
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-ink/60 to-transparent" />

          {/* Flex column, not absolute positioning: the paragraph block is centred in
              the space left above the title stack, so the two can never overlap on
              wide-but-short viewports. */}
          <div className="relative flex h-full flex-col justify-end gap-10 px-[clamp(1.25rem,2.8vw,2.5rem)] pb-[clamp(1.5rem,3.5vw,3rem)] pt-(--nav-h) md:justify-normal md:gap-6">
            {/* Mid-left paragraph block */}
            <div className="md:flex md:flex-1 md:items-center">
              <div data-hero-fade="2" className="max-w-[22rem]">
                <SectionLabel>{hero.eyebrow}</SectionLabel>
                <p className="mt-4 indent-[3.25rem] type-lead">{hero.copy}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <PillLink href={hero.primaryCta.href}>{hero.primaryCta.label}</PillLink>
                  <TextLink href={hero.secondaryCta.href}>{hero.secondaryCta.label}</TextLink>
                </div>
              </div>
            </div>

            {/* Bottom row: title stack left, featured product right (in flow, so they never overlap) */}
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div>
                <h1 id="hero-title" data-hero-fade="1" className="type-sub">
                  {hero.headline}
                </h1>
                <p
                  data-hero-fade="1"
                  aria-hidden="true"
                  className="type-wordmark -ml-[0.04em] mt-[0.12em] bg-cover bg-center bg-clip-text text-transparent"
                  style={{ backgroundImage: `url(${textureProps.src})` }}
                >
                  {brand.name}
                </p>
              </div>

              {featured ? (
                <div data-hero-fade="2" className="hidden shrink-0 md:block md:mb-[0.5em] md:mr-[clamp(2.5rem,4vw,4rem)]">
                  <FeaturedProduct product={featured} />
                </div>
              ) : null}
            </div>
          </div>

          {/* Right-edge vertical tick label (reference "© 2026 · 18'") */}
          <div
            data-hero-fade="2"
            aria-hidden="true"
            className="absolute right-[clamp(0.75rem,2.5vw,2.25rem)] top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 type-label sm:flex"
          >
            <span className="[writing-mode:vertical-rl] rotate-180">{brand.name}</span>
            <span className="flex flex-col items-end gap-[5px]">
              {Array.from({ length: 9 }, (_, i) => (
                <span key={i} className={`block h-px bg-bone/70 ${i === 4 ? "w-7" : "w-3"}`} />
              ))}
            </span>
            <span className="[writing-mode:vertical-rl] rotate-180">
              © <CurrentYear fallback="2026" />
            </span>
          </div>
        </div>
      </HeroMotion>
    </section>
  );
}
