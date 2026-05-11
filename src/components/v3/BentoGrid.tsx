"use client";

import { motion } from "framer-motion";
import { Leaf, Users, GraduationCap, Activity, Globe, MessageSquare, Zap } from "lucide-react";
import AirQualityDashboard from "../AirQualityDashboard";

export default function BentoGrid() {
  return (
    <section className="pb-32 bg-slate-950">
      <div className="container mx-auto px-6 max-w-[1400px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Main Air Quality Tile */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-8 bg-slate-900/40 backdrop-blur-xl border border-white/5 rounded-[3rem] p-8 overflow-hidden group relative"
          >
            <div className="flex items-center justify-between mb-8 relative z-10">
               <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                     <Leaf size={24} />
                  </div>
                  <div>
                     <h3 className="text-xl font-black text-white leading-none">Environmental Pulse</h3>
                     <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mt-2">Real-time Atmospheric Intelligence</p>
                  </div>
               </div>
               <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Live Sync</span>
               </div>
            </div>
            
            <div className="relative z-10">
               <AirQualityDashboard />
            </div>

            {/* Decorative Background Element */}
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-emerald-500/5 rounded-full blur-[80px] group-hover:bg-emerald-500/10 transition-colors" />
          </motion.div>

          {/* Jobs & Economic Tile */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-4 bg-slate-900/40 backdrop-blur-xl border border-white/5 rounded-[3rem] p-8 flex flex-col justify-between group"
          >
            <div>
               <div className="h-12 w-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 border border-blue-500/20 mb-6">
                  <Users size={24} />
               </div>
               <h3 className="text-2xl font-black text-white mb-3">Economic Engine</h3>
               <p className="text-sm text-slate-400 font-medium leading-relaxed">
                  Directing talent flows to high-growth sectors through AI-driven demand forecasting.
               </p>
            </div>
            
            <div className="mt-12 space-y-4">
               {[
                 { label: "Placements This Month", val: "1,240+", trend: "+12%" },
                 { label: "Active Employer Nodes", val: "450", trend: "Stable" }
               ].map((s, i) => (
                 <div key={i} className="bg-white/5 p-4 rounded-2xl border border-white/5 group-hover:border-blue-500/30 transition-all">
                    <div className="text-[9px] text-slate-500 uppercase font-black tracking-widest mb-1">{s.label}</div>
                    <div className="flex items-center justify-between">
                       <span className="text-xl font-black text-white">{s.val}</span>
                       <span className="text-[10px] font-bold text-blue-400">{s.trend}</span>
                    </div>
                 </div>
               ))}
            </div>
          </motion.div>

          {/* Skills & Evolution Tile */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-5 bg-slate-900/40 backdrop-blur-xl border border-white/5 rounded-[3rem] p-8 group"
          >
             <div className="flex items-center gap-4 mb-8">
                <div className="h-12 w-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-500 border border-purple-500/20">
                   <GraduationCap size={24} />
                </div>
                <h3 className="text-xl font-black text-white">Skill Evolution</h3>
             </div>
             
             <div className="space-y-6">
                <p className="text-sm text-slate-400 font-medium">
                   Adaptive learning paths designed to bridge the gap between rural potential and global demand.
                </p>
                <div className="grid grid-cols-2 gap-4">
                   <div className="bg-purple-500/10 p-5 rounded-[2rem] border border-purple-500/20">
                      <div className="text-2xl font-black text-purple-400">82%</div>
                      <div className="text-[8px] text-slate-500 uppercase font-bold mt-1">Retention</div>
                   </div>
                   <div className="bg-emerald-500/10 p-5 rounded-[2rem] border border-emerald-500/20">
                      <div className="text-2xl font-black text-emerald-400">12k</div>
                      <div className="text-[8px] text-slate-500 uppercase font-bold mt-1">Certified</div>
                   </div>
                </div>
             </div>
          </motion.div>

          {/* System Analytics Tile (Interactive) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-4 bg-slate-900/40 backdrop-blur-xl border border-white/5 rounded-[3rem] p-8 flex flex-col justify-between"
          >
             <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">System Health</span>
                <Activity size={16} className="text-emerald-500 animate-pulse" />
             </div>
             <div className="flex-1 flex items-center justify-center py-4">
                <div className="w-full space-y-3">
                   {[60, 45, 80, 55].map((w, i) => (
                     <div key={i} className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${w}%` }}
                          transition={{ duration: 1, delay: i * 0.1 }}
                          className="h-full bg-emerald-500/50"
                        />
                     </div>
                   ))}
                </div>
             </div>
             <div className="mt-6 flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                   <Zap size={14} />
                </div>
                <span className="text-xs font-bold text-white">Optimized Efficiency</span>
             </div>
          </motion.div>

          {/* Social/Community Tile */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="md:col-span-3 bg-emerald-600 rounded-[3rem] p-8 flex flex-col justify-between text-white"
          >
             <MessageSquare size={32} />
             <div>
                <h3 className="text-xl font-black mb-2">Join the Mission</h3>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-6">1.2M+ Citizens Connected</p>
                <button className="w-full bg-white text-emerald-600 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-transform">
                   Get Involved
                </button>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
