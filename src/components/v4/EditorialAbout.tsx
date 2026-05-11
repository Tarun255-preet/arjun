"use client";

import { motion } from "framer-motion";
import { Wind, Briefcase, GraduationCap, CheckCircle2 } from "lucide-react";

export default function EditorialAbout() {
  const pillars = [
    { icon: <Wind />, title: "Clean Air", desc: "Real-time emission mapping.", color: "bg-emerald-600" },
    { icon: <Briefcase />, title: "Resilient Jobs", desc: "Automated youth matching.", color: "bg-blue-600" },
    { icon: <GraduationCap />, title: "Next-Gen Skills", desc: "Global AI certifications.", color: "bg-purple-600" }
  ];

  const stats = [
    { label: "Districts Covered", val: "22" },
    { label: "Lives Impacted", val: "3.2M" },
    { label: "Year Established", val: "2022" },
    { label: "Annual Budget", val: "₹450Cr" }
  ];

  return (
    <section className="py-40 bg-[#faf8f5] overflow-hidden" id="about-details">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
           
           {/* Left: Floating Pillars (Staggered Style) */}
           <div className="lg:col-span-5 relative space-y-8">
              {pillars.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className={`bg-white border border-slate-100 p-8 rounded-[2rem] shadow-xl flex items-center gap-6 max-w-sm ${i % 2 !== 0 ? 'ml-auto' : ''} hover:scale-105 transition-transform`}
                >
                   <div className={`h-16 w-16 rounded-2xl ${p.color} flex items-center justify-center text-white shadow-lg`}>
                      {p.icon}
                   </div>
                   <div>
                      <h4 className="text-xl font-black text-slate-900 leading-none mb-2">{p.title}</h4>
                      <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">{p.desc}</p>
                   </div>
                </motion.div>
              ))}
              
              {/* Background Decorative Text */}
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] font-black text-slate-900 opacity-[0.02] pointer-events-none select-none">
                 ARJUN
              </div>
           </div>

           {/* Right: Content & Stats */}
           <div className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-8">
                 <div className="h-[1px] w-12 bg-slate-200" />
                 <span className="text-xs font-black text-emerald-600 uppercase tracking-[0.3em]">Who We Are</span>
              </div>
              <h2 className="editorial-heading text-4xl lg:text-6xl text-slate-900 leading-tight mb-8">
              About <span className="text-emerald-600">ARJUN</span>
            </h2>
              <p className="text-slate-500 text-xl font-medium leading-relaxed mb-12">
                 ARJUN is Haryana's flagship initiative bringing together artificial intelligence, 
                 environmental sustainability, and workforce transformation under one unified council. 
                 We tackle air pollution, youth unemployment, and skills modernization.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-12">
                 {stats.map((s, i) => (
                   <div key={i} className="border-b border-slate-100 pb-6">
                      <div className="text-4xl font-black text-slate-900 mb-1 tracking-tighter">{s.val}</div>
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{s.label}</div>
                   </div>
                 ))}
              </div>

              <div className="space-y-4">
                 {[
                   "Cross-departmental AI governance framework",
                   "Public-private partnership for scalable impact",
                   "Data-driven policy recommendations"
                 ].map((text, i) => (
                   <div key={i} className="flex items-center gap-4">
                      <CheckCircle2 size={18} className="text-emerald-600" />
                      <span className="text-sm font-bold text-slate-900 uppercase tracking-widest">{text}</span>
                   </div>
                 ))}
              </div>
           </div>

        </div>
      </div>
    </section>
  );
}
