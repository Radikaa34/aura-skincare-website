import { Reveal } from "@/components/motion/Reveal";
import { ProductCard } from "@/components/products/ProductCard";
import { PillLink } from "@/components/ui/PillLink";
import { PlusGlyph } from "@/components/ui/Marks";
import { collection, products } from "@/lib/site-content";
import { SectionHeader } from "./SectionHeader";

/**
 * Layout role: reference "About Us" — header, "+" subtitle at column 2,
 * then three bordered cards occupying columns 2–4. Cards here are
 * product cards driven by `products` in lib/site-content.ts.
 */
export function FeaturedCollectionSection() {
  return (
    <section id={collection.id} aria-labelledby="collection-title" className="relative z-10 bg-ink pb-(--section-y)">
      <div className="shell">
        <SectionHeader id="collection-title" eyebrow={collection.eyebrow} lines={[collection.headline[0], collection.headline[1]]} />

        <div className="mt-12 grid lg:mt-16 lg:grid-cols-4 lg:gap-2">
          <Reveal className="flex gap-5 lg:col-start-2 lg:col-span-2 lg:gap-7">
            <PlusGlyph className="mt-0.5 text-muted" />
            <p className="max-w-[22rem] type-lead">{collection.copy}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid lg:mt-16 lg:grid-cols-4 lg:gap-2">
          <Reveal className="lg:col-span-3 lg:col-start-2">
            <ul className="grid gap-2 md:grid-cols-3">
              {products.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} ctaLabel={collection.productCta} />
              ))}
            </ul>
            <PillLink href={collection.cta.href} className="mt-10">
              {collection.cta.label}
            </PillLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
