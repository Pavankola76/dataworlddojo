import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PracticePreview } from "@/components/home/PracticePreview";
import { LearningPaths } from "@/components/home/LearningPaths";
import { NewsPreview } from "@/components/home/NewsPreview";
import { CTABanner } from "@/components/home/CTABanner";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <HowItWorks />
      <PracticePreview />
      <LearningPaths />
      <NewsPreview />
      <CTABanner />
    </div>
  );
}
