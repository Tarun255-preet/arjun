import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import PillarsAndStats from "@/components/PillarsAndStats";
import Roadmap from "@/components/Roadmap";
import CleanAirSection from "@/components/CleanAirSection";
import JobsSkillsSection from "@/components/JobsSkillsSection";
import InnovationLab from "@/components/InnovationLab";
import DataInsightsSection from "@/components/DataInsightsSection";
import StateNetworkSection from "@/components/StateNetworkSection";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <PillarsAndStats />
      <AboutSection />
      <Roadmap />
      <CleanAirSection />
      <JobsSkillsSection />
      <InnovationLab />
      <DataInsightsSection />
      <StateNetworkSection />
    </main>
  );
}
