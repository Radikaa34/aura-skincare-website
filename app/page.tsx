import { Preloader } from "@/components/layout/Preloader";
import { HeroSection } from "@/components/sections/HeroSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { FeaturedCollectionSection } from "@/components/sections/FeaturedCollectionSection";
import { AuraDifferenceSection } from "@/components/sections/AuraDifferenceSection";
import { SkincareRitualSection } from "@/components/sections/SkincareRitualSection";
import { BrandCampaignSection } from "@/components/sections/BrandCampaignSection";
import { CustomerStoriesSection } from "@/components/sections/CustomerStoriesSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

/** Approved homepage order (content.md / design.md §3). Navigation and footer live in the root layout. */
export default function HomePage() {
  return (
    <>
      <Preloader />
      <HeroSection />
      <PhilosophySection />
      <FeaturedCollectionSection />
      <AuraDifferenceSection />
      <SkincareRitualSection />
      <BrandCampaignSection />
      <CustomerStoriesSection />
      <FinalCtaSection />
    </>
  );
}
