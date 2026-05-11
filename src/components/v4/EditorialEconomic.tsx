"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function EditorialEconomic() {
  const router = useRouter();

  return (
    <section className="py-40 bg-[#faf8f5] border-t-8 border-slate-900">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-4 border-l-4 border-slate-900">
           
           <div className="lg:col-span-1 p-10 border-r-4 border-b-4 border-slate-900">
              <h2 className="editorial-heading text-4xl lg:text-5xl text-slate-900 leading-tight mb-8">
                Jobs & <br />
                <span className="text-emerald-600">Skills</span>
             </h2>  <p className="text-[10px] font-black text-slate-400 leading-relaxed uppercase tracking-widest">
                  Labor market synthesis and predictive job matching for the 22 districts.
               </p>
           </div>

           <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3">
              {[
                { val: "14.5k", label: "Jobs Created" },
                { val: "120k", label: "Learners" },
                { val: "98%", label: "Placement" },
                { val: "85", label: "Courses" },
                { val: "12", label: "Sectors" },
                { val: "450+", label: "Partners" }
              ].map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="p-10 border-r-4 border-b-4 border-slate-900 hover:bg-emerald-600 hover:text-white transition-all group"
                >
                   <div className="text-5xl font-black mb-2 tracking-tighter">{s.val}</div>
                   <div className="text-[10px] font-black uppercase tracking-widest opacity-60">{s.label}</div>
                </motion.div>
              ))}
           </div>

           <div className="lg:col-span-4 p-12 bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-10">
              <div className="max-w-xl">
                 <h3 className="editorial-heading text-3xl mb-4 text-white uppercase tracking-tight">Direct Industry Pipeline.</h3>
                 <p className="text-slate-400 text-sm font-medium uppercase tracking-widest leading-relaxed">We are bypassing the traditional job hunt. AI maps talent directly to demand.</p>
              </div>
              <button 
                onClick={() => router.push('/contact')}
                className="bg-emerald-600 px-10 py-5 font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-transform shadow-[0_20px_40px_rgba(16,185,129,0.2)]"
              >
                 Apply for Skill Sync
              </button>
           </div>
        </div>
      </div>
    </section>
  );
}
