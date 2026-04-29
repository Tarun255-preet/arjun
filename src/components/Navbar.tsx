"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  const links = [
    { name: "HOME", href: "/", active: true },
    { name: "ABOUT", href: "/#about" },
    { name: "PROGRAM", href: "/#roadmap" },
    { name: "CLEAN AIR", href: "/#clean-air" },
    { name: "JOBS & SKILLS", href: "/#jobs" },
    { name: "RESEARCH", href: "/#innovation" },
    { name: "CONTACT", href: "/contact" },
  ];

  return (
    <motion.div 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-4' : 'py-6'}`}
    >
      <nav className={`container mx-auto max-w-[1300px] transition-all duration-500 ${scrolled ? 'glass-panel rounded-full px-6 shadow-lg border-white/20' : 'bg-transparent px-4'}`}>
        <div className={`flex items-center justify-between transition-all duration-500 ${scrolled ? 'h-16' : 'h-20'}`}>
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 font-black text-white text-xl shadow-[0_0_20px_rgba(22,163,74,0.4)] group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                 A
              </div>
              <span className="text-2xl font-black tracking-tighter text-slate-800">ARJUN</span>
            </Link>
            <div className="h-10 w-px bg-slate-200 mx-2 hidden md:block" />
            <div className="hidden md:block bg-primary-50/50 border border-primary-100/50 rounded-lg px-3 py-1.5 backdrop-blur-sm">
               <div className="text-[7px] font-black leading-tight text-primary-900 uppercase">
                  AI FOR RESILIENT JOBS, URBAN AIR<br />QUALITY & NEXT-GEN SKILLS COUNCIL
               </div>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-6 lg:flex">
            {links.map((link) => (
              <Link 
                key={link.name}
                href={link.href} 
                className="relative group text-[11px] font-black tracking-widest text-slate-500 hover:text-slate-900 transition-colors py-2"
              >
                {link.name}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-primary-500 transition-all duration-300 ${link.active ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </Link>
            ))}
          </div>

          <Link href="/#footer" className="flex items-center gap-2 rounded-full border-2 border-primary-500 px-6 py-2.5 text-[10px] font-black tracking-widest uppercase text-primary-600 transition-all hover:bg-primary-500 hover:text-white hover:shadow-[0_0_20px_rgba(34,197,94,0.3)] active:scale-95">
            GET INVOLVED <ArrowRight size={14} />
          </Link>
        </div>
      </nav>
    </motion.div>
  );
}
