"use client";

import { motion } from "framer-motion";
import { ArrowRight, Leaf, Users, GraduationCap } from "lucide-react";
import Link from "next/link";
import AirQualityDashboard from "./AirQualityDashboard";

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
      <section className="relative min-h-screen pt-48 pb-32 overflow-hidden bg-transparent">
         <div className="mesh-gradient" />

         <div className="container-wide relative z-10">
            <div className="grid grid-cols-1 gap-24 items-center lg:grid-cols-12">

               {/* Left Column: Content */}
               <motion.div
                  className="lg:col-span-6 relative z-20"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
               >
                  <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--primary-glow)] border border-[var(--primary)]/20 mb-10">
                     <span className="flex h-2 w-2 rounded-full bg-[var(--primary)] animate-pulse shadow-[0_0_10px_var(--primary)]"></span>
                     <span className="text-[10px] font-bold text-[var(--primary)] uppercase tracking-[0.2em]">Platform Live in Haryana</span>
                  </motion.div>

                  <motion.h1 variants={itemVariants} className="text-7xl lg:text-8xl font-black leading-[0.95] mb-10 text-[var(--foreground)] tracking-tighter">
                     Intelligent <br />
                     <span className="text-gradient">Sustainability</span> <br />
                     for Haryana
                  </motion.h1>

                  <motion.p variants={itemVariants} className="text-xl text-slate-400 mb-12 max-w-lg leading-relaxed font-medium">
                     Transforming urban air quality, creating resilient jobs, and empowering the next generation with AI-driven skills.
                  </motion.p>

                  <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-16">
                     {[
                        { icon: <Users size={18} />, label: "Resilient Jobs", color: "text-[var(--primary)]", bg: "bg-[var(--primary-glow)] border-[var(--primary)]/10" },
                        { icon: <Leaf size={18} />, label: "Clean Air", color: "text-[var(--accent)]", bg: "bg-[var(--primary-glow)] border-[var(--primary)]/10" },
                        { icon: <GraduationCap size={18} />, label: "Next-Gen Skills", color: "text-[var(--secondary)]", bg: "bg-[var(--primary-glow)] border-[var(--primary)]/10" }
                     ].map((chip, i) => (
                        <div key={i} className={`flex items-center gap-3 rounded-2xl px-6 py-3.5 text-xs font-bold border ${chip.bg} backdrop-blur-sm transition-all hover:-translate-y-1 hover:shadow-lg cursor-default`}>
                           <span className={chip.color}>{chip.icon}</span>
                           <span className="text-slate-300">{chip.label}</span>
                        </div>
                     ))}
                  </motion.div>

                  <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-8">
                     <Link href="#pillars">
                        <button className="btn-primary flex items-center gap-4">
                           Discover the Program <ArrowRight size={20} />
                        </button>
                     </Link>
                  </motion.div>
               </motion.div>

               {/* Right Column: Dashboard Card */}
               <motion.div 
                 className="lg:col-span-6 relative z-10"
                 initial={{ opacity: 0, scale: 0.9, x: 20 }}
                 animate={{ opacity: 1, scale: 1, x: 0 }}
                 transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
               >
                  <div className="relative p-2 bg-white/5 backdrop-blur-2xl rounded-[3rem] border border-white/10 shadow-2xl">
                    <AirQualityDashboard />
                  </div>
               </motion.div>

            </div>
         </div>
      </section>
    );
}
