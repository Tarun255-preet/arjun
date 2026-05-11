"use client";

import { motion } from "framer-motion";
import { ChevronRight, Wind, Briefcase, Brain } from "lucide-react";

export default function AboutSection() {
  const stats = [
    { val: "22", label: "DISTRICTS COVERED" },
    { val: "3.2M", label: "LIVES IMPACTED" },
    { val: "2022", label: "YEAR ESTABLISHED" },
    { val: "₹450Cr", label: "ANNUAL BUDGET" },
  ];

  const pillars = [
    { title: "Clean Air", desc: "Real-time emission mapping & predictive AI models.", icon: <Wind size={20} />, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20", offset: "translate-x-0" },
    { title: "Resilient Jobs", desc: "Automated matching of youth to high-growth tech sectors.", icon: <Briefcase size={20} />, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20", offset: "lg:translate-x-12" },
    { title: "Next-Gen Skills", desc: "Global certifications in AI & sustainability.", icon: <Brain size={20} />, color: "text-violet-400", bg: "bg-violet-500/10 border-violet-500/20", offset: "lg:translate-x-4" },
  ];

  return (
    <section id="about" className="bg-slate-900 py-32 relative overflow-hidden text-slate-100">
      
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-emerald-500/5 blur-[150px] -z-10" />

      <div className="container relative z-10 mx-auto px-6 max-w-[1300px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
          
          {/* Left Column: Offset Cards */}
          <div className="lg:col-span-5 space-y-8 relative">
             <div className="absolute top-1/2 left-8 w-px h-[80%] bg-gradient-to-b from-transparent via-emerald-500/30 to-transparent -translate-y-1/2 hidden lg:block" />
             
             {pillars.map((p, i) => (
               <motion.div
                 key={i}
                 initial={{ opacity: 0, x: -30 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true, margin: "-100px" }}
                 transition={{ duration: 0.8, delay: i * 0.15, type: "spring", stiffness: 100 }}
                 className={`premium-card p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6 shadow-2xl hover:scale-[1.02] transition-all duration-300 ${p.offset} relative z-10 group`}
               >
                 <div className={`h-16 w-16 rounded-2xl ${p.bg} border flex items-center justify-center ${p.color} flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    {p.icon}
                 </div>
                 <div>
                    <h3 className="text-xl font-black text-white mb-2 tracking-tight group-hover:text-emerald-400 transition-colors">{p.title}</h3>
                    <p className="text-sm text-slate-400 font-medium leading-relaxed">{p.desc}</p>
                 </div>
               </motion.div>
             ))}
          </div>

          {/* Right Column: Content */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-8">
                 <div className="h-0.5 w-12 bg-emerald-500" />
                 <span className="text-[11px] font-black text-emerald-400 uppercase tracking-[0.4em]">Who We Are</span>
              </div>
              
              <h2 className="text-5xl lg:text-7xl font-black text-white tracking-tighter mb-8 leading-[1.1]">
                About <span className="text-gradient">ARJUN</span>
              </h2>
              
              <p className="text-slate-400 text-lg lg:text-xl leading-relaxed mb-16 max-w-2xl font-medium">
                ARJUN is Haryana&apos;s flagship initiative bringing together artificial intelligence, environmental 
                sustainability, and workforce transformation under one unified council.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-6 mb-16">
                 {stats.map((s, i) => (
                   <div key={i} className="bg-slate-800/40 border border-white/5 rounded-3xl p-8 group hover:border-emerald-500/30 transition-all duration-300 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="relative z-10">
                        <div className="text-4xl lg:text-5xl font-black text-white mb-3 tracking-tighter">{s.val}</div>
                        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">{s.label}</div>
                      </div>
                   </div>
                 ))}
              </div>

              {/* Feature List */}
              <div className="space-y-6">
                 {[
                   "Cross-departmental AI governance framework",
                   "Public-private partnership for scalable impact",
                   "Data-driven policy recommendations"
                 ].map((f, i) => (
                   <motion.div 
                     key={i} 
                     initial={{ opacity: 0, x: 20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.5, delay: 0.3 + (i * 0.1) }}
                     className="flex items-center gap-6 group cursor-pointer"
                   >
                      <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center text-emerald-400 border border-white/5 group-hover:bg-emerald-500 group-hover:text-white group-hover:scale-110 transition-all shadow-xl">
                         <ChevronRight size={18} />
                      </div>
                      <span className="text-base font-bold text-slate-400 group-hover:text-white transition-colors">{f}</span>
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
