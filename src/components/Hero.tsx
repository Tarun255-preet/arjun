"use client";

import { motion } from "framer-motion";
import { ArrowRight, Leaf, Users, Zap, Thermometer, Wind, Droplets, Eye, Gauge, CloudSun, MapPin, ChevronDown, Activity, GraduationCap } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="relative min-h-screen pt-40 pb-24 overflow-hidden bg-slate-50">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-primary-200/40 to-emerald-400/20 blur-[100px] animate-pulse-slow" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-blue-200/40 to-cyan-400/20 blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      <div className="container relative z-10 mx-auto px-6 max-w-[1300px]">
        <div className="grid grid-cols-1 gap-20 items-center lg:grid-cols-12">
          
          {/* Left Column: Content */}
          <motion.div 
            className="lg:col-span-5 relative z-20"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 border border-white/80 shadow-sm mb-8 backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-primary-500 animate-pulse"></span>
              <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Live & Active Platform</span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-6xl lg:text-7xl font-black leading-[1.05] mb-8 text-slate-800 tracking-tight">
              Haryana’s Intelligent <br />
              Future Powered by <br />
              <span className="text-gradient from-primary-600 to-emerald-400">AI & Sustainability</span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-lg text-slate-500 mb-12 max-w-md leading-relaxed font-medium">
              Transforming Clean Air, Creating Resilient Jobs, and Empowering Future Skills for the next generation.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-14">
               {[
                 { icon: <Leaf size={16} />, label: "Clean Air", color: "text-emerald-500", bg: "bg-emerald-50 border-emerald-100" },
                 { icon: <Users size={16} />, label: "Jobs", color: "text-amber-500", bg: "bg-amber-50 border-amber-100" },
                 { icon: <GraduationCap size={16} />, label: "Skills", color: "text-blue-500", bg: "bg-blue-50 border-blue-100" }
               ].map((chip, i) => (
                 <div key={i} className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-bold uppercase tracking-tight shadow-sm border ${chip.bg} backdrop-blur-sm transition-all hover:-translate-y-1 hover:shadow-md cursor-default`}>
                    <span className={chip.color}>{chip.icon}</span>
                    <span className="text-slate-700">{chip.label}</span>
                 </div>
               ))}
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-6">
              <Link href="#roadmap">
                <button className="btn-primary flex items-center gap-3">
                  Explore HCASDP <ArrowRight size={18} />
                </button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column: Dashboard Card */}
          <div className="lg:col-span-7 relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, rotateY: 10 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
              style={{ perspective: 1000 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-400/20 to-emerald-300/20 rounded-[40px] blur-3xl -z-10 transform scale-95" />
              
              <div className="premium-card p-8 lg:p-10 border border-white/60 bg-white/60">
                 {/* Header */}
                 <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-3 text-slate-800 font-black text-sm tracking-tight uppercase">
                       <div className="p-2 bg-primary-50 rounded-lg">
                         <MapPin size={18} className="text-primary-600" />
                       </div>
                       Live Air Quality
                    </div>
                    <div className="flex items-center gap-2 rounded-xl bg-white/80 px-5 py-2.5 text-[11px] font-black border border-slate-100 text-slate-700 shadow-sm cursor-pointer hover:bg-slate-50 transition-colors">
                       Ambala <ChevronDown size={14} className="text-slate-400" />
                    </div>
                 </div>

                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-8">
                    {/* AQI Panel */}
                    <div className="lg:border-r border-slate-200/60 lg:pr-8">
                       <div className="flex items-center gap-3 mb-8">
                          <div className="h-4 w-4 rounded-full bg-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.5)] animate-pulse" />
                          <span className="text-sm font-black text-amber-500 uppercase tracking-widest">Moderate</span>
                          <div className="ml-auto flex items-baseline gap-2">
                             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">AQI</span>
                             <span className="text-6xl font-black text-slate-800 tracking-tighter">82</span>
                          </div>
                       </div>
                       
                       <div className="space-y-5 mb-10">
                          <div className="flex items-center justify-between bg-white/50 p-3 rounded-2xl border border-white/60 shadow-sm">
                             <div className="flex items-center gap-3">
                                <div className="p-1.5 bg-amber-50 rounded-md"><Leaf size={14} className="text-amber-500" /></div>
                                <span className="text-[11px] font-black text-slate-500 uppercase tracking-widest">PM2.5</span>
                             </div>
                             <div className="flex items-center gap-4">
                                <span className="text-sm font-black text-slate-800">24 <span className="text-[10px] text-slate-400 uppercase">μg/m³</span></span>
                                <div className="flex gap-1"><div className="h-1.5 w-4 rounded-full bg-primary-500" /><div className="h-1.5 w-4 rounded-full bg-primary-500" /><div className="h-1.5 w-4 rounded-full bg-slate-200" /></div>
                             </div>
                          </div>
                          <div className="flex items-center justify-between bg-white/50 p-3 rounded-2xl border border-white/60 shadow-sm">
                             <div className="flex items-center gap-3">
                                <div className="p-1.5 bg-orange-50 rounded-md"><Activity size={14} className="text-orange-400" /></div>
                                <span className="text-[11px] font-black text-slate-500 uppercase tracking-widest">NO₂</span>
                             </div>
                             <div className="flex items-center gap-4">
                                <span className="text-sm font-black text-slate-800">1 <span className="text-[10px] text-slate-400 uppercase">μg/m³</span></span>
                                <div className="flex gap-1"><div className="h-1.5 w-4 rounded-full bg-slate-200" /><div className="h-1.5 w-4 rounded-full bg-slate-200" /><div className="h-1.5 w-4 rounded-full bg-slate-200" /></div>
                             </div>
                          </div>
                       </div>

                       <div>
                          <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">AQI Scale</div>
                          <div className="h-2.5 w-full rounded-full bg-slate-100 flex overflow-hidden shadow-inner">
                             <div className="h-full bg-emerald-400" style={{ width: '20%' }} />
                             <div className="h-full bg-amber-400" style={{ width: '20%' }} />
                             <div className="h-full bg-orange-400" style={{ width: '20%' }} />
                             <div className="h-full bg-red-400" style={{ width: '20%' }} />
                             <div className="h-full bg-purple-500" style={{ width: '20%' }} />
                          </div>
                          <div className="flex justify-between mt-3 text-[9px] font-bold text-slate-400">
                             <span>0</span>
                             <span>50</span>
                             <span>100</span>
                             <span>150</span>
                             <span>200</span>
                             <span>300+</span>
                          </div>
                       </div>
                    </div>

                    {/* Weather Panel */}
                    <div className="flex flex-col">
                       <div className="flex items-center gap-6 mb-10">
                          <div className="h-20 w-20 rounded-[24px] bg-gradient-to-br from-amber-100 to-amber-50 flex items-center justify-center text-amber-500 shadow-inner border border-amber-100/50">
                             <CloudSun size={40} className="drop-shadow-sm" />
                          </div>
                          <div>
                             <div className="flex items-baseline gap-1">
                                <span className="text-6xl font-black text-slate-800 tracking-tighter">39°</span>
                                <span className="text-2xl font-black text-slate-300">C</span>
                             </div>
                             <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">Partly Cloudy</div>
                          </div>
                       </div>

                       <div className="grid grid-cols-2 gap-4 mb-8">
                          {[
                            { icon: <Droplets size={14} />, label: "Humidity", val: "15%" },
                            { icon: <Wind size={14} />, label: "Wind", val: "21 km/h" },
                            { icon: <Eye size={14} />, label: "Visibility", val: "10 km" },
                            { icon: <Gauge size={14} />, label: "Pressure", val: "969 hPa" },
                          ].map((m, i) => (
                            <div key={i} className="glass-panel rounded-2xl p-4 group hover:bg-white/80 transition-all cursor-default">
                               <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 flex items-center gap-2">
                                  <span className="text-primary-500">{m.icon}</span> {m.label}
                               </div>
                               <div className="text-lg font-black text-slate-800">{m.val}</div>
                            </div>
                          ))}
                       </div>

                       <div>
                          <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-4">7-Day Outlook</div>
                          <div className="flex justify-between items-center glass-panel rounded-2xl p-5">
                             {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                                <div key={i} className="flex flex-col items-center gap-2 group cursor-default">
                                   <span className="text-[9px] font-bold text-slate-400 uppercase group-hover:text-primary-500 transition-colors">{day}</span>
                                   <CloudSun size={14} className={i % 3 === 0 ? 'text-blue-400' : 'text-amber-400'} />
                                   <span className="text-[11px] font-black text-slate-700">{[40, 38, 37, 34, 36, 39, 36][i]}°</span>
                                </div>
                             ))}
                          </div>
                       </div>
                    </div>
                 </div>

                 {/* Health Advisory */}
                 <div className="pt-6 mt-auto">
                    <div className="bg-gradient-to-r from-amber-50 to-orange-50/30 rounded-2xl p-5 border border-amber-100/60 shadow-sm relative overflow-hidden">
                       <div className="absolute top-0 right-0 w-32 h-32 bg-amber-200/20 rounded-full blur-2xl -mr-10 -mt-10"></div>
                       <div className="relative z-10 flex gap-4">
                          <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 text-amber-500">
                            <Activity size={16} />
                          </div>
                          <div>
                            <div className="text-[10px] font-black text-amber-600 uppercase tracking-[0.15em] mb-1">Health Advisory</div>
                            <p className="text-[13px] leading-relaxed text-slate-700 font-medium">
                               Air quality is acceptable, but there may be a risk for some people particularly those unusually sensitive to air pollution.
                            </p>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
