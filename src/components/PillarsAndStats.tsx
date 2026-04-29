"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Users, Brain, ChevronRight, Globe, ArrowRight, X, Activity, BarChart3, TrendingDown, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function PillarsAndStats() {
  const [showCleanAirModal, setShowCleanAirModal] = useState(false);
  const [showJobsModal, setShowJobsModal] = useState(false);
  const [showSkillsModal, setShowSkillsModal] = useState(false);
  
  const updates = [
    "Haryana Launches AI Climate Mission 2030",
    "New Skill Hubs in 22 Districts",
    "Global Investors Summit 2025"
  ];

  const pillars = [
    {
      title: "AI for Clean Air",
      subtitle: "Real-time Monitoring • Predictive Action",
      icon: <Leaf size={20} />,
      color: "text-emerald-600",
      bg: "bg-emerald-100/50",
      onClick: () => setShowCleanAirModal(true),
    },
    {
      title: "AI for Jobs",
      subtitle: "Automation • Employment • Growth",
      icon: <Users size={20} />,
      color: "text-blue-600",
      bg: "bg-blue-100/50",
      onClick: () => setShowJobsModal(true),
    },
    {
      title: "Next-Gen Skills",
      subtitle: "Future Ready • Global Careers",
      icon: <Brain size={20} />,
      color: "text-orange-600",
      bg: "bg-orange-100/50",
      onClick: () => setShowSkillsModal(true),
    }
  ];

  return (
    <section id="pillars" className="relative py-24 overflow-hidden bg-slate-50">
      {/* Dynamic Background matching Hero exactly */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full bg-gradient-to-br from-primary-200/30 to-emerald-400/20 blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[700px] h-[700px] rounded-full bg-gradient-to-tr from-blue-200/30 to-cyan-400/20 blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="bg-amber-50/70 backdrop-blur-sm rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-amber-100/50">
          
          {/* Our Three Pillars Section */}
          <div className="mb-12">
            <h2 className="text-xl font-bold text-[#a68a64] tracking-tight mb-8 ml-2">Our Three Pillars</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pillars.map((p, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -4 }}
                  onClick={p.onClick}
                  className="bg-white rounded-3xl p-5 flex items-center justify-between shadow-sm border border-slate-50 cursor-pointer group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`h-12 w-12 rounded-full ${p.bg} flex items-center justify-center ${p.color} shrink-0`}>
                      {p.icon}
                    </div>
                    <div>
                      <h3 className="text-[15px] font-bold text-slate-800 leading-tight">{p.title}</h3>
                      <p className="text-[10px] text-slate-400 font-medium">{p.subtitle}</p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-slate-300 group-hover:text-slate-500 transition-colors" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Latest Updates Section */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-[#a68a64] tracking-tight ml-2">Latest Updates</h2>
            
            {/* Static Updates Row */}
            <div className="bg-white rounded-3xl p-4 flex items-center gap-8 shadow-sm border border-slate-50 overflow-x-auto no-scrollbar">
               <div className="h-10 w-10 rounded-full bg-[#eaf0ec] flex items-center justify-center shrink-0">
                  <Globe size={18} className="text-[#51725c]" />
               </div>
               
               <div className="flex items-center gap-10 whitespace-nowrap py-1">
                  {updates.map((update, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => alert(`Opening update: ${update}`)}
                      className="flex items-center gap-2 text-[13px] font-bold text-[#003366] hover:text-emerald-700 transition-colors cursor-pointer"
                    >
                      {update} <span className="text-[#a68a64] text-lg font-normal">→</span>
                    </div>
                  ))}
               </div>
            </div>

            {/* Partners Bar (Individual Hotspots) */}
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-50 relative group overflow-hidden">
               <div className="relative">
                 <img 
                   src="/partners.png" 
                   alt="ARJUN Council Partners" 
                   className="w-full h-auto min-w-[800px] object-contain"
                 />
                 
                 {/* Individual Clickable Hotspots */}
                 <div className="absolute inset-0 flex">
                   {[
                     "https://haryana.gov.in",
                     "https://www.india.gov.in",
                     "https://www.worldbank.org",
                     "https://www.weforum.org",
                     "https://www.undp.org",
                     "https://azure.microsoft.com",
                     "https://www.google.com",
                     "https://www.mit.edu"
                   ].map((url, i) => (
                     <a 
                       key={i}
                       href={url}
                       target="_blank"
                       rel="noopener noreferrer"
                       className="h-full flex-1 hover:bg-primary-500/5 transition-colors border-r border-transparent hover:border-primary-100/30 first:rounded-l-2xl last:rounded-r-2xl last:border-r-0"
                     />
                   ))}
                 </div>
               </div>
               
            </div>
          </div>
        </div>
      </div>

      {/* AI for Clean Air Modal */}
      <AnimatePresence>
        {showCleanAirModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative p-8 md:p-12 no-scrollbar"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-10">
                <div className="flex items-center gap-5">
                  <div className="h-16 w-16 rounded-3xl bg-emerald-50 flex items-center justify-center text-emerald-600 shadow-sm border border-emerald-100/50">
                    <Leaf size={32} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-slate-800 tracking-tight">AI for Clean Air</h2>
                    <p className="text-slate-400 font-bold text-sm tracking-wide">Real-time Monitoring • Predictive Action</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowCleanAirModal(false)}
                  className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-400"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Left Column: Overview & Stats */}
                <div className="lg:col-span-5">
                  <div className="mb-10">
                    <div className="flex items-center gap-2 text-slate-800 font-black text-sm uppercase tracking-widest mb-4">
                      <Activity size={16} className="text-orange-500" />
                      Overview
                    </div>
                    <p className="text-slate-500 font-medium leading-relaxed">
                      Haryana is combating urban pollution by deploying 1,200+ IoT sensors across Gurugram and Faridabad. AI models analyze real-time data to optimize traffic and factory emissions, actively preventing severe smog events before they peak.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: "Active Sensors", val: "1,240+", color: "bg-slate-50" },
                      { label: "Smog Events Prevented", val: "340", color: "bg-slate-50" },
                      { label: "Prediction Accuracy", val: "98%", color: "bg-slate-50" },
                    ].map((stat, i) => (
                      <div key={i} className={`${stat.color} p-5 rounded-3xl border border-slate-100 flex flex-col gap-1 ${i === 2 ? 'col-span-2' : ''}`}>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-tight">{stat.label}</span>
                        <span className="text-2xl font-black text-slate-800 tracking-tighter">{stat.val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column: Strategic Interventions */}
                <div className="lg:col-span-7">
                  <div className="bg-slate-50/50 rounded-[2rem] p-8 border border-slate-100/50">
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-2 text-slate-800 font-black text-sm uppercase tracking-widest">
                        <BarChart3 size={16} className="text-blue-500" />
                        Strategic Interventions
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-[10px] font-bold text-emerald-600 uppercase">
                        <TrendingDown size={12} /> Avg AQI Reduction: 18% ↓
                      </div>
                    </div>

                    <div className="space-y-4">
                      {[
                        { title: "Predictive Smog Alerts", desc: "AI-driven early warning system provides 48-hour forecasts for severe pollution events." },
                        { title: "Industrial Emission Tracking", desc: "Integration with local manufacturing plants using computer vision to monitor smokestacks." },
                        { title: "Traffic Flow Optimization", desc: "Smart traffic lights adjust dynamically based on localized pollution density." }
                      ].map((item, i) => (
                        <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex gap-4 items-start group hover:border-emerald-200 transition-colors">
                          <div className="h-2 w-2 rounded-full bg-emerald-500 mt-2 shrink-0 group-hover:scale-125 transition-transform" />
                          <div>
                            <h4 className="text-sm font-black text-slate-800 mb-1">{item.title}</h4>
                            <p className="text-[12px] text-slate-400 font-medium leading-relaxed">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* AI for Jobs Modal */}
      <AnimatePresence>
        {showJobsModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative p-8 md:p-12 no-scrollbar"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-10">
                <div className="flex items-center gap-5">
                  <div className="h-16 w-16 rounded-3xl bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm border border-blue-100/50">
                    <Users size={32} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-slate-800 tracking-tight">AI for Jobs</h2>
                    <p className="text-slate-400 font-bold text-sm tracking-wide">Automation • Employment • Growth</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowJobsModal(false)}
                  className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-400"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Left Column: Overview & Stats */}
                <div className="lg:col-span-5">
                  <div className="mb-10">
                    <div className="flex items-center gap-2 text-slate-800 font-black text-sm uppercase tracking-widest mb-4">
                      <Activity size={16} className="text-orange-500" />
                      Overview
                    </div>
                    <p className="text-slate-500 font-medium leading-relaxed">
                      The HCASDP program is connecting Haryana's youth to high-growth tech sectors by automating demand discovery and matching up-skilled talent with leading companies.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: "Total Placements", val: "14,500", color: "bg-slate-50" },
                      { label: "Partner Companies", val: "250+", color: "bg-slate-50" },
                      { label: "Sectors Covered", val: "12", color: "bg-slate-50" },
                    ].map((stat, i) => (
                      <div key={i} className={`${stat.color} p-5 rounded-3xl border border-slate-100 flex flex-col gap-1 ${i === 2 ? 'col-span-2' : ''}`}>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-tight">{stat.label}</span>
                        <span className="text-2xl font-black text-slate-800 tracking-tighter">{stat.val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column: Employment Growth Drivers */}
                <div className="lg:col-span-7">
                  <div className="bg-slate-50/50 rounded-[2rem] p-8 border border-slate-100/50">
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-2 text-slate-800 font-black text-sm uppercase tracking-widest">
                        <BarChart3 size={16} className="text-blue-500" />
                        Employment Growth Drivers
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-[10px] font-bold text-emerald-600 uppercase">
                        <TrendingUp size={12} /> Avg Salary Hike: 45% ↑
                      </div>
                    </div>

                    <div className="space-y-4">
                      {[
                        { title: "Hyper-Local Job Matching", desc: "Using AI algorithms to map youth profiles to regional industry needs." },
                        { title: "Green Economy Transition", desc: "Specialized focus on solar installation, EV manufacturing, and sustainable agriculture." },
                        { title: "Corporate Partnerships", desc: "Collaborations with Fortune 500 companies in Gurugram to guarantee internships." }
                      ].map((item, i) => (
                        <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex gap-4 items-start group hover:border-blue-200 transition-colors">
                          <div className="h-2 w-2 rounded-full bg-blue-500 mt-2 shrink-0 group-hover:scale-125 transition-transform" />
                          <div>
                            <h4 className="text-sm font-black text-slate-800 mb-1">{item.title}</h4>
                            <p className="text-[12px] text-slate-400 font-medium leading-relaxed">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* Next-Gen Skills Modal */}
      <AnimatePresence>
        {showSkillsModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative p-8 md:p-12 no-scrollbar"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-10">
                <div className="flex items-center gap-5">
                  <div className="h-16 w-16 rounded-3xl bg-orange-50 flex items-center justify-center text-orange-600 shadow-sm border border-orange-100/50">
                    <Brain size={32} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-slate-800 tracking-tight">Next-Gen Skills</h2>
                    <p className="text-slate-400 font-bold text-sm tracking-wide">Future Ready • Global Careers</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowSkillsModal(false)}
                  className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-400"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Left Column: Overview & Stats */}
                <div className="lg:col-span-5">
                  <div className="mb-10">
                    <div className="flex items-center gap-2 text-slate-800 font-black text-sm uppercase tracking-widest mb-4">
                      <Activity size={16} className="text-orange-500" />
                      Overview
                    </div>
                    <p className="text-slate-500 font-medium leading-relaxed">
                      Transitioning the workforce to AI, IoT, and Data Analytics with globally recognized certifications.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: "Youth Enrolled", val: "120,000+", color: "bg-slate-50" },
                      { label: "Certifications Issued", val: "85,000", color: "bg-slate-50" },
                      { label: "Active Courses", val: "85", color: "bg-slate-50" },
                    ].map((stat, i) => (
                      <div key={i} className={`${stat.color} p-5 rounded-3xl border border-slate-100 flex flex-col gap-1 ${i === 2 ? 'col-span-2' : ''}`}>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-tight">{stat.label}</span>
                        <span className="text-2xl font-black text-slate-800 tracking-tighter">{stat.val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column: Curriculum Innovations */}
                <div className="lg:col-span-7">
                  <div className="bg-slate-50/50 rounded-[2rem] p-8 border border-slate-100/50">
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-2 text-slate-800 font-black text-sm uppercase tracking-widest">
                        <BarChart3 size={16} className="text-blue-500" />
                        Curriculum Innovations
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-[10px] font-bold text-emerald-600 uppercase">
                        <TrendingUp size={12} /> Course Completion: 82%
                      </div>
                    </div>

                    <div className="space-y-4">
                      {[
                        { title: "Byte-Sized Learning Modules", desc: "Mobile-first courses for high engagement in rural districts." },
                        { title: "Global Certifications", desc: "AWS, Google, and Microsoft credentials for the international job market." },
                        { title: "Hands-on Tech Labs", desc: "Innovation centers in Tier-2 and Tier-3 cities with 3D printers and IoT kits." }
                      ].map((item, i) => (
                        <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex gap-4 items-start group hover:border-orange-200 transition-colors">
                          <div className="h-2 w-2 rounded-full bg-orange-500 mt-2 shrink-0 group-hover:scale-125 transition-transform" />
                          <div>
                            <h4 className="text-sm font-black text-slate-800 mb-1">{item.title}</h4>
                            <p className="text-[12px] text-slate-400 font-medium leading-relaxed">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
