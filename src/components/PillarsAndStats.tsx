"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Users, Brain, ChevronRight, Globe, X, Activity, BarChart3 } from "lucide-react";

interface ModalProps {
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  colorVar: "primary" | "accent" | "secondary";
  onClose: () => void;
  children: React.ReactNode;
}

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
      colorVar: "primary" as const,
      onClick: () => setShowCleanAirModal(true),
    },
    {
      title: "AI for Jobs",
      subtitle: "Automation • Employment • Growth",
      icon: <Users size={20} />,
      colorVar: "accent" as const,
      onClick: () => setShowJobsModal(true),
    },
    {
      title: "Next-Gen Skills",
      subtitle: "Future Ready • Global Careers",
      icon: <Brain size={20} />,
      colorVar: "secondary" as const,
      onClick: () => setShowSkillsModal(true),
    }
  ];

  return (
    <section id="pillars" className="relative py-24 overflow-hidden bg-transparent">
      <div className="container mx-auto px-6 max-w-[1300px] relative z-10">

        {/* Our Three Pillars Section */}
        <div className="mb-12">
          <h2 className="text-xl font-bold text-slate-400 mb-6 ml-2 uppercase tracking-widest text-[11px]">Our Three Pillars</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((p, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4, scale: 1.02 }}
                onClick={p.onClick}
                className="premium-card p-8 flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center gap-5">
                  <div 
                    style={{ 
                      backgroundColor: `var(--${p.colorVar}-glow)`, 
                      color: `var(--${p.colorVar})`,
                      borderColor: `rgba(255,255,255,0.1)` 
                    }} 
                    className="h-12 w-12 rounded-full flex items-center justify-center shrink-0 border transition-colors"
                  >
                    {p.icon}
                  </div>
                  <div>
                    <h3 className="text-[15px] font-bold text-white leading-tight transition-colors group-hover:text-[var(--primary)]">{p.title}</h3>
                    <p className="text-[10px] text-slate-400 font-medium mt-1 uppercase tracking-wider">{p.subtitle}</p>
                  </div>
                </div>
                <div className="h-8 w-8 rounded-full border border-white/5 flex items-center justify-center text-slate-600 group-hover:text-[var(--primary)] group-hover:border-[var(--primary)] transition-all">
                  <ChevronRight size={18} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Latest Updates Section */}
        <div className="mb-12">
          <h2 className="text-xl font-bold text-slate-400 mb-6 ml-2 uppercase tracking-widest text-[11px]">Latest Updates</h2>
          <div className="bg-slate-900/40 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-6 flex items-center gap-10 shadow-2xl overflow-x-auto no-scrollbar">
            <div className="h-14 w-14 rounded-full bg-[var(--primary-glow)] flex items-center justify-center shrink-0 border border-[var(--primary)]/20">
              <Globe size={24} className="text-[var(--primary)]/60" />
            </div>

            <div className="flex items-center gap-12 whitespace-nowrap py-2">
              {updates.map((update, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 text-sm font-bold text-slate-300 hover:text-[var(--primary)] transition-colors cursor-pointer group"
                >
                  {update} <span className="text-slate-600 group-hover:text-[var(--primary)] transition-colors">→</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showCleanAirModal && (
          <Modal
            title="AI for Clean Air"
            subtitle="Real-time Monitoring • Predictive Action"
            icon={<Leaf size={28} />}
            colorVar="primary"
            onClose={() => setShowCleanAirModal(false)}
          >
            <CleanAirModalContent colorVar="primary" />
          </Modal>
        )}
        {showJobsModal && (
          <Modal
            title="AI for Jobs"
            subtitle="Automation • Employment • Growth"
            icon={<Users size={28} />}
            colorVar="accent"
            onClose={() => setShowJobsModal(false)}
          >
            <JobsModalContent colorVar="accent" />
          </Modal>
        )}
        {showSkillsModal && (
          <Modal
            title="Next-Gen Skills"
            subtitle="Future Ready • Global Careers"
            icon={<Brain size={28} />}
            colorVar="secondary"
            onClose={() => setShowSkillsModal(false)}
          >
            <SkillsModalContent colorVar="secondary" />
          </Modal>
        )}
      </AnimatePresence>
    </section>
  );
}

