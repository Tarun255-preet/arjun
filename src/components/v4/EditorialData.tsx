"use client";

import { motion } from "framer-motion";
import { BarChart3, Database, Shield } from "lucide-react";

export default function EditorialData() {
  const metrics = [
    { label: "Data Points / Sec", val: "50,000+", icon: <Database size={18} /> },
    { label: "System Latency", val: "< 2ms", icon: <BarChart3 size={18} /> },
    { label: "Encryption", val: "AES-256", icon: <Shield size={18} /> }
  ];

  return (
    <section className="py-40 bg-white overflow-hidden" id="data">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
            
            {/* Left Column: Editorial Typography */}
            <div className="lg:col-span-6">
               <div className="flex items-center gap-4 mb-8">
                  <div className="h-[0.5px] w-12 bg-slate-200" />
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Module: Data Insights</span>
               </div>
               <h2 className="editorial-heading text-4xl lg:text-6xl text-slate-900 leading-tight mb-8">
                High-Fidelity <br />
                <span className="text-emerald-600">Governance</span>
             </h2>
               <p className="text-slate-500 text-lg leading-relaxed mb-12 max-w-xl font-medium">
                  We are moving beyond surveys and estimates. ARJUN provides 
                  the Haryana State Council with a high-fidelity dashboard of 
                  every critical metric, ensuring that policy is driven by 
                  mathematical reality, not political intuition.
               </p>
               <div className="p-6 border border-slate-100 rounded-2xl bg-[#faf8f5] inline-block">
                  <div className="flex items-center gap-3 mb-2">
                     <div className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
                     <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Mainframe Link Active</span>
                  </div>
                  <div className="text-[10px] font-medium text-slate-400 font-mono">
                     SECURE NODE: HARYANA_CENTRAL_01 // ENCRYPTED
                  </div>
               </div>
            </div>

            {/* Right Column: The Green Card (Insight at Scale) */}
            <div className="lg:col-span-6">
               <motion.div
                 initial={{ opacity: 0, scale: 0.95, x: 20 }}
                 whileInView={{ opacity: 1, scale: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8 }}
                 className="bg-emerald-600 p-12 lg:p-20 rounded-[4rem] text-white relative overflow-hidden group shadow-[0_60px_120px_rgba(16,185,129,0.15)]"
               >
                  <div className="relative z-10">
                     <h3 className="editorial-heading text-4xl lg:text-5xl mb-12 leading-tight text-white">
                        Insight at Scale.
                     </h3>
                     
                     <p className="text-white/80 text-lg mb-16 max-w-md font-medium leading-relaxed">
                        Our state-wide data fabric captures every breath and 
                        every shift in the labor market, converting raw noise 
                        into actionable governance intelligence.
                     </p>

                     <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
                        {metrics.map((m, i) => (
                          <div key={i} className="group-hover:translate-y-[-5px] transition-transform duration-500">
                             <div className="mb-6 opacity-60 text-white">{m.icon}</div>
                             <div className="text-3xl font-black mb-2 tracking-tighter text-white">{m.val}</div>
                             <div className="text-[9px] font-black uppercase tracking-[0.2em] opacity-60 text-white">{m.label}</div>
                          </div>
                        ))}
                     </div>
                  </div>

                  {/* Abstract Decor Elements */}
                  <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />
               </motion.div>
            </div>

         </div>
      </div>
    </section>
  );
}
