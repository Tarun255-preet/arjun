"use client";

import NexusSidebar from "@/components/nexus/NexusSidebar";
import NexusHero from "@/components/nexus/NexusHero";
import NexusStatsGrid from "@/components/nexus/NexusStatsGrid";
import { motion } from "framer-motion";

export default function NexusPage() {
  return (
    <main className="min-h-screen bg-black text-slate-100 flex overflow-hidden font-mono selection:bg-amber-500 selection:text-black">
      
      {/* Global Background Effects */}
      <div className="fixed inset-0 nexus-grid opacity-30 pointer-events-none" />
      <div className="fixed inset-0 nexus-scanline z-50 pointer-events-none opacity-20" />
      
      {/* Decorative Vignette */}
      <div className="fixed inset-0 bg-radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.8) 100%) pointer-events-none" />

      {/* Sidebar */}
      <NexusSidebar />

      {/* Main Content Area */}
      <div className="flex-1 h-screen overflow-y-auto relative custom-scrollbar">
        
        {/* Header Bar */}
        <header className="sticky top-0 z-40 bg-black/80 backdrop-blur-md border-b border-amber-500/10 px-8 py-4 flex items-center justify-between">
           <div className="flex items-center gap-6">
              <span className="text-[10px] text-amber-500 font-bold uppercase tracking-[0.5em]">Nexus Command Hub</span>
              <div className="h-4 w-[1px] bg-amber-500/20" />
              <div className="flex items-center gap-3">
                 <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                 <span className="text-[8px] text-emerald-500/80 uppercase">All Systems Nominal</span>
              </div>
           </div>
           
           <div className="flex items-center gap-4 text-[9px] text-slate-500">
              <span className="uppercase">Uptime: 14:22:56</span>
              <span className="text-amber-500/40">|</span>
              <span className="uppercase">Lat: 28.6139° N</span>
           </div>
        </header>

        <div className="relative z-10 max-w-[1400px] mx-auto pb-24">
           <NexusHero />
           
           <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.8 }}
           >
              <NexusStatsGrid />
           </motion.div>
           
           {/* Section Footer Decor */}
           <div className="px-8 mt-24">
              <div className="nexus-border p-8 border-dashed border-amber-500/10 flex flex-col items-center text-center">
                 <div className="text-[10px] text-amber-500/40 uppercase tracking-[1em] mb-4">End of Transmission</div>
                 <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-amber-500/10 to-transparent mb-8" />
                 <p className="text-[9px] text-slate-600 max-w-lg leading-relaxed uppercase">
                    Unauthorized access is strictly prohibited. All data streams are monitored and encrypted via Arjun Neural-Core Layer 3.
                 </p>
              </div>
           </div>
        </div>

        {/* Global UI Corners */}
        <div className="fixed bottom-4 right-4 pointer-events-none">
           <div className="flex flex-col items-end gap-1 opacity-20">
              <span className="text-[8px] uppercase">Node: 7A-X9</span>
              <span className="text-[8px] uppercase">Stream: Encrypted</span>
           </div>
        </div>

      </div>
    </main>
  );
}
