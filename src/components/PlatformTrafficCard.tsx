"use client";

import { motion } from "framer-motion";

export default function PlatformTrafficCard() {
  return (
    <div className="bg-white rounded-[2.5rem] p-8 md:p-14 border border-slate-100 shadow-sm relative overflow-hidden group">
      <div className="flex flex-col lg:flex-row justify-between items-start gap-12 relative z-10">
        <div>
          <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Platform Traffic</h3>
          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-7xl font-black text-[#1a1c1e] tracking-tighter">12,450</span>
            <span className="text-3xl font-black text-[#94a3b8]">Req/s</span>
          </div>
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#f5f0e8] border border-[#e8dfcf] text-[10px] font-black text-[#a68a64] uppercase w-fit tracking-widest">
            <span className="h-2 w-2 rounded-full bg-[#a68a64]" />
            Live Traffic Feed
          </div>
        </div>

        <div className="flex flex-col gap-8 lg:text-right pt-4">
           <div>
              <div className="text-3xl font-black text-[#6d8c72] tracking-tighter leading-none">12ms</div>
              <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest mt-2">Avg Latency</div>
           </div>
           <div>
              <div className="text-3xl font-black text-[#6d8c72] tracking-tighter leading-none">99.99%</div>
              <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest mt-2">Success Rate</div>
           </div>
        </div>
      </div>

      {/* Area Line Chart (SVG) */}
      <div className="relative w-full h-48 md:h-72 mt-12 mb-4">
         <svg className="w-full h-full overflow-visible" viewBox="0 0 800 200" preserveAspectRatio="none">
            <defs>
              <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6d8c72" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#6d8c72" stopOpacity="0" />
              </linearGradient>
            </defs>
            
            {/* Grid Lines */}
            <line x1="0" y1="40" x2="800" y2="40" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="6" />
            <line x1="0" y1="90" x2="800" y2="90" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="6" />
            <line x1="0" y1="140" x2="800" y2="140" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="6" />
            <line x1="0" y1="190" x2="800" y2="190" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="6" />

            {/* Area path - Matching mockup trend */}
            <motion.path
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              d="M 50 180 L 120 150 L 180 130 L 250 160 L 320 120 L 390 140 L 460 100 L 530 115 L 600 70 L 670 90 L 740 50 V 200 H 50 Z"
              fill="url(#chartGradient)"
            />

            {/* Line path - Matching mockup trend */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              d="M 50 180 L 120 150 L 180 130 L 250 160 L 320 120 L 390 140 L 460 100 L 530 115 L 600 70 L 670 90 L 740 50"
              fill="none"
              stroke="#6d8c72"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Circles at peaks - Matching mockup trend */}
            {[
              {x: 50, y: 180}, {x: 120, y: 150}, {x: 180, y: 130}, {x: 250, y: 160},
              {x: 320, y: 120}, {x: 390, y: 140}, {x: 460, y: 100}, {x: 530, y: 115},
              {x: 600, y: 70}, {x: 670, y: 90}, {x: 740, y: 50}
            ].map((pt, idx) => (
              <motion.circle
                key={idx}
                initial={{ r: 0 }}
                animate={{ r: 6 }}
                transition={{ delay: 0.8 + idx * 0.05, type: "spring", stiffness: 300 }}
                cx={pt.x}
                cy={pt.y}
                fill="white"
                stroke="#6d8c72"
                strokeWidth="3"
                className="hover:scale-125 transition-transform cursor-pointer"
              />
            ))}
         </svg>
      </div>
      
      {/* Subtle Grain Overlay matching other premium sections */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}
