import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";
import { brand, footer } from "@/lib/site-content";
import { CurrentYear } from "./CurrentYear";

/**
 * Reference footer: full-bleed darkened image, serif logo, short hairline,
 * indented description on the left; link groups on the right; a plain
 * bottom bar with copyright and legal links. The reference newsletter is
 * intentionally omitted (brief: no newsletter / lead-gen).
 */
export function Footer() {
  const bg = images[footer.image];
  return (
    <footer className="relative isolate overflow-hidden bg-ink">
      <div className="relative">
        <Image
          src={bg.src}
          alt={bg.alt}
          fill
          sizes="100vw"
          className="-z-10 object-cover object-[50%_40%] opacity-55"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/55" />
        <div className="shell grid gap-16 py-(--section-y) lg:grid-cols-2 lg:gap-8">
          <div className="max-w-md">
            <p className="font-serif text-[clamp(3rem,4.3vw,3.875rem)] leading-none tracking-[-0.02em]">{brand.name}</p>
            <span aria-hidden="true" className="mt-12 block h-px w-14 bg-bone/40" />
            <p className="mt-12 indent-[2.75rem] type-lead">{footer.description}</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-4 lg:self-end">
            {footer.groups.map((group) => (
              <div key={group.title}>
                <h2 className="type-body text-muted">{group.title}</h2>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {group.links.map((link, i) => (
                    <li key={`${link.label}-${i}`}>
                      <Link
                        href={link.href}
                        className="u-grow inline-block text-[1.25rem] leading-tight tracking-[-0.03em]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2 className="type-body text-muted">Social</h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {footer.social.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="u-grow inline-block text-[1.25rem] leading-tight tracking-[-0.03em]"
                    >
                      {link.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </div>

      <div className="shell flex flex-col gap-4 py-8 type-label sm:flex-row sm:items-center sm:justify-between">
        <p>
          © <CurrentYear fallback="2026" /> {brand.name}. All rights reserved.
        </p>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          {footer.legal.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className="u-grow">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
