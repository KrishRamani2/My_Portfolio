import AchievementsSection from "@/components/site/AchievementsSection";
import ContactSection from "@/components/site/ContactSection";
import ExperienceSection from "@/components/site/ExperienceSection";
import Hero from "@/components/site/Hero";
import ServicesSection from "@/components/site/ServicesSection";
import StackSection from "@/components/site/StackSection";
import StatStrip from "@/components/site/StatStrip";
import TickerBand from "@/components/site/TickerBand";
import WorkSection from "@/components/site/WorkSection";

export default function Home() {
  return (
    <>
      <Hero />
      <TickerBand />
      <StatStrip />
      <WorkSection />
      <StackSection />
      <AchievementsSection />
      <ExperienceSection />
      <ServicesSection />
      <ContactSection />
    </>
  );
}
