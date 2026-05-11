"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Activity, Wind, Users, GraduationCap, BarChart3, Binary } from "lucide-react";

export default function NexusStatsGrid() {
  const [metrics, setMetrics] = useState({
    aqi: 42,
    jobs: 12450,
    skills: 89.4,
    traffic: 1.2,
    latency: 24,
    nodes: 842
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        aqi: prev.aqi + (Math.random() > 0.5 ? 1 : -1),
        jobs: prev.jobs + Math.floor(Math.random() * 5),
        skills: Number((prev.skills + (Math.random() * 0.1)).toFixed(1)),
        latency: Math.floor(Math.random() * 5) + 22
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { label: "Atmospheric Index", val: metrics.aqi, unit: "AQI", icon: <Wind size={16} />, trend: "OPTIMAL" },
    { label: "Job Opportunity Index", val: metrics.jobs.toLocaleString(), unit: "UNITS", icon: <Users size={16} />, trend: "+2.4%" },
    { label: "Skill Readiness", val: metrics.skills, unit: "%", icon: <GraduationCap size={16} />, trend: "UPWARD" },
    { label: "Data Throughput", val: metrics.traffic, unit: "GB/S", icon: <BarChart3 size={16} />, trend: "PEAK" },
    { label: "Network Latency", val: metrics.latency, unit: "MS", icon: <Binary size={16} />, trend: "STABLE" },
    { label: "Active Edge Nodes", val: metrics.nodes, unit: "NODES", icon: <Activity size={16} />, trend: "GLOBAL" },
  ];

  return (
    <div className="p-8">
      <div className="flex items-center gap-4 mb-8">
         <div className="h-[1px] flex-1 bg-amber-500/10" />
         <span className="text-[10px] font-mono text-amber-500/50 uppercase tracking-[0.3em]">Live Core Metrics</span>
         <div className="h-[1px] flex-1 bg-amber-500/10" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            whileHover={{ scale: 1.02 }}
            className="nexus-border p-6 group cursor-default"
          >
            <div className="nexus-corner-tl" />
            <div className="nexus-corner-br" />
            
            <div className="flex justify-between items-start mb-6">
               <div className="p-2 bg-amber-500/5 border border-amber-500/10 text-amber-500 rounded-sm">
                  {stat.icon}
               </div>
               <div className="text-[8px] font-mono text-emerald-500 bg-emerald-500/5 px-2 py-0.5 border border-emerald-500/10">
                  {stat.trend}
               </div>
            </div>

            <div className="mb-2">
               <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">{stat.label}</span>
            </div>

            <div className="flex items-baseline gap-2">
               <span className="text-4xl font-black text-white font-mono tracking-tighter">
                  {stat.val}
               </span>
               <span className="text-xs font-mono text-amber-500/50 uppercase">
                  {stat.unit}
               </span>
            </div>

            {/* Visual Bar */}
            <div className="mt-6 flex gap-1">
               {[...Array(20)].map((_, j) => (
                 <div 
                   key={j} 
                   className={`h-3 w-1 ${j < 12 ? 'bg-amber-500' : 'bg-amber-500/10'} ${j === 11 ? 'animate-pulse' : ''}`} 
                 />
               ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
