"use client";

import { motion } from "framer-motion";
import { Activity, Cpu, Network, Shield, Database, Terminal, ChevronRight } from "lucide-react";

export default function InnovationLab() {
  const stats = [
    { val: "3.5M+", label: "DATASETS ANALYZED" },
    { val: "4", label: "OPEN MODELS" },
    { val: "32", label: "RESEARCH PAPERS" },
    { val: "12", label: "PATENTS FILED" },
    { val: "8", label: "GLOBAL PARTNERS" },
    { val: "98%", label: "MODEL ACCURACY" },
  ];

  const cards = [
    { title: "Urban AI & MIT", desc: "Joint research with MIT Media Lab on smart city infrastructure.", icon: <Network size={24} /> },
    { title: "Open-Source Models", desc: "Developing accessible pollution and climate prediction models.", icon: <Cpu size={24} /> },
    { title: "AI Ethics Framework", desc: "Building secure, unbiased governance structures for public AI.", icon: <Shield size={24} /> },
    { title: "Predictive Governance", desc: "Data-driven policy planning systems for regional development.", icon: <Database size={24} /> },
  ];

  return (
    <section id="innovation" className="bg-dark-900 py-32 relative overflow-hidden text-white border-y border-white/5">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.08] mix-blend-overlay"></div>

      <div className="container relative z-10 mx-auto px-6 max-w-[1300px]">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center mb-32">
          
          {/* Left Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-[10px] font-black tracking-widest uppercase mb-10 backdrop-blur-md">
                 <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                 Innovation Lab
              </div>
              
              <h2 className="text-5xl lg:text-7xl font-black text-white tracking-tighter mb-8 leading-[1.1]">
                Research & <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-300">Innovation</span>
              </h2>
              
              <p className="text-slate-300 text-lg lg:text-xl leading-relaxed mb-16 max-w-2xl font-medium">
                A dedicated research wing collaborating with global institutions to develop novel AI applications for environmental monitoring, labor market intelligence, and public governance.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                 {stats.map((s, i) => (
                   <motion.div 
                     key={i} 
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: i * 0.1 }}
                     className="bg-dark-800/40 border border-white/5 rounded-3xl p-6 group hover:bg-dark-700/60 hover:border-emerald-500/30 transition-all duration-300 backdrop-blur-sm relative overflow-hidden"
                   >
                      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="relative z-10">
                         <div className="text-3xl font-black text-white mb-2 tracking-tighter">{s.val}</div>
                         <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">{s.label}</div>
                      </div>
                   </motion.div>
                 ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Labs Dashboard */}
          <div className="lg:col-span-5 relative mt-16 lg:mt-0">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-emerald-500/20 to-blue-500/20 blur-3xl -z-10 rounded-full animate-pulse-slow" />
             
             <motion.div
               initial={{ opacity: 0, scale: 0.95, rotateY: -10 }}
               whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 1, type: "spring" }}
               style={{ perspective: 1000 }}
               className="bg-dark-800/90 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden"
             >
                {/* Header */}
                <div className="bg-dark-900/50 border-b border-white/5 px-8 py-5 flex items-center justify-between">
                   <div className="flex gap-2">
                      <div className="h-3 w-3 rounded-full bg-red-400/80 shadow-[0_0_10px_rgba(248,113,113,0.5)]" />
                      <div className="h-3 w-3 rounded-full bg-amber-400/80 shadow-[0_0_10px_rgba(251,191,36,0.5)]" />
                      <div className="h-3 w-3 rounded-full bg-emerald-400/80 shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
                   </div>
                   <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2">
                     <Terminal size={12} className="text-emerald-400" />
                     ARJUN_LABS // TRAINING_V2
                   </div>
                </div>

                {/* Content */}
                <div className="p-8">
                   {/* Optimization Graph */}
                   <div className="bg-dark-900/60 rounded-3xl p-6 border border-white/5 mb-8 flex items-center gap-8 relative overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="flex-grow relative z-10">
                         <div className="flex justify-between mb-6">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Optimization</span>
                            <div className="flex items-center gap-2 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                               <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                               <span className="text-[9px] font-black text-emerald-400">LIVE</span>
                            </div>
                         </div>
                         <div className="h-24 w-full flex items-end gap-1.5">
                            {[0.4, 0.5, 0.6, 0.4, 0.3, 0.5, 0.7, 0.8, 0.6, 0.7, 0.9, 0.6].map((h, i) => (
                               <motion.div 
                                 key={i} 
                                 initial={{ height: 0 }}
                                 animate={{ height: `${h * 100}%` }}
                                 transition={{ duration: 1, delay: i * 0.1 }}
                                 className="flex-1 bg-gradient-to-t from-emerald-500/20 to-emerald-400/60 rounded-t-sm" 
                               />
                            ))}
                         </div>
                      </div>
                      <div className="h-28 w-28 rounded-[2rem] bg-dark-800/80 border border-white/10 flex flex-col items-center justify-center relative z-10 shadow-inner group-hover:border-emerald-500/30 transition-colors">
                         <div className="text-3xl font-black text-white tracking-tighter">98%</div>
                         <div className="text-[8px] font-bold text-emerald-400 uppercase tracking-widest mt-1">Accuracy</div>
                      </div>
                   </div>

                   {/* Processing Bar */}
                   <div className="mb-10">
                      <div className="flex items-center gap-3 mb-4">
                         <Activity size={16} className="text-emerald-400" />
                         <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Processing: 2.5M Datasets</span>
                      </div>
                      <div className="h-2 w-full bg-dark-900 rounded-full overflow-hidden shadow-inner">
                         <motion.div 
                           initial={{ width: 0 }}
                           whileInView={{ width: "70%" }}
                           transition={{ duration: 1.5, delay: 0.5 }}
                           className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 relative" 
                         >
                            <div className="absolute top-0 right-0 bottom-0 w-20 bg-gradient-to-r from-transparent to-white/30 animate-[translateX_2s_infinite]" />
                         </motion.div>
                      </div>
                   </div>

                   {/* Grid Section */}
                   <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                      <div className="md:col-span-4 space-y-6">
                         <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-white/10 pb-3">Network</div>
                         {[{ val: 8, l: "Partners" }, { val: 32, l: "Papers" }, { val: 12, l: "Patents" }].map((n, i) => (
                            <div key={i} className="group">
                               <div className="text-2xl font-black text-white group-hover:text-emerald-400 transition-colors tracking-tighter">{n.val}</div>
                               <div className="text-[9px] font-bold text-slate-500 uppercase mt-0.5">{n.l}</div>
                            </div>
                         ))}
                      </div>
                      <div className="md:col-span-8 space-y-5">
                         <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-white/10 pb-3">Active Architectures</div>
                         {[
                           { name: "Urban AI & MIT", status: "ONLINE", val: 80, color: "from-blue-600 to-blue-400" },
                           { name: "Open-Source Models", status: "SYNCING", val: 40, color: "from-emerald-600 to-emerald-400" },
                           { name: "AI Ethics Framework", status: "ENFORCED", val: 100, color: "from-purple-600 to-purple-400" }
                         ].map((a, i) => (
                           <div key={i} className="group cursor-default">
                              <div className="flex justify-between mb-3">
                                 <span className="text-[11px] font-bold text-slate-300 group-hover:text-white transition-colors">{a.name}</span>
                                 <span className="text-[8px] font-black text-slate-500 uppercase tracking-wider">{a.status}</span>
                              </div>
                              <div className="h-1.5 w-full bg-dark-900 rounded-full overflow-hidden">
                                 <motion.div 
                                   initial={{ width: 0 }}
                                   whileInView={{ width: `${a.val}%` }}
                                   transition={{ duration: 1, delay: 0.5 + (i * 0.2) }}
                                   className={`h-full bg-gradient-to-r ${a.color}`} 
                                 />
                              </div>
                           </div>
                         ))}
                      </div>
                   </div>
                </div>
             </motion.div>
          </div>
        </div>

        {/* Bottom Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
           <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-500/5 blur-3xl -z-10" />
           {cards.map((c, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.15 }}
               whileHover={{ y: -8, scale: 1.02 }}
               className="bg-dark-800/40 border border-white/5 rounded-[2rem] p-8 group hover:bg-dark-700/80 hover:border-emerald-500/30 transition-all duration-300 cursor-pointer backdrop-blur-sm relative overflow-hidden"
             >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                   <div className="h-14 w-14 rounded-2xl bg-dark-900 flex items-center justify-center text-slate-400 group-hover:text-emerald-400 group-hover:shadow-[0_0_20px_rgba(52,211,153,0.3)] border border-white/5 transition-all duration-300 mb-8">
                      {c.icon}
                   </div>
                   <h4 className="text-xl font-black text-white mb-3 tracking-tight group-hover:text-emerald-300 transition-colors">{c.title}</h4>
                   <p className="text-sm text-slate-400 font-medium leading-relaxed">{c.desc}</p>
                </div>
             </motion.div>
           ))}
        </div>

      </div>
    </section>
  );
}
