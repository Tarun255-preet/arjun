"use client";

import { motion } from "framer-motion";
import { Globe, Mail, Phone, MapPin, Building, User, Send, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function ContactSection() {
  const [preferredContact, setPreferredContact] = useState("email");

  return (
    <section id="contact" className="bg-slate-50 py-32 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-transparent to-slate-100/50 -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-emerald-100/30 rounded-[100%] blur-[120px] -z-10" />

      <div className="container relative z-10 mx-auto px-6 max-w-[1300px]">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-slate-200/50 border border-slate-200 text-slate-500 text-[10px] font-black tracking-widest uppercase mb-8"
          >
            <Globe size={14} className="text-slate-400" />
            Global Response Center
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-7xl font-black text-slate-800 tracking-tighter mb-6"
          >
            Connect <span className="text-emerald-600">with Us</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 text-lg lg:text-xl font-medium max-w-2xl"
          >
            Bridging the gap between AI innovation and administrative excellence.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Our Presence */}
          <div className="lg:col-span-5 space-y-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-black text-slate-800 mb-10 tracking-tight">Our Presence</h3>
              
              <div className="space-y-8">
                {/* Official Email */}
                <div className="flex items-start gap-6 group">
                  <div className="h-14 w-14 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-emerald-600 group-hover:shadow-md transition-all shrink-0">
                    <Mail size={22} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Official Email</div>
                    <a href="mailto:connect@arjun.haryana.gov.in" className="text-base font-bold text-slate-800 hover:text-emerald-600 transition-colors">connect@arjun.haryana.gov.in</a>
                  </div>
                </div>

                {/* Support Line */}
                <div className="flex items-start gap-6 group">
                  <div className="h-14 w-14 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-emerald-600 group-hover:shadow-md transition-all shrink-0">
                    <Phone size={22} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Support Line</div>
                    <a href="tel:+911722741234" className="text-base font-bold text-slate-800 hover:text-emerald-600 transition-colors">+91 172 274 1234</a>
                  </div>
                </div>

                {/* Headquarters */}
                <div className="flex items-start gap-6 group">
                  <div className="h-14 w-14 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-emerald-600 group-hover:shadow-md transition-all shrink-0">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Headquarters</div>
                    <div className="text-base font-bold text-slate-800">Civil Secretariat, Sector 1, Chandigarh</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Institutional Inquiries Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="premium-card p-8 rounded-[2rem] relative overflow-hidden group cursor-pointer"
            >
              <Building size={64} className="absolute top-4 right-4 text-slate-50 opacity-50 group-hover:scale-110 transition-transform duration-500 pointer-events-none" />
              <div className="relative z-10">
                <h4 className="text-lg font-black text-slate-700 mb-3 tracking-tight group-hover:text-emerald-600 transition-colors">Institutional Inquiries</h4>
                <p className="text-sm text-slate-500 font-medium leading-relaxed mb-6">For government departments and international partners.</p>
                <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-emerald-600 group-hover:gap-3 transition-all">
                  Partnership Portal <ArrowRight size={14} />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="premium-card rounded-[2.5rem] p-8 md:p-12 shadow-2xl"
            >
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                
                {/* Row 1: Name & Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Your Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                        <User size={18} />
                      </div>
                      <input 
                        type="text" 
                        placeholder="Jane Doe"
                        className="w-full bg-white border border-slate-200 text-slate-800 text-sm font-medium rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 block pl-12 p-3.5 transition-all outline-none"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Work Email</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 font-bold">
                        @
                      </div>
                      <input 
                        type="email" 
                        placeholder="jane@organization.com"
                        className="w-full bg-white border border-slate-200 text-slate-800 text-sm font-medium rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 block pl-12 p-3.5 transition-all outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 2: Phone & Org */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                        <Phone size={18} />
                      </div>
                      <input 
                        type="tel" 
                        placeholder="+91 98765 43210"
                        className="w-full bg-white border border-slate-200 text-slate-800 text-sm font-medium rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 block pl-12 p-3.5 transition-all outline-none"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Organization</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                        <Building size={18} />
                      </div>
                      <input 
                        type="text" 
                        placeholder="Company or Government Dept"
                        className="w-full bg-white border border-slate-200 text-slate-800 text-sm font-medium rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 block pl-12 p-3.5 transition-all outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 3: Type & Pref Contact */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Inquiry Type</label>
                    <select className="w-full bg-white border border-slate-200 text-slate-800 text-sm font-medium rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 block p-3.5 transition-all outline-none appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2394a3b8%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:16px_16px] bg-[right_16px_center] bg-no-repeat pr-10">
                      <option>General Inquiry</option>
                      <option>Partnership Proposal</option>
                      <option>Press & Media</option>
                      <option>Technical Support</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Preferred Contact</label>
                    <div className="flex rounded-xl border border-slate-200 overflow-hidden bg-white p-1">
                      {['Email', 'Phone', 'Video Call'].map((method) => {
                        const id = method.toLowerCase().replace(' ', '');
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setPreferredContact(id)}
                            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-[9px] font-black uppercase tracking-widest rounded-lg transition-all ${preferredContact === id ? 'bg-slate-100 text-slate-800 shadow-sm' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'}`}
                          >
                            {method === 'Email' && <Mail size={12} />}
                            {method === 'Phone' && <Phone size={12} />}
                            {method === 'Video Call' && <Globe size={12} />}
                            <span className="hidden sm:inline">{method}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Your Message</label>
                  <textarea 
                    rows={4}
                    placeholder="How can we help you today?"
                    className="w-full bg-white border border-slate-200 text-slate-800 text-sm font-medium rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 block p-4 transition-all outline-none resize-none"
                  ></textarea>
                </div>

                {/* Footer Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative flex items-center">
                      <input type="checkbox" className="peer sr-only" defaultChecked />
                      <div className="h-5 w-5 rounded border-2 border-slate-300 bg-white peer-checked:bg-emerald-500 peer-checked:border-emerald-500 transition-colors"></div>
                      <svg className="absolute w-5 h-5 text-white pointer-events-none opacity-0 peer-checked:opacity-100 p-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </div>
                    <span className="text-xs font-bold text-slate-500 group-hover:text-slate-800 transition-colors">Subscribe to ARJUN Newsroom updates</span>
                  </label>

                  <button 
                    type="submit"
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#6a8474] hover:bg-emerald-700 text-white font-black text-[10px] uppercase tracking-widest px-8 py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(106,132,116,0.3)] active:scale-95"
                  >
                    Initialize Transmission <Send size={14} />
                  </button>
                </div>

              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
