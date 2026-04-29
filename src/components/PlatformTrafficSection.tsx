"use client";

import { motion } from "framer-motion";
import { Activity, ArrowUpRight } from "lucide-react";

export default function PlatformTrafficSection() {
  return (
    <section id="traffic" className="bg-slate-50 py-16 relative overflow-hidden">
      <div className="container relative z-10 flex justify-center mx-auto px-6 max-w-[1300px]">
        
        {/* Platform Traffic Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring" }}
          className="premium-card p-12 lg:p-16 max-w-5xl w-full relative overflow-hidden"
        >
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-400 via-emerald-400 to-primary-400" />
           <div className="absolute top-1/4 right-0 w-64 h-64 bg-primary-100/30 rounded-full blur-3xl" />
           
           <div className="relative z-10 flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
              <div>
                 <div className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
                    <Activity size={14} className="text-primary-500" /> Platform Traffic
                 </div>
                 <div className="flex items-baseline gap-4">
                    <span className="text-6xl lg:text-8xl font-black text-slate-800 tracking-tighter">12,450</span>
                    <span className="text-3xl lg:text-4xl font-black text-slate-300 tracking-tighter">Req/s</span>
                 </div>
                 <div className="mt-8 inline-flex items-center gap-3 px-5 py-2.5 bg-emerald-50 text-emerald-700 rounded-full text-[11px] font-black border border-emerald-100 shadow-sm">
                    <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" /> Live Traffic Feed
                 </div>
              </div>

              <div className="flex flex-col gap-10 md:text-right pt-2">
                 <div className="group cursor-default">
                    <div className="text-4xl lg:text-5xl font-black text-primary-600 tracking-tighter group-hover:scale-105 transition-transform origin-right">12ms</div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">Avg Latency</div>
                 </div>
                 <div className="group cursor-default">
                    <div className="text-4xl lg:text-5xl font-black text-emerald-500 tracking-tighter group-hover:scale-105 transition-transform origin-right">99.99%</div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">Success Rate</div>
                 </div>
              </div>
           </div>

           {/* Line Chart */}
           <div className="relative h-72 w-full flex items-end relative z-10">
              {/* Grid Lines */}
              <div className="absolute inset-0 grid grid-rows-4">
                 {[1, 2, 3, 4].map(i => <div key={i} className="border-t border-slate-100/80 w-full" />)}
              </div>
              
              {/* SVG Chart */}
              <svg className="relative z-10 w-full h-full drop-shadow-xl" viewBox="0 0 100 40" preserveAspectRatio="none">
                 <defs>
                    <linearGradient id="chartGradientTraffic" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                       <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                    </linearGradient>
                    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                       <feGaussianBlur stdDeviation="1.5" result="blur" />
                       <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                 </defs>
                 
                 {/* Area */}
                 <motion.path 
                   initial={{ opacity: 0 }}
                   whileInView={{ opacity: 1 }}
                   transition={{ duration: 1, delay: 0.5 }}
                   d="M0,35 L10,30 L20,32 L30,25 L40,28 L50,15 L60,18 L70,10 L80,15 L90,8 L100,12 L100,40 L0,40 Z" 
                   fill="url(#chartGradientTraffic)" 
                 />
                 
                 {/* Line */}
                 <motion.path 
                   initial={{ pathLength: 0 }}
                   whileInView={{ pathLength: 1 }}
                   transition={{ duration: 2, ease: "easeInOut" }}
                   d="M0,35 L10,30 L20,32 L30,25 L40,28 L50,15 L60,18 L70,10 L80,15 L90,8 L100,12" 
                   fill="none" 
                   stroke="#10b981" 
                   strokeWidth="1.2" 
                   strokeLinecap="round" 
                   strokeLinejoin="round" 
                   filter="url(#glow)"
                 />
                 
                 {/* Data Points */}
                 {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((x, i) => (
                    <motion.circle 
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 1 + (i * 0.1), type: "spring" }}
                      key={i} 
                      cx={x} 
                      cy={[35, 30, 32, 25, 28, 15, 18, 10, 15, 8, 12][i]} 
                      r="1" 
                      fill="white" 
                      stroke="#10b981" 
                      strokeWidth="0.5" 
                      className="cursor-pointer hover:r-[1.5px] transition-all"
                    />
                 ))}
              </svg>
           </div>
        </motion.div>

      </div>
    </section>
  );
}
