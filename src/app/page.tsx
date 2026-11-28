import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { HeroSection } from "@/components/home/HeroSection";
import { RecruiterCta } from "@/components/home/RecruiterCta";
import { SkillsPreview } from "@/components/home/SkillsPreview";
import { StatsSection } from "@/components/home/StatsSection";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <StatsSection />
      <FeaturedProjects />
      <SkillsPreview />
      <RecruiterCta />
    </div>
  );
}
