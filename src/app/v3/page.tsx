"use client";

import V3Hero from "@/components/v3/V3Hero";
import BentoGrid from "@/components/v3/BentoGrid";
import { motion } from "framer-motion";
import { ShieldCheck, Globe, Cpu } from "lucide-react";

export default function V3Page() {
  return (
    <main className="min-h-screen bg-slate-950 text-white selection:bg-emerald-500/30 selection:text-emerald-200">
      
      {/* V3 Hero Section */}
      <V3Hero />

      {/* Main Bento Platform Grid */}
      <BentoGrid />

      {/* Trust & Scale Section */}
      <section className="py-24 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-[1200px]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <ShieldCheck className="text-emerald-500" />, title: "Secure Governance", desc: "Enterprise-grade security protocols for state-wide data protection." },
              { icon: <Globe className="text-emerald-500" />, title: "Global Standards", desc: "Aligned with international sustainable development goals (SDGs)." },
              { icon: <Cpu className="text-emerald-500" />, title: "Edge Deployment", desc: "Proprietary AI models running at the local district level." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center md:text-left"
              >
                <div className="mb-6 flex justify-center md:justify-start">{item.icon}</div>
                <h4 className="text-lg font-black mb-3">{item.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Call to Action */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-emerald-600/5 blur-[100px] rounded-full -translate-y-1/2" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-black mb-12 tracking-tighter">
            Ready to shape the <br />
            <span className="text-emerald-500">Intelligent Future?</span>
          </h2>
          <button className="bg-white text-slate-950 px-12 py-5 rounded-full font-black text-xs uppercase tracking-[0.2em] hover:scale-105 transition-transform shadow-2xl">
            Register for Access
          </button>
        </div>
      </section>

    </main>
  );
}
