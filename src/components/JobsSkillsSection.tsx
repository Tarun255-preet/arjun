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
    <section id="jobs" className="bg-slate-950 py-32 relative overflow-hidden">
      
      {/* Background Decorative Element */}
      <div className="absolute bottom-0 left-0 w-[60%] h-[60%] bg-orange-500/5 blur-[150px] -z-10" />

      <div className="container relative z-10 mx-auto px-6 max-w-[1300px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
          
          {/* Left Column: AI Matcher Window */}
          <div className="lg:col-span-5 relative">
             {/* Model Online Pill */}
             <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20">
                <div className="bg-slate-900/80 backdrop-blur-md px-5 py-2 rounded-full shadow-2xl border border-white/10 flex items-center gap-3 transform -translate-y-1/2">
                   <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                   <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Model: Online</span>
                </div>
             </div>

             <motion.div
               initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
               whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
               className="bg-slate-900 border border-white/10 rounded-[3rem] overflow-hidden relative shadow-[0_0_80px_rgba(0,0,0,0.5)]"
             >
                {/* Window Header */}
                <div className="bg-white/5 border-b border-white/5 px-8 py-5 flex items-center justify-between">
                   <div className="flex gap-2">
                      <div className="h-3 w-3 rounded-full bg-red-400/50 shadow-sm" />
                      <div className="h-3 w-3 rounded-full bg-amber-400/50 shadow-sm" />
                      <div className="h-3 w-3 rounded-full bg-emerald-400/50 shadow-sm" />
                   </div>
                   <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-ping" />
                      ARJUN_AI_MATCHER_V2
                   </div>
                   <div className="h-8 w-8 rounded-lg bg-white/5 shadow-sm flex items-center justify-center text-orange-400">
                      <Brain size={14} />
                   </div>
                </div>

                {/* Window Content */}
                <div className="p-8">
                   {/* Skill Scan */}
                   <div className="bg-white/5 border border-white/5 rounded-2xl p-6 mb-8 relative overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="relative z-10 flex items-center justify-between mb-6">
                         <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400 shadow-inner border border-orange-500/20">
                               <Search size={20} className="animate-[spin_6s_linear_infinite]" />
                            </div>
                            <div>
                               <div className="text-sm font-black text-white">Active Skill Scan</div>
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
                                 className="w-1.5 bg-orange-500/40 rounded-full" 
                               />
                            ))}
                         </div>
                      </div>
                      <div className="space-y-2 relative z-10">
                         <div className="flex justify-between text-[9px] font-black text-slate-500 uppercase tracking-widest">
                            <span>Processing Batch A</span>
                            <span className="text-orange-400">84%</span>
                         </div>
                         <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden shadow-inner">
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
                         <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Live Placements</h4>
                         <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/20">
                            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-black">450 / sec</span>
                         </div>
                      </div>
                      <div className="space-y-4">
                         {[
                           { id: "8942", match: "Green Energy Tech", acc: "98%", color: "text-emerald-400", bg: "bg-emerald-500/10", borderColor: "border-emerald-500/20" },
                           { id: "5122", match: "Cloud Computing", acc: "88%", color: "text-blue-400", bg: "bg-blue-500/10", borderColor: "border-blue-500/20" }
                         ].map((p, i) => (
                           <motion.div 
                             key={i} 
                             initial={{ opacity: 0, x: -20 }}
                             whileInView={{ opacity: 1, x: 0 }}
                             transition={{ delay: 0.2 + (i * 0.2) }}
                             className={`flex items-center justify-between p-5 rounded-2xl border border-white/5 bg-white/5 shadow-2xl hover:border-white/10 transition-all group cursor-default`}
                           >
                              <div className="flex items-center gap-4">
                                 <div className={`h-10 w-10 rounded-xl ${p.bg} ${p.color} border ${p.borderColor} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                    <Users size={18} />
                                 </div>
                                 <div>
                                    <div className="text-xs font-black text-white">Candidate ID: {p.id}</div>
                                    <div className="text-[10px] font-bold text-slate-500 mt-0.5">Matched: {p.match}</div>
                                 </div>
                              </div>
                              <div className="text-right">
                                 <div className={`text-sm font-black ${p.color}`}>{p.acc}</div>
                                 <div className="text-[8px] font-black text-slate-600 uppercase tracking-wider mt-0.5">Accuracy</div>
                              </div>
                           </motion.div>
                         ))}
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
                <div className="bg-slate-800 text-white p-6 rounded-[2rem] shadow-2xl border border-white/10">
                   <div className="text-[9px] font-black uppercase tracking-widest mb-1 text-slate-500">Pipeline Latency</div>
                   <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400">4ms</div>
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
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-orange-500/20 bg-orange-500/10 text-orange-400 text-[10px] font-black tracking-widest uppercase mb-10">
                 <span className="tracking-[0.4em]">Workforce Transformation</span>
                 <div className="h-0.5 w-12 bg-orange-500" />
              </div>
              
              <h2 className="text-5xl lg:text-7xl font-black text-white tracking-tighter mb-8 leading-[1.1]">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400">Jobs & Skills</span>
              </h2>
              
              <p className="text-slate-400 text-lg lg:text-xl leading-relaxed mb-16 max-w-2xl font-medium">
                An intelligent employment ecosystem matching youth with emerging job markets through AI-driven skill assessment.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 relative">
                 {stats.map((s, i) => (
                   <motion.div 
                     key={i} 
                     whileHover={{ y: -5, scale: 1.02 }}
                     className="bg-white/5 border border-white/5 rounded-3xl p-6 group hover:border-orange-500/30 transition-all cursor-default"
                   >
                      <div className="text-3xl lg:text-4xl font-black text-white mb-2 group-hover:text-orange-400 transition-colors tracking-tighter">{s.val}</div>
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
