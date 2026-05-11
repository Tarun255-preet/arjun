"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function EditorialStrategy() {
  const years = [
    { year: "2022", status: "done", phase: "Inception", desc: "Foundational conceptualization of the ARJUN framework." },
    { year: "2023", status: "done", phase: "Research", desc: "High-fidelity data modeling and sensory pilot testing." },
    { year: "2024", status: "done", phase: "Foundation", desc: "Deployment of state-wide IoT atmospheric sensor grid." },
    { year: "2025", status: "done", phase: "Integration", desc: "Launch of the Skill Sync and employment matching engine." },
    { year: "2026", status: "active", phase: "Expansion", desc: "Scaling AI solutions to all 22 districts (CURRENT PHASE)." },
    { year: "2027", status: "upcoming", phase: "Intelligence", desc: "Deep learning frameworks for autonomous urban governance." },
    { year: "2028", status: "upcoming", phase: "Acceleration", desc: "Cross-sector optimization reaching 90% efficiency." },
    { year: "2029", status: "upcoming", phase: "Optimization", desc: "Refinement of the Haryana Digital Twin simulation." },
    { year: "2030", status: "upcoming", phase: "Synthesis", desc: "Full realization of the ARJUN AI-empowered state." }
  ];

  return (
    <section className="py-40 bg-[#faf8f5] overflow-hidden">
      <div className="container-wide">
         
         <div className="text-center mb-32">
            <div className="flex items-center justify-center gap-4 mb-8">
               <div className="h-[1px] w-12 bg-slate-200" />
               <span className="text-slate-400 font-black text-[10px] uppercase tracking-[0.4em]">The Execution Plan</span>
               <div className="h-[1px] w-12 bg-slate-200" />
            </div>
            <h2 className="editorial-heading text-4xl lg:text-6xl text-slate-900 mb-12">
               HCASDP <span className="text-emerald-600">Program</span>
            </h2>
            <p className="text-slate-400 text-lg font-medium max-w-2xl mx-auto uppercase tracking-widest leading-relaxed">
               Haryana Climate & AI Sustainable Development Program Roadmap
            </p>
         </div>

         <div className="relative">
            {/* Horizontal Line */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-slate-200 hidden lg:block" />

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-9 gap-8">
               {years.map((item, i) => (
                 <motion.div
                   key={i}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: i * 0.05 }}
                   className={`relative pt-10 group ${item.status === 'upcoming' ? 'opacity-40 hover:opacity-100' : 'opacity-100'} transition-opacity`}
                 >
                    {/* Status Indicators on the line */}
                    <div className="absolute top-[-10px] left-0 hidden lg:block">
                       {item.status === 'done' && (
                         <div className="h-5 w-5 rounded-full bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-600/20">
                            <Check size={12} strokeWidth={4} />
                         </div>
                       )}
                       {item.status === 'active' && (
                         <div className="relative">
                            <div className="h-5 w-5 rounded-full bg-emerald-600 flex items-center justify-center text-white shadow-lg animate-pulse z-10 relative">
                               <div className="h-2 w-2 rounded-full bg-white" />
                            </div>
                            <div className="absolute inset-0 h-5 w-5 bg-emerald-600 rounded-full animate-ping opacity-50" />
                         </div>
                       )}
                       {item.status === 'upcoming' && (
                         <div className="h-5 w-5 rounded-full border-2 border-slate-200 bg-[#faf8f5]" />
                       )}
                    </div>
                    
                    <div className={`text-4xl font-black mb-4 tracking-tighter ${item.status === 'active' ? 'text-emerald-600' : 'text-slate-900'}`}>
                       {item.year}
                    </div>
                    
                    <div className={`text-[8px] font-black uppercase tracking-widest mb-4 flex items-center gap-2 ${item.status === 'active' ? 'text-emerald-600' : 'text-slate-400'}`}>
                       {item.status === 'active' && <div className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />}
                       {item.phase}
                    </div>

                    <div className={`h-0.5 w-6 mb-4 transition-all group-hover:w-12 ${item.status === 'done' || item.status === 'active' ? 'bg-emerald-600' : 'bg-slate-200'}`} />

                    <p className={`text-[10px] leading-relaxed font-medium ${item.status === 'upcoming' ? 'text-slate-400' : 'text-slate-500'}`}>
                       {item.desc}
                    </p>
                 </motion.div>
               ))}
            </div>
         </div>

         {/* Bottom Tagline */}
         <div className="mt-40 pt-10 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="text-[10px] font-black text-slate-300 uppercase tracking-[0.5em]">
               System Status // Active Tracking Mode
            </div>
            <div className="flex gap-10">
               <span className="text-[8px] font-bold text-emerald-600 uppercase tracking-widest flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
                  Live Evolution
               </span>
               <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest underline decoration-emerald-500/30 underline-offset-8">Data Verified</span>
            </div>
         </div>

      </div>
    </section>
  );
}
