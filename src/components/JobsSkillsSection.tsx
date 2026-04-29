"use client";

import { motion } from "framer-motion";
import { Users, Search, Brain } from "lucide-react";

export default function JobsSkillsSection() {
  const stats = [
    { val: "14.5k", label: "JOBS CREATED" },
    { val: "120k", label: "LEARNERS ENROLLED" },
    { val: "85", label: "ACTIVE COURSES" },
    { val: "98%", label: "PLACEMENT RATE" },
    { val: "12 Days", label: "AVG PLACEMENT" },
    { val: "450+", label: "HIRING PARTNERS" },
  ];

  return (
    <section id="jobs" className="bg-slate-50 py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-[600px] bg-gradient-to-l from-emerald-100/50 to-transparent -z-10 blur-3xl" />
      
      <div className="container relative z-10 mx-auto px-6 max-w-[1300px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
          
          {/* Left Column: AI Matcher Window */}
          <div className="lg:col-span-5 relative">
             {/* Model Online Pill */}
             <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20">
                <div className="bg-white/80 backdrop-blur-md px-5 py-2 rounded-full shadow-lg border border-slate-100 flex items-center gap-3 transform -translate-y-1/2">
                   <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                   <span className="text-[10px] font-black text-slate-700 uppercase tracking-widest">Model: Online</span>
                </div>
             </div>

             <motion.div
               initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
               whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
               className="premium-card overflow-hidden relative"
             >
                {/* Window Header */}
                <div className="bg-slate-100/80 border-b border-slate-200/60 px-8 py-5 flex items-center justify-between">
                   <div className="flex gap-2">
                      <div className="h-3 w-3 rounded-full bg-red-400 shadow-sm" />
                      <div className="h-3 w-3 rounded-full bg-amber-400 shadow-sm" />
                      <div className="h-3 w-3 rounded-full bg-emerald-400 shadow-sm" />
                   </div>
                   <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary-500 animate-ping" />
                      ARJUN_AI_MATCHER_V2
                   </div>
                   <div className="h-8 w-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-primary-500">
                      <Brain size={14} />
                   </div>
                </div>

                {/* Window Content */}
                <div className="p-8 bg-white/60">
                   {/* Skill Scan */}
                   <div className="glass-panel rounded-2xl p-6 mb-8 relative overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-r from-orange-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="relative z-10 flex items-center justify-between mb-6">
                         <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-orange-100 to-orange-50 flex items-center justify-center text-orange-500 shadow-inner">
                               <Search size={20} className="animate-[spin_6s_linear_infinite]" />
                            </div>
                            <div>
                               <div className="text-sm font-black text-slate-800">Active Skill Scan</div>
                               <div className="text-[10px] font-bold text-slate-500 mt-1">Analyzing 14,824 profiles...</div>
                            </div>
                         </div>
                         <div className="flex gap-1 items-end h-10">
                            {[0.4, 0.6, 0.8, 1, 0.7, 0.5, 0.9, 0.3].map((h, i) => (
                               <motion.div 
                                 key={i} 
                                 initial={{ height: 0 }}
                                 animate={{ height: `${h * 100}%` }}
                                 transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse", delay: i * 0.1 }}
                                 className="w-1.5 bg-orange-400/40 rounded-full" 
                               />
                            ))}
                         </div>
                      </div>
                      <div className="space-y-2 relative z-10">
                         <div className="flex justify-between text-[9px] font-black text-slate-400 uppercase tracking-widest">
                            <span>Processing Batch A</span>
                            <span className="text-orange-500">84%</span>
                         </div>
                         <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner">
                            <motion.div 
                              initial={{ width: 0 }}
                              whileInView={{ width: "84%" }}
                              transition={{ duration: 1.5, delay: 0.5 }}
                              className="h-full bg-gradient-to-r from-orange-400 to-amber-400" 
                            />
                         </div>
                      </div>
                   </div>

                   {/* Live Placements */}
                   <div>
                      <div className="flex items-center justify-between mb-6">
                         <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Live Placements</h4>
                         <div className="flex items-center gap-2 bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full border border-emerald-100">
                            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-black">450 / sec</span>
                         </div>
                      </div>
                      <div className="space-y-4">
                         {[
                           { id: "8942", match: "Green Energy Tech", acc: "98%", color: "text-emerald-500", bg: "bg-emerald-50" },
                           { id: "5122", match: "Cloud Computing", acc: "88%", color: "text-blue-500", bg: "bg-blue-50" }
                         ].map((p, i) => (
                           <motion.div 
                             key={i} 
                             initial={{ opacity: 0, x: -20 }}
                             whileInView={{ opacity: 1, x: 0 }}
                             transition={{ delay: 0.2 + (i * 0.2) }}
                             className="flex items-center justify-between p-5 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow group cursor-default"
                           >
                              <div className="flex items-center gap-4">
                                 <div className={`h-10 w-10 rounded-xl ${p.bg} ${p.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                    <Users size={18} />
                                 </div>
                                 <div>
                                    <div className="text-xs font-black text-slate-800">Candidate ID: {p.id}</div>
                                    <div className="text-[10px] font-bold text-slate-500 mt-0.5">Matched: {p.match}</div>
                                 </div>
                              </div>
                              <div className="text-right">
                                 <div className={`text-sm font-black ${p.color}`}>{p.acc}</div>
                                 <div className="text-[8px] font-black text-slate-400 uppercase tracking-wider mt-0.5">Accuracy</div>
                              </div>
                           </motion.div>
                         ))}
                         {/* Placeholder */}
                         <div className="p-5 rounded-2xl border border-slate-100 bg-slate-50/50 flex items-center justify-between animate-pulse">
                            <div className="flex items-center gap-4">
                               <div className="h-10 w-10 rounded-xl bg-slate-200/60" />
                               <div className="space-y-2">
                                  <div className="h-2.5 w-24 bg-slate-200/60 rounded-full" />
                                  <div className="h-2 w-32 bg-slate-200/40 rounded-full" />
                               </div>
                            </div>
                            <div className="h-6 w-10 bg-slate-200/60 rounded-md" />
                         </div>
                      </div>
                   </div>
                </div>
             </motion.div>

             {/* Pipeline Latency Card */}
             <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-[40%] -left-12 -translate-y-1/2 z-20"
             >
                <div className="bg-slate-800 text-white p-6 rounded-[2rem] shadow-[0_20px_40px_rgba(0,0,0,0.2)] border border-slate-700">
                   <div className="text-[9px] font-black uppercase tracking-widest mb-1 text-slate-400">Pipeline Latency</div>
                   <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">4ms</div>
                </div>
             </motion.div>
          </div>

          {/* Right Column: Content */}
          <div className="lg:col-span-7 mt-16 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-8">
                 <span className="text-[11px] font-black text-orange-500 uppercase tracking-[0.4em]">Workforce Transformation</span>
                 <div className="h-0.5 w-12 bg-orange-400" />
              </div>
              
              <h2 className="text-5xl lg:text-7xl font-black text-slate-800 tracking-tighter mb-8 leading-[1.1]">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500">Jobs & Skills</span>
              </h2>
              
              <p className="text-slate-500 text-lg lg:text-xl leading-relaxed mb-16 max-w-2xl font-medium">
                An intelligent employment ecosystem matching youth with emerging job markets through AI-driven skill assessment and personalized upskilling pathways. We actively bridge the gap between rural talent and global tech demands.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 relative">
                 <div className="absolute inset-0 bg-gradient-to-br from-orange-400/5 to-transparent blur-3xl -z-10 rounded-full" />
                 {stats.map((s, i) => (
                   <motion.div 
                     key={i} 
                     whileHover={{ y: -5, scale: 1.02 }}
                     className="glass-panel rounded-3xl p-6 group hover:bg-white/90 transition-all cursor-default"
                   >
                      <div className="text-3xl lg:text-4xl font-black text-slate-800 mb-2 group-hover:text-orange-500 transition-colors tracking-tighter">{s.val}</div>
                      <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed">{s.label}</div>
                   </motion.div>
                 ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
