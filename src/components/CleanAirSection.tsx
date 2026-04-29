"use client";

import { motion } from "framer-motion";
import { ChevronRight, Activity, Cloud, Zap, LayoutGrid } from "lucide-react";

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
    <section id="clean-air" className="bg-dark-900 py-32 relative overflow-hidden text-white border-y border-white/5">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/4 pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.08] mix-blend-overlay"></div>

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
                 <div className="h-0.5 w-12 bg-blue-500" />
                 <span className="text-[11px] font-black text-blue-400 uppercase tracking-[0.4em]">Environmental Intelligence</span>
              </div>
              
              <h2 className="text-5xl lg:text-7xl font-black text-white tracking-tighter mb-8 leading-[1.1]">
                AI for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Clean Air</span>
              </h2>
              
              <p className="text-slate-300 text-lg lg:text-xl leading-relaxed mb-16 max-w-2xl font-medium">
                Deploying a cutting-edge network of highly sensitive IoT atmospheric nodes and satellite-linked AI models. 
                We monitor, predict, and actively mitigate air pollution across Haryana's industrial corridors and urban 
                centers in real-time, executing automated filtration and emission scheduling protocols.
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
                     className="bg-dark-800/50 border border-white/5 rounded-3xl p-6 group hover:bg-dark-700/80 hover:border-blue-500/30 transition-all duration-300 backdrop-blur-sm"
                   >
                      <div className="text-3xl font-black text-blue-400 mb-3 group-hover:scale-110 transition-transform origin-left">{s.val}</div>
                      <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none">{s.label}</div>
                   </motion.div>
                 ))}
              </div>

              {/* Feature List */}
              <div className="space-y-5">
                 {features.map((f, i) => (
                   <div key={i} className="flex items-center gap-5 group cursor-default">
                      <div className="h-10 w-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20 group-hover:bg-blue-500 group-hover:text-white group-hover:scale-110 transition-all shadow-lg">
                         <ChevronRight size={18} />
                      </div>
                      <span className="text-base font-bold text-slate-300 group-hover:text-white transition-colors tracking-tight">{f}</span>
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
                <div className="absolute inset-0 border border-white/10 rounded-full animate-[spin_30s_linear_infinite]" />
                <div className="absolute inset-[15%] border border-white/10 rounded-full animate-[spin_20s_linear_infinite_reverse]" />
                <div className="absolute inset-[30%] border border-blue-500/20 rounded-full" />
                
                {/* Scanning Beam */}
                <div className="absolute inset-0 bg-gradient-conic from-blue-500/30 via-transparent to-transparent rounded-full animate-[spin_8s_linear_infinite] opacity-50 blur-xl" />

                {/* Central Icon */}
                <div className="relative z-10 h-32 w-32 rounded-full bg-blue-600 flex items-center justify-center shadow-[0_0_80px_-10px_rgba(37,99,235,0.8)] border-4 border-blue-300/30 overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/20 animate-pulse-slow" />
                   <Cloud size={56} className="text-white drop-shadow-lg" />
                </div>

                {/* Floating Metrics */}
                {/* AQI Level */}
                <motion.div 
                  className="absolute top-[5%] left-0 z-20"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                   <div className="bg-dark-800/90 backdrop-blur-xl border border-white/10 rounded-3xl p-5 flex items-center gap-5 shadow-2xl">
                      <div className="h-12 w-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20 shadow-inner">
                         <Activity size={24} />
                      </div>
                      <div>
                         <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">AQI Level</div>
                         <div className="text-xl font-black text-white">42 <span className="text-blue-400 text-[11px] ml-1 uppercase tracking-wider">(Good)</span></div>
                      </div>
                   </div>
                </motion.div>

                {/* Grid Status */}
                <motion.div 
                  className="absolute bottom-[20%] right-[-5%] z-20"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                   <div className="bg-dark-900/90 backdrop-blur-xl border border-white/10 rounded-3xl p-5 flex items-center gap-5 shadow-2xl">
                      <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20 shadow-inner">
                         <Zap size={24} />
                      </div>
                      <div>
                         <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Grid Status</div>
                         <div className="text-base font-black text-white flex items-center gap-2">
                            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                            OPTIMAL
                         </div>
                      </div>
                   </div>
                </motion.div>

                {/* PM 2.5 */}
                <motion.div 
                  className="absolute bottom-[-5%] left-[10%] z-20"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                >
                   <div className="bg-orange-950/40 backdrop-blur-xl border border-orange-500/20 rounded-3xl p-5 flex items-center gap-5 shadow-2xl">
                      <div className="h-12 w-12 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-400 border border-orange-500/20 shadow-inner">
                         <LayoutGrid size={24} />
                      </div>
                      <div>
                         <div className="text-[9px] font-bold text-orange-200/60 uppercase tracking-widest mb-1">PM 2.5 Density</div>
                         <div className="text-xl font-black text-white">28 <span className="text-orange-400 text-[11px] ml-1">μg/m³</span></div>
                      </div>
                   </div>
                </motion.div>

                {/* Satellite Nodes */}
                {[0, 120, 240].map((deg, i) => (
                  <div 
                    key={i}
                    className="absolute h-4 w-4 rounded-full bg-blue-400 shadow-[0_0_20px_rgba(96,165,250,0.8)] border border-white"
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
