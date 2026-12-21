import { BrandFilms } from "@/components/BrandFilms";
import { SearchData } from "@/components/SearchData";
import { pageMetadata } from "@/lib/seo";
import { HomeHero } from "@/components/HomeHero";
import { WhyBirmalSection } from "@/components/WhyBirmalSection";
import { PackSelectorShowcase } from "@/components/PackSelectorShowcase";
import { HowToUseAndCalculator } from "@/components/HowToUseAndCalculator";
import { OurReach } from "@/components/OurReach";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { SplitFAQSection } from "@/components/SplitFAQSection";

export const metadata = pageMetadata("/");

export default function HomePage() {
  return (
    <div className="w-full flex flex-col">
      <SearchData path="/" />
      <HomeHero />
      <BrandFilms />
      <WhyBirmalSection />
      <PackSelectorShowcase />
      <HowToUseAndCalculator />
      <OurReach />
      <TestimonialsSection />
      <SplitFAQSection />
    </div>
  );
}
