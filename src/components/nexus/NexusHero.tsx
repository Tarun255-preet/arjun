"use client";

import { motion } from "framer-motion";
import { ChevronRight, Target, Database, Cpu } from "lucide-react";

export default function NexusHero() {
  return (
    <div className="relative pt-20 pb-16 px-8">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none overflow-hidden">
         <div className="w-full h-full border-[1px] border-amber-500/30 rounded-full scale-150 translate-x-1/2" />
         <div className="absolute top-1/2 left-0 w-full h-[1px] bg-amber-500/20" />
      </div>

      <div className="max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-amber-500/50" />
            <span className="text-[10px] font-mono text-amber-500 uppercase tracking-[0.4em]">Tactical Briefing: Operation Arjun</span>
          </div>

          <h1 className="text-6xl lg:text-8xl font-black text-white tracking-tighter mb-8 uppercase leading-[0.85]">
            Commanding <br />
            <span className="text-amber-500">Intelligent</span> <br />
            Frontiers
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-16">
            <p className="text-slate-400 font-mono text-sm leading-relaxed max-w-md border-l-2 border-amber-500/20 pl-6">
              NEXUS is the centralized intelligence layer for Project Arjun. 
              Synchronizing multi-domain data streams from environmental sensors, 
              economic labor markets, and educational nodes to architect a 
              resilient future.
            </p>
            
            <div className="flex flex-col gap-4">
               {[
                 { label: "Neural Network Status", val: "SYNCHRONIZED", color: "text-emerald-500" },
                 { label: "Deployment Vector", val: "HARYANA REGION", color: "text-amber-500" },
                 { label: "Target Accuracy", val: "99.992%", color: "text-amber-500" }
               ].map((stat, i) => (
                 <div key={i} className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-[9px] font-mono text-slate-500 uppercase">{stat.label}</span>
                    <span className={`text-[10px] font-mono font-bold ${stat.color}`}>{stat.val}</span>
                 </div>
               ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
            <button className="nexus-border px-8 py-4 flex items-center gap-4 group">
               <div className="nexus-corner-tl" />
               <div className="nexus-corner-br" />
               <span className="text-xs font-mono font-bold text-amber-500 uppercase tracking-widest">Initialize Protocol</span>
               <ChevronRight size={18} className="text-amber-500 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="px-8 py-4 flex items-center gap-4 border border-white/10 text-white/40 hover:text-white transition-colors">
               <span className="text-xs font-mono font-bold uppercase tracking-widest">Access Database</span>
            </button>
          </div>
        </motion.div>

        {/* Feature Widgets */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-24">
           {[
             { icon: <Target className="text-amber-500" />, title: "Precision Mapping", desc: "Geo-spatial analysis of atmospheric density." },
             { icon: <Database className="text-amber-500" />, title: "Quantum Storage", desc: "Vaulted encryption for state-level data assets." },
             { icon: <Cpu className="text-amber-500" />, title: "Edge Processing", desc: "Localized AI inference at the hardware layer." }
           ].map((feat, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.5 + i * 0.1 }}
               className="nexus-border p-6 group hover:bg-amber-500/5 transition-all"
             >
                <div className="nexus-corner-tl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="mb-4">{feat.icon}</div>
                <h3 className="text-xs font-mono font-bold text-white uppercase mb-2 tracking-widest">{feat.title}</h3>
                <p className="text-[10px] font-mono text-slate-500 leading-normal uppercase">{feat.desc}</p>
             </motion.div>
           ))}
        </div>
      </div>

    </div>
  );
}
