"use client";

import { motion } from "framer-motion";
import { CloudFog, ShieldCheck, Gauge, Wind, Activity, Sparkles } from "lucide-react";

export default function EditorialAtmosphere() {
  return (
    <section className="py-24 bg-[#faf8f5] overflow-hidden border-t border-slate-100">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Content Area */}
          <div className="lg:col-span-6 flex flex-col justify-center relative z-10">
             <div className="text-emerald-600 font-bold tracking-[0.4em] uppercase text-[9px] mb-4">Module 01: Atmosphere</div>
             <h2 className="editorial-heading text-4xl lg:text-5xl text-slate-900 leading-none mb-6">
                Clean <span className="text-emerald-600">Air</span>
             </h2>
             <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-xl mb-12">
                Monitoring the invisible. Every micro-particle analyzed in real-time with sub-millisecond precision.
             </p>

             {/* Technical Data Points */}
             <div className="space-y-8 max-w-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-6">
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">AQI Improvement</span>
                   <div className="flex items-center gap-3">
                      <span className="text-4xl font-black text-slate-900 tracking-tighter">+24%</span>
                      <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">YTD</span>
                   </div>
                </div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-6">
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Prediction Accuracy</span>
                   <span className="text-4xl font-black text-slate-900 tracking-tighter">98.4%</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-6">
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Processing Latency</span>
                   <div className="flex items-center gap-3">
                      <span className="text-4xl font-black text-slate-900 tracking-tighter">38ms</span>
                      <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                   </div>
                </div>
             </div>
          </div>

          {/* Right: The Luminous Prism Diagram (Contained Card) */}
          <div className="lg:col-span-6 relative h-[600px] flex items-center justify-center overflow-hidden bg-white rounded-[4rem] border border-slate-100 shadow-[0_40px_100px_rgba(0,0,0,0.03)]">
             
             {/* Background Glow */}
             <motion.div 
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute h-[300px] w-[300px] bg-cyan-50/30 rounded-full blur-[80px] opacity-40" 
             />

             {/* Technical Label (Top Left) */}
             <div className="absolute top-12 left-12">
                <div className="text-[10px] font-black text-slate-200 uppercase tracking-[0.4em] mb-1">Atmospheric.Prism.V4</div>
                <div className="h-[1px] w-12 bg-slate-100" />
             </div>

             {/* Main Diagram Cluster */}
             <div className="relative">
                {/* Core Assembly */}
                <motion.div 
                   animate={{ y: [0, -10, 0] }}
                   transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                   className="relative h-48 w-48 flex items-center justify-center"
                >
                   <div className="absolute inset-0 border border-slate-100 rounded-full" />
                   <div className="h-32 w-32 rounded-full bg-white/40 backdrop-blur-3xl border border-white flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.02)]">
                      <CloudFog size={48} className="text-cyan-500/50" />
                   </div>
                </motion.div>

                {/* Floating Data Prisms */}
                <motion.div 
                   initial={{ opacity: 0, x: -30 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   className="absolute top-1/2 left-[-60px] -translate-y-1/2 z-30"
                >
                   <div className="bg-white/90 backdrop-blur-2xl border border-slate-100 p-5 rounded-[2.5rem] shadow-[0_25px_50px_rgba(0,0,0,0.05)] flex flex-col items-center gap-3 w-32">
                      <div className="h-10 w-10 bg-cyan-50 rounded-2xl flex items-center justify-center text-cyan-500">
                         <Gauge size={20} />
                      </div>
                      <div className="text-center">
                         <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Latency</div>
                         <div className="text-xl font-black text-slate-900 tracking-tighter">38ms</div>
                      </div>
                   </div>
                </motion.div>

                <motion.div 
                   initial={{ opacity: 0, x: 30 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   className="absolute top-0 right-[-60px] z-30"
                >
                   <div className="bg-white/90 backdrop-blur-2xl border border-slate-100 p-5 rounded-[2.5rem] shadow-[0_25px_50px_rgba(0,0,0,0.05)] flex flex-col items-center gap-3 w-32">
                      <div className="h-10 w-10 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500">
                         <ShieldCheck size={20} />
                      </div>
                      <div className="text-center">
                         <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Confidence</div>
                         <div className="text-xl font-black text-slate-900 tracking-tighter">98.4%</div>
                      </div>
                   </div>
                </motion.div>

                <motion.div 
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   className="absolute bottom-[-60px] right-[10px] z-30"
                >
                   <div className="bg-white/90 backdrop-blur-2xl border border-slate-100 p-5 rounded-[2.5rem] shadow-[0_25px_50px_rgba(0,0,0,0.05)] flex flex-col items-center gap-3 w-32">
                      <div className="h-10 w-10 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500">
                         <Wind size={20} />
                      </div>
                      <div className="text-center">
                         <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">PM 2.5</div>
                         <div className="text-xl font-black text-slate-900 tracking-tighter">28 <span className="text-xs text-slate-400 font-bold">μg</span></div>
                      </div>
                   </div>
                </motion.div>
             </div>

             {/* Synchronization Label (Bottom Right) */}
             <div className="absolute bottom-12 right-12 flex items-center gap-3 opacity-40">
                <Sparkles size={20} className="text-cyan-400" />
                <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Synchronizing Live Data Streams</span>
             </div>

          </div>
        </div>
      </div>
    </section>
  );
}
