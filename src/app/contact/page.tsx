"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, ArrowRight, User, Building, Video, ChevronDown, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [preferredContact, setPreferredContact] = useState("email");

  return (
    <main className="min-h-screen bg-[#faf8f5] overflow-x-hidden">

      <section className="pt-48 pb-32 px-6">
        <div className="max-w-[1400px] mx-auto">
          
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-32">
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-slate-100 border border-slate-200 mb-8"
             >
                <div className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Global Response Center</span>
             </motion.div>
             
             <motion.h2 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.1 }}
               className="text-4xl lg:text-6xl font-black text-slate-800 tracking-tighter mb-6 uppercase"
             >
                Connect <span className="text-emerald-600">with Us</span>
             </motion.h2>
             
             <motion.p 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.2 }}
               className="text-slate-500 text-xl max-w-3xl font-medium leading-relaxed"
             >
                Bridging the gap between AI innovation and administrative excellence.
             </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
             
             {/* Left Column: Our Presence */}
             <div className="lg:col-span-4 space-y-12 pt-10">
                <div>
                   <h3 className="text-2xl font-black text-slate-900 mb-10">Our Presence</h3>
                   <div className="space-y-6">
                      {[
                        { icon: <Mail size={20} />, label: "Official Email", val: "connect@arjun.haryana.gov.in" },
                        { icon: <Phone size={20} />, label: "Support Line", val: "+91 172 274 1234" },
                        { icon: <MapPin size={20} />, label: "Headquarters", val: "Civil Secretariat, Sector 1, Chandigarh" }
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-6 group">
                           <div className="h-12 w-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 border border-slate-100 shadow-sm transition-colors group-hover:border-emerald-500/30 group-hover:text-emerald-500">
                              {item.icon}
                           </div>
                           <div>
                              <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">{item.label}</div>
                              <div className="text-sm font-bold text-slate-900 leading-snug">{item.val}</div>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>

                <div className="p-10 bg-white/50 border border-slate-100 rounded-[2.5rem] relative overflow-hidden group">
                   <div className="relative z-10">
                      <div className="flex items-center justify-between mb-6">
                         <h4 className="text-xl font-black text-slate-900">Institutional Inquiries</h4>
                         <Building size={24} className="text-slate-100" />
                      </div>
                      <p className="text-slate-500 text-sm mb-8 leading-relaxed font-medium">For government departments and international partners.</p>
                      <button className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 hover:gap-6 transition-all">
                         Partnership Portal <ArrowRight size={16} className="text-emerald-500" />
                      </button>
                   </div>
                </div>
             </div>

             {/* Right Column: The Form */}
             <div className="lg:col-span-8">
                 <motion.div
                   initial={{ opacity: 0, scale: 0.98 }}
                   animate={{ opacity: 1, scale: 1 }}
                   transition={{ delay: 0.3 }}
                   className="bg-white rounded-[2.5rem] p-8 lg:p-12 shadow-[0_40px_100px_rgba(0,0,0,0.02)] border border-slate-100"
                 >
                    <form className="space-y-8">
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Name */}
                          <div className="space-y-3">
                             <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Your Name</label>
                             <div className="relative group">
                                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-500 transition-colors">
                                   <User size={16} />
                                </div>
                                <input type="text" placeholder="Jane Doe" className="w-full bg-[#fbfcfd] border border-slate-100 rounded-xl px-12 py-3.5 text-xs font-bold text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-emerald-500/30 focus:bg-white transition-all shadow-sm" />
                             </div>
                          </div>
                          {/* Work Email */}
                          <div className="space-y-3">
                             <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Work Email</label>
                             <div className="relative group">
                                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-500 transition-colors">
                                   <Mail size={16} />
                                </div>
                                <input type="email" placeholder="jane@organization.com" className="w-full bg-[#fbfcfd] border border-slate-100 rounded-xl px-12 py-3.5 text-xs font-bold text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-emerald-500/30 focus:bg-white transition-all shadow-sm" />
                             </div>
                          </div>
                          {/* Phone Number */}
                          <div className="space-y-3">
                             <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                             <div className="relative group">
                                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-500 transition-colors">
                                   <Phone size={16} />
                                </div>
                                <input type="text" placeholder="+91 98765 43210" className="w-full bg-[#fbfcfd] border border-slate-100 rounded-xl px-12 py-3.5 text-xs font-bold text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-emerald-500/30 focus:bg-white transition-all shadow-sm" />
                             </div>
                          </div>
                          {/* Organization */}
                          <div className="space-y-3">
                             <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Organization</label>
                             <div className="relative group">
                                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-500 transition-colors">
                                   <Building size={16} />
                                </div>
                                <input type="text" placeholder="Company or Government Dept" className="w-full bg-[#fbfcfd] border border-slate-100 rounded-xl px-12 py-3.5 text-xs font-bold text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-emerald-500/30 focus:bg-white transition-all shadow-sm" />
                             </div>
                          </div>
                          {/* Inquiry Type */}
                          <div className="space-y-3">
                             <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Inquiry Type</label>
                             <div className="relative">
                                <select className="w-full bg-[#fbfcfd] border border-slate-100 rounded-xl px-6 py-3.5 text-xs font-bold text-slate-900 focus:outline-none focus:border-emerald-500/30 focus:bg-white transition-all appearance-none cursor-pointer shadow-sm">
                                   <option>General Inquiry</option>
                                   <option>Strategic Partnership</option>
                                   <option>Technical Implementation</option>
                                   <option>Media & Press</option>
                                </select>
                                <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none" size={16} />
                             </div>
                          </div>
                          {/* Preferred Contact */}
                          <div className="space-y-3">
                             <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Preferred Contact</label>
                             <div className="flex gap-1.5 p-1 bg-[#fbfcfd] border border-slate-100 rounded-xl shadow-sm">
                                {[
                                  { id: 'email', icon: <Mail size={12} />, label: 'Email' },
                                  { id: 'phone', icon: <Phone size={12} />, label: 'Phone' },
                                  { id: 'video', icon: <Video size={12} />, label: 'Video Call' }
                                ].map((opt) => (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => setPreferredContact(opt.id)}
                                    className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all ${preferredContact === opt.id ? 'bg-white text-slate-900 shadow-sm border border-slate-100' : 'text-slate-400 hover:text-slate-600'}`}
                                  >
                                     {opt.icon} {opt.label}
                                  </button>
                                ))}
                             </div>
                          </div>
                       </div>

                       {/* Message */}
                       <div className="space-y-3">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Your Message</label>
                          <textarea rows={4} placeholder="How can we help you today?" className="w-full bg-[#fbfcfd] border border-slate-100 rounded-[1.5rem] px-6 py-6 text-xs font-bold text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-emerald-500/30 focus:bg-white transition-all resize-none shadow-sm"></textarea>
                       </div>

                       {/* Footer: Newsroom & Submit */}
                       <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-8 border-t border-slate-50">
                          <label className="flex items-center gap-3 cursor-pointer group">
                             <input type="checkbox" className="w-5 h-5 rounded-md border-slate-200 text-emerald-600 focus:ring-emerald-500 transition-colors" />
                             <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-600 transition-colors">Subscribe to ARJUN Updates</span>
                          </label>
                          <button className="w-full md:w-auto bg-[#738a7c] hover:bg-[#627669] text-white px-8 py-4 rounded-xl font-black text-[9px] uppercase tracking-[0.3em] flex items-center justify-center gap-3 shadow-lg transition-all active:scale-95 group">
                             Send Transmission <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          </button>
                       </div>
                    </form>
                 </motion.div>
             </div>

          </div>
        </div>
      </section>

    </main>
  );
}
