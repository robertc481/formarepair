import { ContactSection } from "@/components/sections/ContactSection";
import { FeaturedPortfolio } from "@/components/sections/FeaturedPortfolio";
import { Hero } from "@/components/sections/Hero";
import { OfferSection } from "@/features/services/OfferSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedPortfolio />
      <OfferSection />
      <ContactSection />
    </>
  );
}
