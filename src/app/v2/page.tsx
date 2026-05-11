"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import PillarsAndStats from "@/components/PillarsAndStats";
import Roadmap from "@/components/Roadmap";
import CleanAirSection from "@/components/CleanAirSection";
import JobsSkillsSection from "@/components/JobsSkillsSection";
import InnovationLab from "@/components/InnovationLab";
import DataInsightsSection from "@/components/DataInsightsSection";
import StateNetworkSection from "@/components/StateNetworkSection";
import { Palette, Sparkles, Zap, Shield } from "lucide-react";

export default function ThemeShowcase() {
  const [theme, setTheme] = useState<"default" | "violet" | "sapphire">("default");

  return (
    <div data-theme={theme === "default" ? "" : theme} className="min-h-screen transition-colors duration-700 bg-slate-950">
      
      {/* Theme Control Panel */}
      <div className="fixed top-24 right-8 z-50 flex flex-col gap-4">
         <div className="bg-slate-900/80 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col gap-4">
            <div className="flex items-center gap-3 mb-2">
               <Palette size={20} className="text-white" />
               <span className="text-[10px] font-bold text-white uppercase tracking-[0.2em]">Theme Engine</span>
            </div>
            
            <button 
              onClick={() => setTheme("default")}
              className={`flex items-center gap-3 px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                theme === "default" ? "bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)]" : "bg-white/5 text-slate-400 hover:bg-white/10"
              }`}
            >
               <Sparkles size={14} /> Emerald (Default)
            </button>

            <button 
              onClick={() => setTheme("violet")}
              className={`flex items-center gap-3 px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                theme === "violet" ? "bg-purple-600 text-white shadow-[0_0_20px_rgba(147,51,234,0.4)]" : "bg-white/5 text-slate-400 hover:bg-white/10"
              }`}
            >
               <Zap size={14} /> Neon Violet
            </button>

            <button 
              onClick={() => setTheme("sapphire")}
              className={`flex items-center gap-3 px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                theme === "sapphire" ? "bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]" : "bg-white/5 text-slate-400 hover:bg-white/10"
              }`}
            >
               <Shield size={14} /> Electric Blue
            </button>
         </div>
      </div>

      <main className="relative">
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
      
      {/* Visual Overlay for Theme Feedback */}
      <div className={`fixed inset-0 pointer-events-none z-40 transition-opacity duration-1000 ${theme !== "default" ? "opacity-10" : "opacity-0"}`}>
         <div className="absolute inset-0 bg-gradient-to-tr from-[var(--primary)] to-transparent" />
      </div>
    </div>
  );
}
