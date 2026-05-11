import EditorialHero from "@/components/v4/EditorialHero";
import EditorialAbout from "@/components/v4/EditorialAbout";
import EditorialPillars from "@/components/v4/EditorialPillars";
import EditorialStrategy from "@/components/v4/EditorialStrategy";
import EditorialResearch from "@/components/v4/EditorialResearch";
import EditorialAtmosphere from "@/components/v4/EditorialAtmosphere";
import EditorialEconomic from "@/components/v4/EditorialEconomic";
import EditorialData from "@/components/v4/EditorialData";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf8f5]">
      
      {/* Step 1: The Vision (Hero) */}
      <section id="home">
        <EditorialHero />
      </section>

      {/* Step 2: About ARJUN (High-Fidelity Context) */}
      <section id="about">
        <EditorialAbout />
      </section>

      {/* Step 3: HCASDP Program (The Execution Plan) - MOVED HERE */}
      <section id="strategy">
        <EditorialStrategy />
      </section>

      {/* Step 4: The Structural Framework (Pillars) */}
      <section id="program">
        <EditorialPillars />
      </section>

      {/* Step 5: AI for Clean Air (Atmospheric Intelligence) */}
      <section id="clean-air">
        <EditorialAtmosphere />
      </section>

      {/* Step 6: AI for Jobs & Skills (Economic Catalyst) */}
      <section id="jobs">
        <EditorialEconomic />
      </section>

      {/* Step 7: Research & Innovation (Research Synthesis) */}
      <section id="research">
        <EditorialResearch />
      </section>

      {/* Step 8: Data Insights (High-Fidelity Governance) */}
      <section id="data">
        <EditorialData />
      </section>


    </main>
  );
}
