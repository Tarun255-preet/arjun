"use client";

import { motion } from "framer-motion";
import { Cpu, Globe, FlaskConical, Database, Layers } from "lucide-react";

export default function EditorialResearch() {
  const stats = [
    { label: "Datasets Analyzed", val: "3.5M+" },
    { label: "Open Models", val: "4" },
    { label: "Research Papers", val: "32" },
    { label: "Patents Filed", val: "12" }
  ];

  return (
    <section className="py-40 bg-[#faf8f5] border-t border-slate-100">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
           
           <div className="lg:col-span-6">
              <div className="flex items-center gap-4 mb-8">
                 <div className="h-[1px] w-12 bg-slate-200" />
                 <span className="text-xs font-black text-emerald-600 uppercase tracking-[0.3em]">Innovation Lab</span>
              </div>
              <h2 className="editorial-heading text-4xl lg:text-6xl text-slate-900 leading-tight mb-8">
               Research & <br />
               <span className="text-emerald-600">Innovation</span>
            </h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-12 max-w-2xl">
                 A dedicated research wing collaborating with global institutions 
                 to develop novel AI applications for environmental monitoring, 
                 labor market intelligence, and public governance.
              </p>

              <div className="grid grid-cols-2 gap-4">
                 {stats.map((s, i) => (
                   <div key={i} className="bg-slate-900 text-white p-8 rounded-[2rem] shadow-xl">
                      <div className="text-4xl font-black mb-2 tracking-tighter">{s.val}</div>
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{s.label}</div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white border border-slate-200 rounded-[3rem] p-10 shadow-2xl"
              >
                 <div className="flex items-center justify-between mb-10 pb-4 border-b border-slate-100">
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">ARJUN_LABS // TRAINING_V2</span>
                    <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black rounded-full uppercase">
                       <div className="h-1.5 w-1.5 bg-emerald-600 rounded-full animate-pulse" /> Live
                    </div>
                 </div>

                 <div className="space-y-8">
                    {[
                      { title: "Urban AI & MIT", color: "bg-blue-500" },
                      { title: "Open-Source Models", color: "bg-emerald-500" },
                      { title: "AI Ethics Framework", color: "bg-purple-500" }
                    ].map((item, i) => (
                      <div key={i}>
                         <div className="flex items-center justify-between mb-3">
                            <span className="text-[11px] font-black text-slate-900 uppercase">{item.title}</span>
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Online</span>
                         </div>
                         <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              whileInView={{ width: `${80 - i * 10}%` }}
                              transition={{ duration: 1.5, delay: i * 0.2 }}
                              className={`h-full ${item.color}`}
                            />
                         </div>
                      </div>
                    ))}
                 </div>

                 <div className="mt-12 p-6 bg-slate-50 border border-slate-100 rounded-2xl flex items-center gap-4">
                    <div className="h-12 w-12 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-emerald-600 shadow-sm">
                       <Layers size={24} />
                    </div>
                    <div>
                       <div className="text-[10px] font-black text-slate-900 uppercase">Architecture Optimization</div>
                       <div className="text-[10px] text-slate-400">98% Accuracy Achieved</div>
                    </div>
                 </div>
              </motion.div>
           </div>

        </div>
      </div>
    </section>
  );
}
