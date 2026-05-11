"use client";

import { motion } from "framer-motion";
import { ChevronRight, Activity, Cloud, Zap } from "lucide-react";

export default function CleanAirSection() {
  const stats = [
    { val: "1,240", label: "IOT SENSORS ACTIVE" },
    { val: "24%", label: "AQI IMPROVEMENT" },
    { val: "98%", label: "PREDICTION ACCURACY" },
    { val: "50k+", label: "DATA POINTS / SEC" },
    { val: "< 2ms", label: "PROCESSING LATENCY" },
    { val: "12", label: "CORRIDORS MAPPED" },
  ];

  const features = [
    "AI-optimized traffic rerouting during high-pollution events",
    "Industrial emission scheduling via deep learning predictive models",
    "Real-time citizen alert system reaching over 2M+ residents",
  ];

  return (
    <section id="clean-air" className="bg-transparent py-32 relative overflow-hidden text-slate-100">
      
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[var(--primary)] opacity-10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[var(--accent)] opacity-10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/4 pointer-events-none" />
      
      <div className="container relative z-10 mx-auto px-6 max-w-[1300px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-8">
                 <div className="h-0.5 w-12 bg-[var(--primary)]" />
                 <span className="text-[10px] font-black text-[var(--primary)] uppercase tracking-[0.4em]">Environmental Intelligence</span>
              </div>
              
              <h2 className="text-5xl lg:text-7xl font-black text-white tracking-tighter mb-8 leading-[1.1]">
                AI for <span className="text-gradient">Clean Air</span>
              </h2>
              
              <p className="text-slate-400 text-lg lg:text-xl leading-relaxed mb-16 max-w-2xl font-medium">
                Deploying a cutting-edge network of highly sensitive IoT atmospheric nodes and satellite-linked AI models.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
                 {stats.map((s, i) => (
                   <motion.div 
                     key={i} 
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: i * 0.1 }}
                     className="premium-card p-6 group hover:bg-white/5 transition-all cursor-default"
                   >
                      <div className="text-3xl font-black text-[var(--primary)] mb-3 group-hover:scale-110 transition-transform origin-left">{s.val}</div>
                      <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest leading-none">{s.label}</div>
                   </motion.div>
                 ))}
              </div>

              {/* Feature List */}
              <div className="space-y-5">
                 {features.map((f, i) => (
                   <div key={i} className="flex items-center gap-5 group cursor-default">
                      <div className="h-10 w-10 rounded-full bg-[var(--primary-glow)] flex items-center justify-center text-[var(--primary)] border border-[var(--primary)]/20 group-hover:bg-[var(--primary)] group-hover:text-white group-hover:scale-110 transition-all shadow-xl">
                         <ChevronRight size={18} />
                      </div>
                      <span className="text-base font-bold text-slate-400 group-hover:text-white transition-colors tracking-tight">{f}</span>
                   </div>
                 ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Orbital Visual */}
          <div className="lg:col-span-5 relative mt-10 lg:mt-0">
             <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 1 }}
               className="relative flex items-center justify-center aspect-square"
             >
                {/* Orbital Rings */}
                <div className="absolute inset-0 border border-white/5 rounded-full animate-[spin_30s_linear_infinite]" />
                <div className="absolute inset-[15%] border border-white/5 rounded-full animate-[spin_20s_linear_infinite_reverse]" />
                <div className="absolute inset-[30%] border border-[var(--primary)]/10 rounded-full" />
                
                {/* Scanning Beam */}
                <div className="absolute inset-0 bg-gradient-conic from-[var(--primary)]/10 via-transparent to-transparent rounded-full animate-[spin_8s_linear_infinite] opacity-30 blur-xl" />

                {/* Central Icon */}
                <div className="relative z-10 h-32 w-32 rounded-full bg-[var(--primary)] flex items-center justify-center shadow-[0_0_50px_var(--primary-glow)] border-4 border-slate-900 overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/20 animate-pulse-slow" />
                   <Cloud size={56} className="text-white drop-shadow-lg" />
                </div>

                {/* Floating Metrics */}
                <motion.div 
                   className="absolute top-[5%] left-0 z-20"
                   animate={{ y: [0, -10, 0] }}
                   transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                   <div className="bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-3xl p-5 flex items-center gap-5 shadow-2xl">
                      <div className="h-12 w-12 rounded-2xl bg-[var(--primary-glow)] flex items-center justify-center text-[var(--primary)] border border-[var(--primary)]/20 shadow-inner">
                         <Activity size={24} />
                      </div>
                      <div>
                         <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">AQI Level</div>
                         <div className="text-xl font-black text-white">42 <span className="text-[var(--primary)] text-[11px] ml-1 uppercase tracking-wider">(Good)</span></div>
                      </div>
                   </div>
                </motion.div>

                <motion.div 
                   className="absolute bottom-[20%] right-[-5%] z-20"
                   animate={{ y: [0, 10, 0] }}
                   transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                   <div className="bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-3xl p-5 flex items-center gap-5 shadow-2xl">
                      <div className="h-12 w-12 rounded-2xl bg-[var(--accent)]/10 flex items-center justify-center text-[var(--accent)] border border-[var(--accent)]/20 shadow-inner">
                         <Zap size={24} />
                      </div>
                      <div>
                         <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Grid Status</div>
                         <div className="text-base font-black text-white flex items-center gap-2">
                            <div className="h-2.5 w-2.5 rounded-full bg-[var(--accent)] animate-pulse shadow-[0_0_10px_var(--accent)]" />
                            OPTIMAL
                         </div>
                      </div>
                   </div>
                </motion.div>

                {/* Satellite Nodes */}
                {[0, 120, 240].map((deg, i) => (
                   <div 
                      key={i}
                      className="absolute h-4 w-4 rounded-full bg-[var(--primary)] shadow-[0_0_15px_var(--primary)] border border-white/20"
                      style={{ 
                        transform: `rotate(${deg}deg) translateX(180px) rotate(-${deg}deg)` 
                      }}
                   />
                ))}

             </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
