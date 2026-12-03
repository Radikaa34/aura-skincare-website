import Image from "next/image";
import Link from "next/link";
import { SampleTag } from "@/components/ui/Marks";
import { images } from "@/lib/images";
import type { Product } from "@/lib/site-content";

const imagePosition: Partial<Record<Product["image"], string>> = {
  productAmberBottle: "object-[18%_40%]",
};

/**
 * Bordered card in the reference "About Us" card style: small header row,
 * 24px title, muted description, visual anchored at the bottom.
 * Driven by the (currently sample) catalogue in lib/site-content.ts.
 * The whole card is clickable via a stretched link (::before) on "View product".
 */
export function ProductCard({ product, index, ctaLabel }: { product: Product; index: number; ctaLabel: string }) {
  const img = images[product.image];
  return (
    <li className="group relative flex flex-col rounded-2xl border border-line p-5 transition-colors duration-300 hover:border-bone/25 sm:p-6">
      <div className="flex items-center justify-between gap-4 type-label">
        <span className="text-ember">{String(index + 1).padStart(2, "0")}</span>
        {product.sample ? <SampleTag className="text-muted">Sample</SampleTag> : null}
      </div>
      <p className="mt-6 type-label text-muted">{product.category}</p>
      <h3 className="mt-1.5 type-title">{product.name}</h3>
      <p className="mt-2 type-body text-muted">{product.description}</p>

      <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-xl bg-ink-2">
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes="(min-width: 1440px) 405px, (min-width: 768px) 30vw, 92vw"
          className={`object-cover transition-transform duration-700 ease-(--ease-out-expo) group-hover:scale-[1.03] ${imagePosition[product.image] ?? ""}`}
        />
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="type-lead">
          {product.price} <span className="type-body text-muted">· {product.size}</span>
        </p>
        <Link
          href={product.href}
          className="type-label before:absolute before:inset-0 before:rounded-2xl before:content-['']"
        >
          <span className="u-grow">{ctaLabel}</span>
          <span className="sr-only">: {product.name}</span>
        </Link>
      </div>
    </li>
  );
}
