"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function V3Hero() {
  return (
    <section className="relative pt-40 pb-20 overflow-hidden bg-slate-950">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] opacity-20 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-8">
            <Sparkles size={14} className="text-emerald-400" />
            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em]">Next-Gen State Infrastructure</span>
          </div>

          <h1 className="text-6xl lg:text-8xl font-black text-white tracking-tighter mb-8 leading-[0.9] max-w-5xl mx-auto">
            The <span className="text-emerald-500">Intelligent Core</span> <br />
            of Haryana
          </h1>

          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
            A state-level AI ecosystem synchronizing atmospheric health, 
            labor market dynamics, and next-gen human capital in real-time.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-full font-bold text-sm tracking-widest uppercase transition-all shadow-[0_10px_30px_rgba(16,185,129,0.3)] flex items-center gap-3 group">
               Access Platform <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="text-slate-500 hover:text-white px-10 py-4 rounded-full font-bold text-sm tracking-widest uppercase transition-all border border-white/10 hover:border-white/20">
               View Council Briefing
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
