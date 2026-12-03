import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/pages/PageHeader";
import { SampleTag } from "@/components/ui/Marks";
import { TextLink } from "@/components/ui/TextLink";
import { images } from "@/lib/images";
import { cartPage } from "@/lib/pages-content";

export const metadata: Metadata = { title: "Cart" };

/** Parses sample prices like "$28" for the dummy subtotal. */
const amount = (price: string) => Number(price.replace(/[^0-9.]/g, ""));

export default function CartPage() {
  const subtotal = cartPage.items.reduce((sum, item) => sum + amount(item.product.price) * item.quantity, 0);

  return (
    <>
      <PageHeader id="cart-title" eyebrow={cartPage.eyebrow} title={cartPage.title} />

      <div className="shell grid gap-10 pb-(--section-y) lg:grid-cols-4 lg:gap-2">
        <section aria-label="Items in your cart" className="lg:col-span-2 lg:col-start-2">
          <ul className="border-t border-line">
            {cartPage.items.map(({ product, quantity }) => {
              const img = images[product.image];
              return (
                <li key={product.id} className="flex gap-5 border-b border-line py-6">
                  <div className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-xl bg-ink-2 sm:w-28">
                    <Image src={img.src} alt={img.alt} fill sizes="112px" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="type-label text-muted">{product.category}</p>
                        <Link href={product.href} className="u-grow mt-1 inline-block type-title">
                          {product.name}
                        </Link>
                      </div>
                      <p className="type-lead tabular-nums">{product.price}</p>
                    </div>
                    <p className="mt-auto pt-4 type-body text-muted">
                      {product.size} · Qty {quantity}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
          <TextLink href={cartPage.continue.href} arrow={false} className="mt-4">
            {cartPage.continue.label}
          </TextLink>
        </section>

        <section aria-labelledby="summary-title" className="self-start rounded-2xl border border-line p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 id="summary-title" className="type-title">
              Summary
            </h2>
            <SampleTag className="text-muted">Sample</SampleTag>
          </div>
          <dl className="mt-6 flex flex-col gap-3 type-body">
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Subtotal</dt>
              <dd className="tabular-nums">${subtotal}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Shipping</dt>
              <dd>{cartPage.shipping}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-line pt-3 type-lead">
              <dt>Total</dt>
              <dd className="tabular-nums">${subtotal}</dd>
            </div>
          </dl>
          <button
            type="button"
            disabled
            aria-describedby="checkout-note"
            className="mt-6 min-h-12 w-full cursor-not-allowed rounded-full bg-bone/40 px-6 py-3 type-lead text-ink"
          >
            {cartPage.checkout}
          </button>
          <p id="checkout-note" className="mt-3 type-body text-muted">
            {cartPage.checkoutNote}
          </p>
        </section>
      </div>
    </>
  );
}
