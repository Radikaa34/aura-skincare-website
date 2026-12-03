import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleNotice } from "@/components/pages/SampleNotice";
import { ProductCard } from "@/components/products/ProductCard";
import { PillLink } from "@/components/ui/PillLink";
import { PlusGlyph, SampleTag, SectionLabel } from "@/components/ui/Marks";
import { images } from "@/lib/images";
import { productPage } from "@/lib/pages-content";
import { collection, getProduct, products, routes } from "@/lib/site-content";

/**
 * Params are awaited outside <Suspense> so an unknown slug returns a real 404
 * on the first request. `ensureStatic` keeps the output static; `instant = false`
 * acknowledges that this route blocks on params (all slugs are prerendered).
 */
export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return product ? { title: product.name, description: product.description } : {};
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const img = images[product.image];
  const related = products.filter((p) => p.id !== product.id);
  const details = [
    { title: "How to use", body: product.howToUse },
    { title: "Ingredients", body: productPage.ingredientsNote },
    { title: "Size", body: product.size },
  ];

  return (
    <>
      <article aria-labelledby="product-title" className="shell pb-(--section-y) pt-[calc(var(--nav-h)+2rem)]">
        <nav aria-label="Breadcrumb" className="type-body text-muted">
          <ol className="flex gap-2">
            <li>
              <Link href={routes.shop} className="u-grow">
                Shop
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-bone">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink-2">
            <Image src={img.src} alt={img.alt} fill preload sizes="(min-width: 1024px) 616px, 92vw" className="object-cover" />
          </div>

          <div className="flex flex-col lg:pl-[clamp(1.5rem,4vw,4rem)] lg:pt-6">
            <div className="flex items-center justify-between gap-4">
              <SectionLabel>{product.category}</SectionLabel>
              {product.sample ? <SampleTag className="text-muted">Sample product</SampleTag> : null}
            </div>
            <h1 id="product-title" className="mt-5 type-headline">
              {product.name}
            </h1>
            <p className="mt-6 type-sub">
              {product.price} <span className="type-lead text-muted">· {product.size}</span>
            </p>

            <div className="mt-8 flex gap-5">
              <PlusGlyph className="mt-0.5 text-muted" />
              <div className="flex max-w-[30rem] flex-col gap-4">
                <p className="type-lead">{product.description}</p>
                <p className="type-lead text-bone-80">{product.details}</p>
              </div>
            </div>

            <PillLink href={routes.cart} block className="mt-10">
              {productPage.addToCart}
            </PillLink>
            <p className="mt-3 type-body text-muted">{productPage.checkoutNote}</p>

            <dl className="mt-10 border-t border-line">
              {details.map((d) => (
                <div key={d.title} className="grid gap-2 border-b border-line py-5 sm:grid-cols-3">
                  <dt className="type-label text-muted">{d.title}</dt>
                  <dd className="type-body sm:col-span-2">{d.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </article>

      <section aria-labelledby="related-title" className="shell pb-(--section-y)">
        <h2 id="related-title" className="type-sub">
          {productPage.related}
        </h2>
        <ul className="mt-8 grid gap-2 md:grid-cols-2 lg:w-3/4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} index={products.indexOf(p)} ctaLabel={collection.productCta} />
          ))}
        </ul>
      </section>

      <SampleNotice>Sample product page: name, price, size and copy are placeholders until Aura supplies product information.</SampleNotice>
    </>
  );
}
