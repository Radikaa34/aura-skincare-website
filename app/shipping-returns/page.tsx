import type { Metadata } from "next";
import { PolicyDocument } from "@/components/pages/PolicyDocument";
import { shippingPage } from "@/lib/pages-content";

export const metadata: Metadata = { title: "Shipping and Returns", description: shippingPage.intro };

export default function ShippingReturnsPage() {
  return <PolicyDocument page={shippingPage} titleId="shipping-title" />;
}
