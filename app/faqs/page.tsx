import type { Metadata } from "next";
import { FaqList } from "@/components/pages/FaqList";
import { PageHeader } from "@/components/pages/PageHeader";
import { SampleNotice } from "@/components/pages/SampleNotice";
import { PillLink } from "@/components/ui/PillLink";
import { faqPage } from "@/lib/pages-content";

export const metadata: Metadata = { title: "FAQs", description: faqPage.intro };

export default function FaqsPage() {
  return (
    <>
      <PageHeader id="faqs-title" eyebrow={faqPage.eyebrow} title={faqPage.title} intro={faqPage.intro} />

      <div className="shell pb-(--section-y)">
        <FaqList groups={faqPage.groups} />

        <div className="mt-16 grid gap-6 lg:grid-cols-4 lg:gap-2">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-line p-6 sm:px-8 lg:col-span-3 lg:col-start-2">
            <p className="type-statement">{faqPage.contact.copy}</p>
            <PillLink href={faqPage.contact.cta.href}>{faqPage.contact.cta.label}</PillLink>
          </div>
        </div>
      </div>

      <SampleNotice>Sample answers: delivery times, return windows and payment options are placeholders. Replace with Aura&apos;s approved FAQs.</SampleNotice>
    </>
  );
}
