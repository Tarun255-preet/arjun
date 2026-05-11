"use client";

import { motion } from "framer-motion";
import { Database, Globe, Network, Server, Activity } from "lucide-react";

export default function StateNetworkSection() {
  const nodes = [
    { name: "CHANDIGARH HQ", uptime: "99.99%" },
    { name: "GURUGRAM AI CORE", uptime: "99.95%" },
    { name: "FARIDABAD EDGE", uptime: "99.90%" },
    { name: "PANCHKULA LAB", uptime: "99.99%" },
  ];

  return (
    <section id="network" className="bg-slate-950 py-32 relative overflow-hidden">
      
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-0 w-[50%] h-[50%] bg-blue-500/5 blur-[150px] -z-10" />

      <div className="container relative z-10 flex justify-start mx-auto px-6 max-w-[1300px]">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring" }}
          className="bg-slate-900 border border-white/10 p-12 md:p-16 max-w-[600px] w-full relative overflow-hidden rounded-[4rem] shadow-[0_0_100px_rgba(0,0,0,0.5)]"
        >

           {/* Header */}
           <div className="mb-14 relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 text-slate-400 text-[10px] font-black tracking-widest uppercase mb-6 border border-white/10">
                 <Network size={12} className="text-emerald-400" />
                 Distributed Architecture
              </div>
              <h2 className="text-5xl font-black text-white tracking-tighter leading-[1.1]">Haryana State Network</h2>
           </div>

           {/* Orbital Visualization */}
           <div className="relative aspect-[4/3] bg-slate-950 rounded-[40px] border border-white/5 flex items-center justify-center mb-14 overflow-hidden shadow-2xl">
              {/* Orbital Rings */}
              <div className="absolute h-[340px] w-[340px] border border-white/5 rounded-full" />
              <div className="absolute h-[240px] w-[240px] border border-dashed border-white/10 rounded-full" />
              
              {/* Orbiting Dot */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute h-[240px] w-[240px]"
              >
                 <div className="absolute top-0 left-1/2 -translate-x-1/2 h-4 w-4 rounded-full bg-emerald-500 border-[3px] border-slate-900 shadow-[0_0_15px_rgba(16,185,129,0.8)]" />
              </motion.div>

              {/* Central Core */}
              <div className="relative z-10 h-28 w-28 rounded-full bg-slate-900 shadow-2xl flex items-center justify-center border border-white/10">
                 <div className="absolute inset-0 rounded-full border border-emerald-500/20 animate-ping opacity-20" />
                 <div className="h-20 w-20 rounded-full bg-gradient-to-br from-emerald-500/10 to-blue-500/10 flex items-center justify-center text-emerald-400 shadow-inner">
                    <Database size={36} strokeWidth={1.5} />
                 </div>
              </div>

              {/* Orbital Nodes */}
              <div className="absolute inset-0">
                 <motion.div 
                   whileHover={{ scale: 1.1 }}
                   className="absolute top-[18%] left-[22%] h-14 w-14 rounded-2xl bg-slate-900 shadow-2xl border border-white/10 flex items-center justify-center text-emerald-400 cursor-pointer"
                 >
                    <Globe size={22} strokeWidth={2} />
                 </motion.div>
                 <motion.div 
                   whileHover={{ scale: 1.1 }}
                   className="absolute top-[22%] right-[20%] h-14 w-14 rounded-2xl bg-slate-900 shadow-2xl border border-white/10 flex items-center justify-center text-blue-400 cursor-pointer"
                 >
                    <Server size={22} strokeWidth={2} />
                 </motion.div>
                 <motion.div 
                   whileHover={{ scale: 1.1 }}
                   className="absolute bottom-[22%] left-[28%] h-14 w-14 rounded-2xl bg-slate-900 shadow-2xl border border-white/10 flex items-center justify-center text-blue-400 cursor-pointer"
                 >
                    <Network size={22} strokeWidth={2} />
                 </motion.div>
                 <motion.div 
                   whileHover={{ scale: 1.1 }}
                   className="absolute bottom-[18%] right-[28%] h-14 w-14 rounded-2xl bg-slate-900 shadow-2xl border border-white/10 flex items-center justify-center text-emerald-400 cursor-pointer"
                 >
                    <Activity size={22} strokeWidth={2} />
                 </motion.div>
              </div>
           </div>

           {/* Nodes Grid */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-5 relative z-10">
              {nodes.map((node, i) => (
                <div key={i} className="bg-white/5 rounded-3xl p-6 border border-white/5 shadow-2xl flex items-center justify-between group hover:border-emerald-500/30 transition-all duration-300">
                   <div>
                      <div className="text-[10px] font-black text-slate-400 tracking-widest mb-2 uppercase leading-none">{node.name}</div>
                      <div className="flex items-center gap-2">
                         <span className="text-xl font-black text-emerald-400 leading-none">{node.uptime}</span>
                         <span className="text-[8px] font-bold text-slate-600 uppercase tracking-widest leading-none mt-1">Uptime</span>
                      </div>
                   </div>
                   <div className="h-4 w-4 rounded-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.8)] group-hover:scale-125 transition-transform" />
                </div>
              ))}
           </div>
        </motion.div>
      </div>
    </section>
  );
}
