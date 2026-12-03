import type { Metadata } from "next";
import { PageHeader } from "@/components/pages/PageHeader";
import { SampleNotice } from "@/components/pages/SampleNotice";
import { ProductCard } from "@/components/products/ProductCard";
import { TextLink } from "@/components/ui/TextLink";
import { shopPage } from "@/lib/pages-content";
import { collection, products } from "@/lib/site-content";

export const metadata: Metadata = { title: "Shop", description: shopPage.intro };

export default function ShopPage() {
  return (
    <>
      <PageHeader id="shop-title" eyebrow={shopPage.eyebrow} title={shopPage.title} intro={shopPage.intro} />

      <section aria-label="Products" className="shell pb-(--section-y)">
        <ul className="grid gap-2 md:grid-cols-3">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} ctaLabel={collection.productCta} />
          ))}
        </ul>

        <div className="mt-2 grid gap-6 rounded-2xl border border-line p-6 sm:p-8 lg:grid-cols-4 lg:gap-2">
          <h2 className="type-title">{shopPage.ritualNote.title}</h2>
          <div className="lg:col-span-2">
            <p className="max-w-[30rem] type-lead text-bone-80">{shopPage.ritualNote.copy}</p>
            <TextLink href={shopPage.ritualNote.cta.href} className="mt-4">
              {shopPage.ritualNote.cta.label}
            </TextLink>
          </div>
        </div>
      </section>

      <SampleNotice>Sample catalogue: product names, prices and sizes are placeholders until Aura supplies its range.</SampleNotice>
    </>
  );
}
