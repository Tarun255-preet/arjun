"use client";

import { motion } from "framer-motion";
import { ChevronRight, Activity, Database, ArrowUpRight, ShieldCheck, Zap } from "lucide-react";
import PlatformTrafficCard from "./PlatformTrafficCard";

export default function DataInsightsSection() {
  const stats = [
    { val: "2.1B", label: "DATA RECORDS" },
    { val: "99.9%", label: "UPTIME SLA" },
    { val: "340+", label: "API CONSUMERS" },
    { val: "18", label: "LIVE DASHBOARDS" },
  ];

  const chartData = [
    { month: "Jan", s: 30, u: 10 },
    { month: "Feb", s: 40, u: 15 },
    { month: "Mar", s: 35, u: 20 },
    { month: "Apr", s: 50, u: 25 },
    { month: "May", s: 45, u: 15 },
    { month: "Jun", s: 55, u: 30 },
    { month: "Jul", s: 60, u: 20 },
    { month: "Aug", s: 70, u: 25 },
  ];

  return (
    <section id="data" className="bg-slate-50 py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-100/50 -z-10" />
      <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-primary-100/40 rounded-full blur-[120px] -z-10 animate-pulse-slow" />

      <div className="container relative z-10 mx-auto px-6 max-w-[1300px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">

          {/* Left Column: Stacked High-Fidelity Cards */}
          <div className="lg:col-span-6 space-y-8">

            {/* Card 1: Ingestion Volume */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, type: "spring" }}
              className="premium-card p-10 overflow-hidden relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex justify-between items-start mb-10">
                <div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Ingestion Volume</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl lg:text-6xl font-black text-slate-800 tracking-tighter">4.2</span>
                    <span className="text-2xl font-black text-slate-400">PB</span>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black border border-emerald-100 shadow-sm">
                    <ArrowUpRight size={12} /> 24% MoM Growth
                  </div>
                </div>
                <div className="flex flex-col gap-3 text-right">
                  <div className="flex items-center justify-end gap-2 text-[9px] font-black text-slate-500 uppercase tracking-widest">
                    STRUCTURED <div className="h-2 w-2 rounded-full bg-primary-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                  </div>
                  <div className="flex items-center justify-end gap-2 text-[9px] font-black text-slate-500 uppercase tracking-widest">
                    UNSTRUCTURED <div className="h-2 w-2 rounded-full bg-emerald-300" />
                  </div>
                </div>
              </div>
              <div className="flex items-end justify-between h-56 gap-3 relative z-10">
                {chartData.map((d, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-4 group/chart">
                    <div className="w-full flex flex-col-reverse rounded-xl overflow-hidden shadow-sm group-hover/chart:shadow-md transition-shadow">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${d.s * 1.5}px` }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                        className="bg-primary-500 w-full hover:bg-primary-400 transition-colors"
                      />
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${d.u * 1.5}px` }}
                        transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                        className="bg-emerald-300 w-full hover:bg-emerald-200 transition-colors"
                      />
                    </div>
                    <span className="text-[10px] font-black text-slate-400 uppercase">{d.month}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Card 2: Platform Traffic */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
            >
              <PlatformTrafficCard />
            </motion.div>
          </div>

          {/* Right Column: Content */}
          <div className="lg:col-span-6 lg:sticky lg:top-32 mt-16 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white shadow-md border border-slate-100 text-primary-600 text-[10px] font-black tracking-widest uppercase mb-10">
                <Database size={14} className="text-primary-500" />
                Intelligence Platform
              </div>

              <h2 className="text-5xl lg:text-7xl font-black text-slate-800 tracking-tighter mb-8 leading-[1.1]">
                Data & <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-emerald-400">Insights</span>
              </h2>

              <p className="text-slate-500 text-lg lg:text-xl leading-relaxed mb-16 max-w-2xl font-medium">
                A centralized, open-access data platform providing real-time dashboards, historical analytics, and policy intelligence tools for government, researchers, and the public.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-6 mb-16 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-400/5 to-transparent blur-3xl -z-10 rounded-full" />
                {stats.map((s, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="glass-panel rounded-3xl p-8 group transition-all cursor-default"
                  >
                    <div className="text-4xl font-black text-slate-800 mb-3 group-hover:text-primary-600 transition-colors tracking-tighter">{s.val}</div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed">{s.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Feature List */}
              <div className="space-y-6">
                {[
                  "Open API for researchers and civic developers",
                  "Automated state-of-environment reports",
                  "Predictive policy impact simulator"
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-6 group cursor-pointer">
                    <div className="h-12 w-12 rounded-2xl bg-white flex items-center justify-center text-primary-500 border border-slate-100 group-hover:bg-primary-500 group-hover:text-white group-hover:scale-110 transition-all shadow-sm">
                      <ChevronRight size={20} />
                    </div>
                    <span className="text-base font-bold text-slate-600 group-hover:text-primary-700 transition-colors tracking-tight">{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
