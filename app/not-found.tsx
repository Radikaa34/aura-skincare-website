import type { Metadata } from "next";
import { PageHeader } from "@/components/pages/PageHeader";
import { PillLink } from "@/components/ui/PillLink";
import { TextLink } from "@/components/ui/TextLink";
import { notFoundPage } from "@/lib/pages-content";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col justify-center">
      <PageHeader id="not-found-title" eyebrow={notFoundPage.eyebrow} title={notFoundPage.title} intro={notFoundPage.copy}>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
          <PillLink href={notFoundPage.cta.href}>{notFoundPage.cta.label}</PillLink>
          <TextLink href={notFoundPage.secondary.href}>{notFoundPage.secondary.label}</TextLink>
        </div>
      </PageHeader>
    </div>
  );
}
