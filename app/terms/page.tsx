import type { Metadata } from "next";
import { PolicyDocument } from "@/components/pages/PolicyDocument";
import { termsPage } from "@/lib/pages-content";

export const metadata: Metadata = { title: "Terms and Conditions", description: termsPage.intro };

export default function TermsPage() {
  return <PolicyDocument page={termsPage} titleId="terms-title" />;
}
