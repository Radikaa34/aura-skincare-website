import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/pages/PageHeader";
import { SampleNotice } from "@/components/pages/SampleNotice";
import { TextLink } from "@/components/ui/TextLink";
import { images } from "@/lib/images";
import { contactPage } from "@/lib/pages-content";
import { footer } from "@/lib/site-content";

export const metadata: Metadata = { title: "Contact", description: contactPage.intro };

export default function ContactPage() {
  const img = images[contactPage.image];
  return (
    <>
      <PageHeader id="contact-title" eyebrow={contactPage.eyebrow} title={contactPage.title} intro={contactPage.intro} />

      <div className="shell grid gap-2 pb-(--section-y) lg:grid-cols-4">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[16/10] lg:aspect-auto lg:min-h-[32rem]">
          <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 304px, 92vw" className="object-cover object-[50%_30%]" />
        </div>

        <div className="grid gap-2 sm:grid-cols-2 lg:col-span-3">
          <section aria-labelledby="channels-title" className="rounded-2xl border border-line p-6 sm:col-span-2 sm:p-8">
            <h2 id="channels-title" className="type-label text-muted">
              Get in touch
            </h2>
            <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {contactPage.channels.map((c) => (
                <div key={c.label}>
                  <dt className="type-body text-muted">{c.label}</dt>
                  <dd className="mt-1">
                    <a href={c.href} className="u-grow type-sub">
                      {c.value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="hours-title" className="rounded-2xl border border-line p-6 sm:p-8">
            <h2 id="hours-title" className="type-label text-muted">
              Customer care hours
            </h2>
            <dl className="mt-6 flex flex-col">
              {contactPage.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 border-b border-line py-3 type-lead last:border-b-0">
                  <dt>{h.days}</dt>
                  <dd className="tabular-nums text-bone-80">{h.time}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="studio-title" className="flex flex-col rounded-2xl border border-line p-6 sm:p-8">
            <h2 id="studio-title" className="type-label text-muted">
              {contactPage.studio.label}
            </h2>
            <address className="mt-6 type-lead not-italic">
              {contactPage.studio.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 lg:mt-auto lg:pt-6">
              {footer.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="u-grow type-body">
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line p-6 sm:col-span-2 sm:px-8">
            <p className="type-lead">{contactPage.faqPrompt.copy}</p>
            <TextLink href={contactPage.faqPrompt.cta.href}>{contactPage.faqPrompt.cta.label}</TextLink>
          </div>
        </div>
      </div>

      <SampleNotice>Sample contact details (example.com addresses and a 555 number). Replace with Aura&apos;s real channels.</SampleNotice>
    </>
  );
}
