"use client";

import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Cpu, ShieldCheck } from "lucide-react";

const pillars = [
  {
    id: "02",
    title: "Economy",
    badge: "GDP+12%",
    link: "#jobs",
    description: "Digital labor market synthesis and high-fidelity industrial growth tracking.",
    icon: <TrendingUp className="text-white" size={20} />,
    color: "bg-blue-600",
    shadow: "shadow-blue-500/20"
  },
  {
    id: "03",
    title: "Cognition",
    badge: "85k Certs",
    link: "#research",
    description: "AI-driven skill assessment and personalized education pathways for Haryana's youth.",
    icon: <Cpu className="text-white" size={20} />,
    color: "bg-purple-600",
    shadow: "shadow-purple-500/20"
  },
  {
    id: "04",
    title: "Governance",
    badge: "99% Uptime",
    link: "#data",
    description: "Blockchain-verified administrative transparency and automated public service delivery.",
    icon: <ShieldCheck className="text-white" size={20} />,
    color: "bg-emerald-600",
    shadow: "shadow-emerald-500/20"
  }
];

export default function EditorialPillars() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 bg-[#faf8f5] overflow-hidden" id="program">
      <div className="container mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="mb-16">
          <div className="text-emerald-600 font-bold tracking-[0.4em] uppercase text-[10px] mb-4 italic">Framework 01</div>
          <h2 className="editorial-heading text-4xl lg:text-5xl text-slate-900 leading-tight">
            Structural <span className="text-emerald-600">Pillars</span>
          </h2>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="bg-white rounded-[3rem] p-10 relative group hover:-translate-y-2 transition-all duration-500 shadow-[0_40px_100px_rgba(0,0,0,0.03)] border border-slate-100/50"
            >
              {/* Pillar Number & ID */}
              <div className="text-[9px] font-black text-slate-300 uppercase tracking-[0.3em] mb-12">
                STRUCTURAL PILLAR // {pillar.id}
              </div>

              {/* Action Button (Top Right) */}
              <div 
                onClick={() => scrollTo(pillar.link)}
                className={`absolute top-10 right-10 h-12 w-12 ${pillar.color} rounded-2xl flex items-center justify-center ${pillar.shadow} group-hover:scale-110 active:scale-95 transition-all duration-500 cursor-pointer z-20`}
              >
                <ArrowRight className="text-white" size={20} />
              </div>

              {/* Content */}
              <div className="mb-8">
                <h3 className="editorial-heading text-5xl text-slate-900 mb-6 group-hover:italic transition-all duration-500">
                  {pillar.title}
                </h3>
                <div className="inline-flex items-center bg-emerald-50/50 px-4 py-1.5 rounded-full mb-6">
                   <span className="text-emerald-600 font-black text-xs tracking-wider uppercase">{pillar.badge}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-[240px]">
                {pillar.description}
              </p>

              {/* Decorative Corner Element */}
              <div className="absolute bottom-10 right-10 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                {pillar.icon}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
