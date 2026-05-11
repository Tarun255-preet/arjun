"use client";

import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    if (id === 'contact') {
      router.push('/contact');
      return;
    }

    if (id === 'newsroom') {
      if (pathname !== '/') {
        router.push('/#footer');
        return;
      }
      const element = document.getElementById('footer');
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    if (pathname !== '/') {
      router.push(`/#${id}`);
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Program', id: 'strategy' }, // Changed from 'program' to 'strategy' (HCASDP)
    { name: 'Core Modules', id: 'program' }, // Renamed from 'Program' to 'Core Modules'
    { name: 'Clean Air', id: 'clean-air' },
    { name: 'Jobs & Skills', id: 'jobs' },
    { name: 'Research', id: 'research' },
    { name: 'Contact', id: 'contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${isScrolled ? 'py-4 bg-white/80 backdrop-blur-xl border-b border-slate-100 shadow-sm' : 'py-10 bg-transparent'}`}>
      <div className="container-wide flex items-center justify-between">
         
         {/* Logo */}
         <div className="flex items-center gap-2 cursor-pointer group" onClick={() => handleNavClick('home')}>
            <div className="h-10 w-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-black shadow-lg group-hover:scale-110 transition-transform">A</div>
            <span className="text-xl font-black tracking-tighter text-slate-900 uppercase">ARJUN</span>
         </div>

         {/* Nav Links */}
         <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = item.id === 'contact' && pathname === '/contact';
              return (
                <button 
                  key={item.id} 
                  onClick={() => handleNavClick(item.id)}
                  className={`text-[10px] font-black uppercase tracking-widest transition-colors relative group ${isActive ? 'text-emerald-600' : 'text-slate-500'} hover:text-emerald-600`}
                >
                   {item.name}
                   <span className={`absolute -bottom-1 left-0 h-[2px] bg-emerald-600 transition-all ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </button>
              );
            })}
         </div>

         {/* CTA */}
         <button 
            onClick={() => handleNavClick('newsroom')}
            className="bg-slate-900 text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-3 hover:scale-105 transition-all shadow-xl"
         >
            Get Involved <ArrowRight size={14} />
         </button>

      </div>
    </nav>
  );
}
