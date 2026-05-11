"use client";

import EditorialHero from "@/components/v4/EditorialHero";
import EditorialPillars from "@/components/v4/EditorialPillars";
import { motion } from "framer-motion";

export default function V4Page() {
  return (
    <main className="min-h-screen bg-slate-950 text-white selection:bg-emerald-500/30 selection:text-emerald-200">
      
      {/* V4 Editorial Hero */}
      <EditorialHero />

      {/* V4 Pillars Section */}
      <EditorialPillars />

      {/* Editorial Content Section */}
      <section className="py-40 bg-slate-950 overflow-hidden">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
             <div className="lg:col-span-5 relative">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="aspect-[4/5] bg-emerald-950/20 border border-white/5 rounded-2xl flex items-center justify-center p-12 relative"
                >
                   <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-transparent" />
                   <div className="text-center relative z-10">
                      <div className="editorial-heading text-[8rem] text-white/10 leading-none">AI</div>
                      <p className="text-emerald-500 font-bold tracking-[0.4em] uppercase text-xs">Synthesis</p>
                   </div>
                   
                   {/* Vertical Border Label */}
                   <div className="absolute top-10 -right-4 vertical-text text-[8px] font-black tracking-widest text-slate-700 bg-slate-950 px-2 py-4 border border-white/10 uppercase">
                      Technical Specification // 01-A
                   </div>
                </motion.div>
             </div>
             <div className="lg:col-span-7">
                <div className="flex items-center gap-4 mb-8">
                   <div className="h-[1px] w-12 bg-slate-800" />
                   <span className="text-xs font-bold text-slate-500 uppercase tracking-[0.3em]">Deep Dive: Technology</span>
                </div>
                <h2 className="editorial-heading text-5xl lg:text-7xl text-white mb-10">
                   Where Logic <br />
                   <span className="text-emerald-500">Meets Life.</span>
                </h2>
                <div className="max-w-xl space-y-8">
                   <p className="text-slate-400 text-lg leading-relaxed">
                      Our proprietary neural engines aren't just processing numbers; 
                      they are learning the heartbeat of the state. By analyzing 
                      patterns in air current, market demand, and skill acquisition, 
                      we create a predictive model that anticipates the needs of 
                      the citizen before they arise.
                   </p>
                   <p className="text-slate-500 text-base leading-relaxed">
                      This is the infrastructure of tomorrow. Decoupled from the 
                      constraints of legacy systems, we are building a fluid, 
                      responsive governance model powered by high-fidelity data.
                   </p>
                   <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-2xl">
                      View Technical Whitepaper
                   </button>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Editorial Footer Section */}
      <section className="py-40 border-t border-white/5 text-center">
         <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
         >
            <h2 className="editorial-heading text-6xl lg:text-[12rem] text-white opacity-5 mb-12 select-none uppercase tracking-tighter">
               Excellence
            </h2>
            <div className="container mx-auto px-6 max-w-2xl relative z-10 -mt-32">
               <p className="text-slate-400 text-xl font-medium mb-12 italic">
                  "The synthesis of intelligence and action is the only path 
                  to a resilient future for Haryana."
               </p>
               <div className="h-0.5 w-12 bg-emerald-500 mx-auto mb-6" />
               <div className="text-[10px] font-black text-white uppercase tracking-[0.5em]">
                  ARJUN STATE INITIATIVE
               </div>
            </div>
         </motion.div>
      </section>

    </main>
  );
}
