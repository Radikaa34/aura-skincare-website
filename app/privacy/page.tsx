import type { Metadata } from "next";
import { PolicyDocument } from "@/components/pages/PolicyDocument";
import { privacyPage } from "@/lib/pages-content";

export const metadata: Metadata = { title: "Privacy Policy", description: privacyPage.intro };

export default function PrivacyPage() {
  return <PolicyDocument page={privacyPage} titleId="privacy-title" />;
}
