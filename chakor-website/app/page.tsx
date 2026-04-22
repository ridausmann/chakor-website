import { AwardsSection } from "@/components/home/awards-section";
import { BlogSection } from "@/components/home/blog-section";
import { ConsultationCta } from "@/components/home/consultation-cta";
import { SectionDivider } from "@/components/home/divider";
import { EngagementSection } from "@/components/home/engagement-section";
import { SiteFooter } from "@/components/home/footer";
import { SiteHeader } from "@/components/home/header";
import { HeroSection } from "@/components/home/hero";
import { IncubatorsSection } from "@/components/home/incubators-section";
import { PortfolioSection } from "@/components/home/portfolio-section";
import { ScheduleSection } from "@/components/home/schedule-section";
import { TestimonialSpotlight } from "@/components/home/testimonial-spotlight";
import { ToolsStrip } from "@/components/home/tools-strip";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ToolsStrip />  
        <TestimonialSpotlight />
        <PortfolioSection />
        <EngagementSection />
        <ConsultationCta />
        <AwardsSection />
        <BlogSection />
        <IncubatorsSection />
        <ScheduleSection />
      </main>
      <SiteFooter />
    </>
  );
}