function Modal({ title, subtitle, icon, colorVar, onClose, children }: ModalProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-slate-900 border border-white/10 rounded-[3rem] w-full max-w-5xl p-8 md:p-12 shadow-[0_0_100px_rgba(0,0,0,0.5)] relative overflow-hidden"
      >
        {/* Background Accent */}
        <div 
          style={{ backgroundColor: `var(--${colorVar})` }} 
          className="absolute top-0 right-0 w-[40%] h-[40%] opacity-10 blur-[100px] pointer-events-none" 
        />

        <div className="flex items-start justify-between mb-10 relative z-10">
          <div className="flex items-center gap-5">
            <div 
              style={{ backgroundColor: `var(--${colorVar}-glow)`, color: `var(--${colorVar})`, borderColor: `var(--${colorVar})` }} 
              className="h-16 w-16 rounded-2xl flex items-center justify-center border shrink-0"
            >
               {icon}
            </div>
            <div>
              <h2 className="text-3xl font-black text-white tracking-tight">{title}</h2>
              {subtitle && <p className="text-slate-400 font-bold text-xs mt-1 uppercase tracking-widest">{subtitle}</p>}
            </div>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-white/5 rounded-full text-slate-500 hover:text-white transition-all border border-transparent hover:border-white/10">
            <X size={24} />
          </button>
        </div>
        <div className="relative z-10">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

function CleanAirModalContent({ colorVar }: { colorVar: string }) {
  const stats = [
    { label: "ACTIVE SENSORS", val: "1,240+" },
    { label: "SMOG EVENTS PREVENTED", val: "340" },
    { label: "PREDICTION ACCURACY", val: "98%" }
  ];

  const interventions = [
    {
      title: "Predictive Smog Alerts",
      desc: "AI-driven early warning system provides 48-hour forecasts for severe pollution events."
    },
    {
      title: "Industrial Emission Tracking",
      desc: "Integration with local manufacturing plants using computer vision to monitor smokestacks."
    },
    {
      title: "Traffic Flow Optimization",
      desc: "Smart traffic lights adjust dynamically based on localized pollution density."
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {/* Left Column: Overview */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Activity size={20} style={{ color: `var(--${colorVar})` }} className="opacity-60" />
          <h3 className="text-lg font-black text-white uppercase tracking-wider">Overview</h3>
        </div>
        <p className="text-slate-400 font-medium leading-relaxed mb-10 text-base">
          Haryana is combating urban pollution by deploying 1,200+ IoT sensors
          across Gurugram and Faridabad. AI models analyze real-time data to
          optimize traffic and factory emissions.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <div key={i} className={`bg-white/5 p-6 rounded-[2rem] border border-white/5 ${i === 2 ? 'sm:col-span-2' : ''}`}>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2 block">{s.label}</span>
              <div className="text-3xl font-black text-white tracking-tighter">{s.val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column: Strategic Interventions */}
      <div className="bg-white/5 rounded-[2.5rem] p-8 border border-white/5">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <BarChart3 size={20} style={{ color: `var(--${colorVar})` }} className="opacity-60" />
            <h3 className="text-lg font-black text-white uppercase tracking-wider">Strategic Interventions</h3>
          </div>
          <div 
            style={{ backgroundColor: `var(--${colorVar}-glow)`, color: `var(--${colorVar})`, borderColor: `var(--${colorVar})` }} 
            className="px-3 py-1.5 rounded-full text-[10px] font-black flex items-center gap-1.5 border border-opacity-20"
          >
            <Activity size={12} className="rotate-180" />
            AQI Reduction: 18% ↓
          </div>
        </div>

        <div className="space-y-4">
          {interventions.map((item, i) => (
            <div key={i} className="bg-slate-900/50 p-5 rounded-3xl border border-white/5 transition-all group">
              <div className="flex items-start gap-4">
                <div 
                   style={{ backgroundColor: `var(--${colorVar})`, boxShadow: `0 0 10px var(--${colorVar})` }} 
                   className="h-2 w-2 rounded-full mt-2 shrink-0" 
                />
                <div>
                  <h4 style={{ color: 'white' }} className="font-bold text-sm mb-1 transition-colors group-hover:opacity-80">{item.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function JobsModalContent({ colorVar }: { colorVar: string }) {
  const stats = [
    { label: "TOTAL PLACEMENTS", val: "14,500" },
    { label: "PARTNER COMPANIES", val: "250+" },
    { label: "SECTORS COVERED", val: "12" }
  ];

  const drivers = [
    {
      title: "Hyper-Local Job Matching",
      desc: "Using AI algorithms to map youth profiles to regional industry needs."
    },
    {
      title: "Green Economy Transition",
      desc: "Specialized focus on solar installation, EV manufacturing, and sustainable agriculture."
    },
    {
      title: "Corporate Partnerships",
      desc: "Collaborations with Fortune 500 companies in Gurugram to guarantee internships."
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {/* Left Column: Overview */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Activity size={20} style={{ color: `var(--${colorVar})` }} className="opacity-60" />
          <h3 className="text-lg font-black text-white uppercase tracking-wider">Overview</h3>
        </div>
        <p className="text-slate-400 font-medium leading-relaxed mb-10 text-base">
          The HCASDP program is connecting Haryana&apos;s youth to high-growth tech
          sectors by automating demand discovery and matching up-skilled talent.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <div key={i} className={`bg-white/5 p-6 rounded-[2rem] border border-white/5 ${i === 2 ? 'sm:col-span-1' : ''}`}>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2 block">{s.label}</span>
              <div className="text-3xl font-black text-white tracking-tighter">{s.val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column: Employment Growth Drivers */}
      <div className="bg-white/5 rounded-[2.5rem] p-8 border border-white/5">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <BarChart3 size={20} style={{ color: `var(--${colorVar})` }} className="opacity-60" />
            <h3 className="text-lg font-black text-white uppercase tracking-wider">Employment Growth Drivers</h3>
          </div>
          <div 
             style={{ backgroundColor: `var(--${colorVar}-glow)`, color: `var(--${colorVar})`, borderColor: `var(--${colorVar})` }} 
             className="px-3 py-1.5 rounded-full text-[10px] font-black flex items-center gap-1.5 border border-opacity-20"
          >
            <Activity size={12} className="" />
            Salary Hike: 45% ↑
          </div>
        </div>

        <div className="space-y-4">
          {drivers.map((item, i) => (
            <div key={i} className="bg-slate-900/50 p-5 rounded-3xl border border-white/5 transition-all group">
              <div className="flex items-start gap-4">
                <div 
                   style={{ backgroundColor: `var(--${colorVar})`, boxShadow: `0 0 10px var(--${colorVar})` }} 
                   className="h-2 w-2 rounded-full mt-2 shrink-0" 
                />
                <div>
                  <h4 style={{ color: 'white' }} className="font-bold text-sm mb-1 transition-colors group-hover:opacity-80">{item.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SkillsModalContent({ colorVar }: { colorVar: string }) {
  const stats = [
    { label: "YOUTH ENROLLED", val: "120,000+" },
    { label: "CERTIFICATIONS ISSUED", val: "85,000" },
    { label: "ACTIVE COURSES", val: "85" }
  ];

  const innovations = [
    {
      title: "Byte-Sized Learning Modules",
      desc: "Mobile-first courses for high engagement in rural districts."
    },
    {
      title: "Global Certifications",
      desc: "AWS, Google, and Microsoft credentials for the international job market."
    },
    {
      title: "Hands-on Tech Labs",
      desc: "Innovation centers in Tier-2 and Tier-3 cities with 3D printers and IoT kits."
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {/* Left Column: Overview */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Activity size={20} style={{ color: `var(--${colorVar})` }} className="opacity-60" />
          <h3 className="text-lg font-black text-white uppercase tracking-wider">Overview</h3>
        </div>
        <p className="text-slate-400 font-medium leading-relaxed mb-10 text-base">
          Transitioning the workforce to AI, IoT, and Data Analytics with
          globally recognized certifications.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <div key={i} className={`bg-white/5 p-6 rounded-[2rem] border border-white/5 ${i === 2 ? 'sm:col-span-1' : ''}`}>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2 block">{s.label}</span>
              <div className="text-3xl font-black text-white tracking-tighter">{s.val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column: Curriculum Innovations */}
      <div className="bg-white/5 rounded-[2.5rem] p-8 border border-white/5">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <BarChart3 size={20} style={{ color: `var(--${colorVar})` }} className="opacity-60" />
            <h3 className="text-lg font-black text-white uppercase tracking-wider">Curriculum Innovations</h3>
          </div>
          <div className="bg-[var(--primary-glow)] text-[var(--primary)] px-3 py-1.5 rounded-full text-[10px] font-black flex items-center gap-1.5 border border-[var(--primary)]/20">
            <Activity size={12} className="" />
            Completion: 82%
          </div>
        </div>

        <div className="space-y-4">
          {innovations.map((item, i) => (
            <div key={i} className="bg-slate-900/50 p-5 rounded-3xl border border-white/5 transition-all group">
              <div className="flex items-start gap-4">
                <div 
                   style={{ backgroundColor: `var(--${colorVar})`, boxShadow: `0 0 10px var(--${colorVar})` }} 
                   className="h-2 w-2 rounded-full mt-2 shrink-0" 
                />
                <div>
                  <h4 style={{ color: 'white' }} className="font-bold text-sm mb-1 transition-colors group-hover:opacity-80">{item.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
