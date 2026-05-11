"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Building2, TowerControl as Tower, GraduationCap, Briefcase, Leaf, Layers } from "lucide-react";

export default function Roadmap() {
  const steps = [
    { 
      year: "2022", 
      status: "DONE", 
      title: "Council Formation", 
      icon: <Building2 size={20} />, 
      desc: "The ARJUN council was formally established by the Haryana Cabinet, uniting environmental scientists, AI researchers, and policy makers." 
    },
    { 
      year: "2023", 
      status: "DONE", 
      title: "Sensor Network Deployment", 
      icon: <Tower size={20} />, 
      desc: "Phase 1 rollout of 1,200+ IoT air quality monitoring sensors across 12 highly polluted industrial corridors." 
    },
    { 
      year: "2024", 
      status: "DONE", 
      title: "Next Gen Skills Hubs", 
      icon: <GraduationCap size={20} />, 
      desc: "Launch of 22 district-level AI excellence centers focusing on green tech and climate data analysis certifications." 
    },
    { 
      year: "2025", 
      status: "ACTIVE", 
      title: "AI Job Matching Core", 
      icon: <Briefcase size={20} />, 
      desc: "Integration of the predictive labor market engine, connecting certified graduates with high-growth tech sectors." 
    },
    { 
      year: "2026", 
      status: "UPCOMING", 
      title: "Green Economy Transition", 
      icon: <Leaf size={20} />, 
      desc: "Targeting 100,000 newly created green jobs filled, significantly boosting local economies." 
    },
    { 
      year: "2028", 
      status: "UPCOMING", 
      title: "Full State Integration", 
      icon: <Layers size={20} />, 
      desc: "Complete integration where AI predictive models actively balance regional employment and industrial output." 
    },
  ];

  const stats = [
    { val: "148", label: "ACTIVE PROJECTS" },
    { val: "67%", label: "COMPLETION RATE" },
    { val: "15", label: "PARTNER AGENCIES" },
    { val: "5yr", label: "STRATEGIC ROADMAP" },
  ];

  return (
    <section id="roadmap" className="bg-slate-950 py-32 relative overflow-hidden text-slate-100">
      
      <div className="container relative z-10 mx-auto px-6 max-w-[1300px]">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
             <div className="h-px w-12 bg-emerald-500/20" />
             <span className="text-[11px] font-black text-emerald-400 uppercase tracking-[0.4em]">The Execution Plan</span>
             <div className="h-px w-12 bg-emerald-500/20" />
          </div>
          <h2 className="text-5xl lg:text-7xl font-black text-white tracking-tighter mb-6">
            <span className="text-gradient">HCASDP</span> Program
          </h2>
          <p className="text-slate-400 font-bold text-lg max-w-2xl mx-auto">Haryana Climate & AI Sustainable Development Program Roadmap</p>
        </motion.div>

        <div className="relative mb-32">
          {/* Central Vertical Line */}
          <div className="absolute left-[30px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-emerald-500/30 via-cyan-500/20 to-transparent md:-ml-px" />

          <div className="space-y-24">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                className={`relative flex flex-col md:flex-row items-center ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Node on line */}
                <div className="absolute left-[30px] md:left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-slate-900 border-4 border-white/5 shadow-2xl z-20 transition-transform duration-300 hover:scale-125">
                  <div className={`h-5 w-5 rounded-full ${step.status === 'DONE' ? 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]' : step.status === 'ACTIVE' ? 'bg-cyan-400 animate-pulse shadow-[0_0_20px_rgba(34,211,238,0.5)]' : 'bg-slate-700'} flex items-center justify-center`}>
                    {step.status === 'DONE' && <CheckCircle2 className="text-slate-900" size={12} />}
                  </div>
                </div>

                {/* Content Card */}
                <div className={`md:w-1/2 ${i % 2 === 0 ? 'md:pr-24' : 'md:pl-24'} pl-20 w-full`}>
                   <motion.div 
                     whileHover={{ y: -8, scale: 1.02 }}
                     transition={{ type: "spring", stiffness: 300, damping: 20 }}
                     className="premium-card p-10 relative overflow-hidden group"
                   >
                      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-6">
                           <div className={`h-12 w-12 rounded-2xl ${step.status === 'DONE' || step.status === 'ACTIVE' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-500'} flex items-center justify-center shadow-inner border border-white/5`}>
                              {step.icon}
                           </div>
                           <div className="flex items-center gap-3">
                              <span className="text-2xl font-black text-white tracking-tighter">{step.year}</span>
                              <span className={`text-[9px] font-black px-3 py-1.5 rounded-full uppercase tracking-wider ${step.status === 'DONE' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : step.status === 'ACTIVE' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 animate-pulse' : 'bg-slate-800 text-slate-500'}`}>
                                {step.status}
                              </span>
                           </div>
                        </div>
                        <h4 className="text-2xl font-black text-white mb-4 tracking-tight group-hover:text-emerald-400 transition-colors">{step.title}</h4>
                        <p className="text-sm leading-relaxed text-slate-400 font-medium">{step.desc}</p>
                      </div>
                   </motion.div>
                </div>

                {/* Empty space on the other side */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative">
           <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-cyan-500/5 blur-3xl -z-10 rounded-full" />
           {stats.map((s, i) => (
             <motion.div 
               key={i} 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="premium-card rounded-[2rem] p-8 text-center group hover:bg-white/5 transition-all cursor-default"
             >
                <div className="text-5xl font-black tracking-tighter mb-3 group-hover:scale-110 transition-transform origin-center text-gradient">{s.val}</div>
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{s.label}</div>
             </motion.div>
           ))}
        </div>

      </div>
    </section>
  );
}
