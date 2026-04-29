"use client";

import Link from "next/link";
import { MessageSquare, Link as LinkIcon, Code2, Mail, Zap, Globe, Shield, Terminal, Activity } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-dark-900 text-slate-400 pt-32 pb-16 relative overflow-hidden border-t border-white/5">
      {/* Background Effects */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-500/5 rounded-[100%] blur-[120px] translate-y-1/2 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] mix-blend-overlay pointer-events-none"></div>

      <div className="container relative z-10 mx-auto px-6 max-w-[1300px]">
        
        <div className="flex flex-col lg:flex-row justify-between gap-20 mb-32">
          
          {/* Brand & Social */}
          <div className="max-w-md">
            <Link href="/" className="mb-10 flex items-center gap-4 group w-fit">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 font-black text-white text-2xl group-hover:bg-emerald-500 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] border border-white/10 transition-all duration-300">A</div>
              <div className="flex flex-col">
                <span className="text-3xl font-black tracking-tighter text-white uppercase leading-none group-hover:text-emerald-400 transition-colors">ARJUN</span>
                <div className="flex items-center gap-2 mt-2">
                   <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                   <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-emerald-400">Systems Operational</span>
                </div>
              </div>
            </Link>
            <p className="mb-12 text-sm leading-relaxed font-medium text-slate-400">
              Advancing Haryana through Resilient Jobs, Urban Air Quality, and Next-Gen Skills. A pioneering AI council initiative by the Government of Haryana.
            </p>
            <div className="flex gap-4">
               {[
                 { icon: <MessageSquare size={18} />, label: "Chat" },
                 { icon: <LinkIcon size={18} />, label: "External" },
                 { icon: <Code2 size={18} />, label: "Developers" },
                 { icon: <Mail size={18} />, label: "Email" },
               ].map((social, i) => (
                 <a 
                   key={i} 
                   href="#" 
                   className="h-12 w-12 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all hover:scale-110 group/icon"
                   aria-label={social.label}
                 >
                    {social.icon}
                 </a>
               ))}
            </div>
          </div>

          {/* Newsroom */}
          <div className="w-full lg:w-[450px]">
             <div className="bg-dark-800/50 border border-white/5 rounded-[2rem] p-10 relative overflow-hidden group backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Zap size={64} className="absolute -top-4 -right-4 text-white/5 group-hover:text-emerald-500/10 transition-colors transform group-hover:rotate-12 duration-500" />
                
                <div className="relative z-10">
                   <h3 className="text-2xl font-black text-white mb-3 tracking-tight group-hover:text-emerald-400 transition-colors">Join the Newsroom</h3>
                   <p className="text-sm text-slate-400 mb-8 font-medium">Get the latest AI governance updates directly.</p>
                   <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed!'); }} className="flex flex-col sm:flex-row gap-3">
                      <input 
                        type="email" 
                        placeholder="Email address" 
                        required
                        className="flex-grow rounded-xl bg-dark-900 border border-white/10 px-6 py-4 text-sm text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all placeholder:text-slate-600"
                      />
                      <button 
                        type="submit"
                        className="bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-widest px-8 py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(5,150,105,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] active:scale-95 whitespace-nowrap"
                      >
                         Subscribe
                      </button>
                   </form>
                </div>
             </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-16 mb-24 border-t border-white/5 pt-24">
          {[
            { 
              title: "COALITION", 
              links: [
                { name: "About ARJUN", href: "/#about" }, 
                { name: "The Mission", href: "/#pillars" }, 
                { name: "Contact Us", href: "/contact" }, 
                { name: "Careers", href: "/#roadmap" }
              ] 
            },
            { 
              title: "ECOSYSTEM", 
              links: [
                { name: "AI for Clean Air", href: "/#clean-air" }, 
                { name: "Next-Gen Skills", href: "/#jobs" }, 
                { name: "HCASDP Program", href: "/#roadmap" }, 
                { name: "Data Insights", href: "/#data" }
              ] 
            },
            { 
              title: "RESOURCES", 
              links: [
                { name: "Research Portal", href: "/#innovation" }, 
                { name: "API Documentation", href: "/#network" }, 
                { name: "Open Data", href: "/#data" }, 
                { name: "Media Kit", href: "/#about" }
              ] 
            },
            { 
              title: "LEGAL", 
              links: [
                { name: "Privacy Policy", href: "#" }, 
                { name: "Terms of Service", href: "#" }, 
                { name: "Cookie Policy", href: "#" }, 
                { name: "Security", href: "#" }
              ] 
            },
          ].map((col, i) => (
            <div key={i}>
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-300 mb-8">{col.title}</h4>
              <ul className="space-y-4 text-sm font-medium text-slate-500">
                {col.links.map((link, j) => (
                  <li key={j}>
                    <Link href={link.href} className="hover:text-emerald-400 transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Global Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/5 pt-10">
          <div className="flex flex-wrap justify-center md:justify-start gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
             <div className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                <Globe size={14} className="text-slate-600" />
                <span>English (IN)</span>
             </div>
             <div className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                <Shield size={14} className="text-slate-600" />
                <span>Trust Center</span>
             </div>
             <div className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                <Terminal size={14} className="text-slate-600" />
                <span>Model V2.4.0</span>
             </div>
          </div>
          
          <div className="text-center md:text-right">
             <div className="text-[11px] font-bold text-slate-500 mb-1">
                © {currentYear} ARJUN Council. Government of Haryana.
             </div>
             <div className="text-[10px] font-medium text-slate-600">
                Designed & Developed with precision.
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
