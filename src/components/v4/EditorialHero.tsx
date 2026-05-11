"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
   Sun,
   Wind,
   Droplets,
   MapPin,
   ChevronDown,
   CloudFog,
   Gauge,
   Eye,
   ShieldCheck,
   Sparkles,
   ArrowRight,
   Target,
   Zap,
   BarChart3
} from "lucide-react";
import { useState, useRef, useEffect } from "react";

const districts = [
   "Ambala", "Bhiwani", "Chandigarh", "Charkhi Dadri", "Faridabad", "Fatehabad", "Gurugram",
   "Hisar", "Jhajjar", "Jind", "Kaithal", "Karnal", "Kurukshetra", "Mahendragarh",
   "Nuh", "Palwal", "Panchkula", "Panipat", "Rewari", "Rohtak", "Sirsa",
   "Sonipat", "Yamunanagar"
];

export default function EditorialHero() {
   const [selectedCity, setSelectedCity] = useState("Ambala");
   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
   const dropdownRef = useRef<HTMLDivElement>(null);

   useEffect(() => {
      function handleClickOutside(event: MouseEvent) {
         if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
            setIsDropdownOpen(false);
         }
      }
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
   }, []);

   const getCityData = (city: string) => {
      // Deterministic mock data based on city name
      const seed = city.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      const aqi = 60 + (seed % 120);
      const temp = 22 + (seed % 15);

      let status = "Good";
      let color = "text-emerald-500";
      let bgColor = "bg-emerald-500";
      if (aqi > 150) { status = "Unhealthy"; color = "text-red-500"; bgColor = "bg-red-500"; }
      else if (aqi > 100) { status = "Poor"; color = "text-orange-500"; bgColor = "bg-orange-500"; }
      else if (aqi > 50) { status = "Moderate"; color = "text-amber-500"; bgColor = "bg-amber-500"; }

      return { aqi, temp, status, color, bgColor, humidity: 30 + (seed % 45), wind: 8 + (seed % 18), visibility: 5 + (seed % 12), pressure: 970 + (seed % 50) };
   };

   const data = getCityData(selectedCity);

   return (
      <section className="relative min-h-screen bg-[#faf8f5] flex items-center pt-20 px-6 lg:px-16">

         <div className="container-wide w-full grid grid-cols-1 lg:grid-cols-12 gap-20 items-center z-10">

            {/* Left Side: The Heading */}
            <motion.div
               initial={{ opacity: 0, x: -50 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 1 }}
               className="lg:col-span-5 max-w-4xl"
            >
               <div className="text-emerald-600 font-black text-[10px] uppercase tracking-[0.6em] mb-12 ml-2">
                  Haryana State Council // Phase 01
               </div>

               <h1 className="editorial-heading text-4xl lg:text-6xl text-slate-900 leading-tight mb-8">
                  <span className="text-slate-500 block">Haryana's Intelligent</span>
                  <span className="block">Future Powered by</span>
                  <span className="text-emerald-600 block">AI & Sustainability</span>
               </h1>

               <div className="max-w-xl mb-16 ml-2">
                  <p className="text-slate-500 text-xl font-medium leading-relaxed">
                     Building the intelligent infrastructure of tomorrow.
                     ARJUN integrates deep-tech AI with Haryana's growth
                     drivers to solve the state's most critical challenges.
                  </p>
               </div>

            </motion.div>

            {/* Right Side: The Dashboard Card */}
            <motion.div
               initial={{ opacity: 0, x: 50 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 1, delay: 0.2 }}
               className="lg:col-span-7"
            >
               <div className="bg-white rounded-[2.5rem] shadow-[0_30px_80px_rgba(0,0,0,0.04)] border border-slate-100 p-8 max-w-2xl ml-auto">

                  {/* Dashboard Header */}
                  <div className="flex items-center justify-between mb-8 relative">
                     <div className="flex items-center gap-2 text-slate-900">
                        <MapPin size={18} className="text-emerald-600" />
                        <h4 className="text-lg font-bold tracking-tight">Live Air Quality Dashboard</h4>
                     </div>

                     {/* City Selector Dropdown */}
                     <div className="relative" ref={dropdownRef}>
                        <button
                           onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                           className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-600 cursor-pointer hover:bg-slate-50 transition-colors"
                        >
                           {selectedCity} <ChevronDown size={14} className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>

                        <AnimatePresence>
                           {isDropdownOpen && (
                              <motion.div
                                 initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                 animate={{ opacity: 1, y: 0, scale: 1 }}
                                 exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                 className="absolute right-0 mt-2 w-48 bg-white border border-slate-100 rounded-2xl shadow-2xl z-[100] max-h-64 overflow-y-auto"
                              >
                                 <div className="py-2">
                                    {districts.map((city) => (
                                       <button
                                          key={city}
                                          onClick={() => {
                                             setSelectedCity(city);
                                             setIsDropdownOpen(false);
                                          }}
                                          className={`w-full text-left px-5 py-2.5 text-xs font-bold transition-colors ${selectedCity === city ? 'text-emerald-600 bg-emerald-50' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
                                       >
                                          {city}
                                       </button>
                                    ))}
                                 </div>
                              </motion.div>
                           )}
                        </AnimatePresence>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     {/* Left Column */}
                     <div className="pr-0 md:pr-8 md:border-r border-slate-100">
                        <div className="flex items-center justify-between mb-8">
                           <div className="flex items-center gap-2">
                              <span className={`text-base font-bold ${data.color} uppercase tracking-wider`}>{data.status}</span>
                           </div>
                           <div className="flex items-baseline gap-1">
                              <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">AQI</span>
                              <span className="text-4xl font-black text-slate-900 tracking-tighter">{data.aqi}</span>
                           </div>
                        </div>

                        <div className="space-y-4 mb-8">
                           <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3 text-slate-400">
                                 <Wind size={14} /> <span className="text-[10px] font-bold uppercase tracking-wider">PM2.5</span>
                              </div>
                              <div className="flex items-center gap-3">
                                 <span className="text-xs font-bold text-slate-800">{Math.round(data.aqi * 0.45)} <span className="text-[10px] text-slate-400 font-normal ml-1">μg/m³</span></span>
                                 <div className="flex gap-0.5 h-1 w-12">
                                    <div className={`${data.bgColor} flex-1 rounded-full`} />
                                    <div className="bg-slate-100 flex-1 rounded-full" />
                                    <div className="bg-slate-100 flex-1 rounded-full" />
                                 </div>
                              </div>
                           </div>
                           <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3 text-slate-400">
                                 <Droplets size={14} /> <span className="text-[10px] font-bold uppercase tracking-wider">NO₂</span>
                              </div>
                              <div className="flex items-center gap-3">
                                 <span className="text-xs font-bold text-slate-800">{Math.round(data.aqi * 0.04)} <span className="text-[10px] text-slate-400 font-normal ml-1">μg/m³</span></span>
                                 <div className="flex gap-0.5 h-1 w-12">
                                    <div className="bg-emerald-500 flex-1 rounded-full" />
                                    <div className="bg-slate-100 flex-1 rounded-full" />
                                    <div className="bg-slate-100 flex-1 rounded-full" />
                                 </div>
                              </div>
                           </div>
                        </div>

                        <div className="mb-8">
                           <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-4">Today's AQI Trend</div>
                           <div className="flex items-end gap-1 h-16">
                              {[45, 52, 48, 40, 35, 38, 42, 55, 65, 75, 81, 85, 82, 78, 72, 68, 62, 58, 52, 48, 45, 42, 40, 38].map((h, i) => (
                                 <div key={i} className={`flex-1 rounded-t-sm transition-all duration-500 ${i >= 10 && i <= 15 ? 'bg-amber-400' : 'bg-amber-400/20'}`} style={{ height: `${(h / 100) * (data.aqi / 81) * 100}%` }} />
                              ))}
                           </div>
                           <div className="flex justify-between mt-2 text-[8px] font-bold text-slate-300">
                              <span>00:00</span>
                              <span>12:00</span>
                              <span>23:00</span>
                           </div>
                        </div>

                        <div className="mb-8">
                           <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">AQI Scale</div>
                           <div className="flex h-1.5 w-full gap-0.5">
                              <div className="bg-emerald-500 flex-1 rounded-l-full" />
                              <div className="bg-yellow-400 flex-1" />
                              <div className="bg-orange-500 flex-1" />
                              <div className="bg-red-500 flex-1" />
                              <div className="bg-purple-600 flex-1" />
                              <div className="bg-red-900 flex-1 rounded-r-full" />
                           </div>
                           <div className="flex justify-between mt-1 text-[8px] font-bold text-slate-300">
                              <span>0</span>
                              <span>50</span>
                              <span>100</span>
                              <span>150</span>
                              <span>200</span>
                              <span>300+</span>
                           </div>
                        </div>

                        <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100/50">
                           <div className="text-[9px] font-bold text-amber-600 uppercase mb-2 tracking-wider">Health Advisory</div>
                           <div className="flex gap-3">
                              <p className="text-[10px] text-amber-800 leading-relaxed font-medium">
                                 {data.aqi > 150 ? "Avoid outdoor activities. Use air purifiers." : "Air quality is acceptable for most people."}
                              </p>
                           </div>
                        </div>
                     </div>

                     {/* Right Column */}
                     <div className="space-y-6">
                        <div className="flex items-center justify-between">
                           <div className="h-14 w-14 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500 shadow-sm border border-amber-100/50">
                              <Sun size={32} />
                           </div>
                           <div className="text-right">
                              <div className="text-4xl font-black text-slate-900 tracking-tighter">{data.temp}°<span className="text-slate-400 font-normal text-2xl ml-1">C</span></div>
                              <div className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mt-1">Clear Sky</div>
                           </div>
                        </div>

                        <div className="flex gap-4 text-xs font-bold">
                           <span className="text-red-500 flex items-center gap-1">↑ {data.temp + 3}° <span className="text-slate-300 font-normal uppercase text-[9px]">High</span></span>
                           <span className="text-blue-500 flex items-center gap-1">↓ {data.temp - 5}° <span className="text-slate-300 font-normal uppercase text-[9px]">Low</span></span>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                           <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white transition-all duration-300">
                              <div className="text-[9px] font-bold text-slate-400 uppercase mb-1 flex items-center gap-1.5"><Droplets size={12} /> Humidity</div>
                              <div className="text-lg font-black text-slate-900">{data.humidity}%</div>
                           </div>
                           <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white transition-all duration-300">
                              <div className="text-[9px] font-bold text-slate-400 uppercase mb-1 flex items-center gap-1.5"><Wind size={12} /> Wind</div>
                              <div className="text-lg font-black text-slate-900">{data.wind} <span className="text-xs font-normal ml-1">km/h</span></div>
                           </div>
                           <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white transition-all duration-300">
                              <div className="text-[9px] font-bold text-slate-400 uppercase mb-1 flex items-center gap-1.5"><Eye size={12} /> Visibility</div>
                              <div className="text-lg font-black text-slate-900">{data.visibility} <span className="text-xs font-normal ml-1">km</span></div>
                           </div>
                           <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white transition-all duration-300">
                              <div className="text-[9px] font-bold text-slate-400 uppercase mb-1 flex items-center gap-1.5"><Gauge size={12} /> Pressure</div>
                              <div className="text-lg font-black text-slate-900">{data.pressure} <span className="text-xs font-normal ml-1">hPa</span></div>
                           </div>
                        </div>

                        <div className="pt-2">
                           <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">7-Day Outlook</div>
                           <div className="flex justify-between">
                              {['Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed'].map((d, i) => {
                                 let Icon = Sun;
                                 if (i === 5) Icon = CloudFog;
                                 if (i === 6) Icon = Zap;
                                 return (
                                    <div key={i} className="flex flex-col items-center gap-1">
                                       <span className="text-[8px] font-bold text-slate-300 uppercase">{d}</span>
                                       <Icon size={14} className={i === 5 ? "text-blue-400" : i === 6 ? "text-purple-400" : "text-amber-400"} />
                                       <span className="text-[10px] font-bold text-slate-900">{32 + i}°</span>
                                    </div>
                                 );
                              })}
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </motion.div>
         </div>

         {/* Subtle Background Elements */}
         <div className="absolute top-0 right-0 w-1/3 h-screen bg-gradient-to-l from-emerald-50/20 to-transparent pointer-events-none" />
      </section>
   );
}
