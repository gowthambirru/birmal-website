import { HomeHero } from "@/components/HomeHero";
import { WhyBirmalSection } from "@/components/WhyBirmalSection";
import { PackSelectorShowcase } from "@/components/PackSelectorShowcase";
import { HowToUseAndCalculator } from "@/components/HowToUseAndCalculator";
import { OurReach } from "@/components/OurReach";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { SplitFAQSection } from "@/components/SplitFAQSection";

export default function HomePage() {
  return (
    <div className="w-full flex flex-col">
      <HomeHero />
      <WhyBirmalSection />
      <PackSelectorShowcase />
      <HowToUseAndCalculator />
      <OurReach />
      <TestimonialsSection />
      <SplitFAQSection />
    </div>
  );
}
