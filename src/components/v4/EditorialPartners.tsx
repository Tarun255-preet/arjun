"use client";

import { motion } from "framer-motion";

export default function EditorialPartners() {
  return (
    <section className="py-20 bg-[#faf8f5]">
      <div className="container-wide">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-[2rem] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.02)] border border-slate-100 flex items-center justify-center overflow-hidden"
        >
          <img 
            src="/partners_strip.png" 
            alt="Strategic Partners" 
            className="h-12 lg:h-16 w-auto object-contain mix-blend-multiply opacity-80 hover:opacity-100 transition-opacity"
          />
        </motion.div>
      </div>
    </section>
  );
}
