"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MapPin, 
  ChevronDown, 
  Leaf, 
  Activity, 
  CloudSun, 
  Droplets, 
  Wind, 
  RefreshCw,
  AlertCircle
} from "lucide-react";

const CITIES = [
  { name: "Ambala", lat: 30.3782, lon: 76.7767 },
  { name: "Bhiwani", lat: 28.7830, lon: 76.1394 },
  { name: "Chandigarh", lat: 30.7333, lon: 76.7794 },
  { name: "Charkhi Dadri", lat: 28.5921, lon: 76.2653 },
  { name: "Faridabad", lat: 28.4089, lon: 77.3178 },
  { name: "Fatehabad", lat: 29.5133, lon: 75.4522 },
  { name: "Gurugram", lat: 28.4595, lon: 77.0266 },
  { name: "Hisar", lat: 29.1492, lon: 75.7217 },
  { name: "Jhajjar", lat: 28.6063, lon: 76.6565 },
  { name: "Jind", lat: 29.3176, lon: 76.3134 },
  { name: "Kaithal", lat: 29.8015, lon: 76.3996 },
  { name: "Karnal", lat: 29.6857, lon: 76.9907 },
  { name: "Kurukshetra", lat: 29.9691, lon: 76.8783 },
  { name: "Mahendragarh", lat: 28.2725, lon: 76.1477 },
  { name: "Nuh", lat: 28.1066, lon: 77.0098 },
  { name: "Palwal", lat: 28.1476, lon: 77.3263 },
  { name: "Panchkula", lat: 30.6915, lon: 76.8537 },
  { name: "Panipat", lat: 29.3909, lon: 76.9635 },
  { name: "Rewari", lat: 28.1834, lon: 76.6133 },
  { name: "Rohtak", lat: 28.8955, lon: 76.6066 },
  { name: "Sirsa", lat: 29.5332, lon: 75.0177 },
  { name: "Sonipat", lat: 28.9948, lon: 77.0194 },
  { name: "Yamunanagar", lat: 30.1290, lon: 77.2674 },
];

interface AQIData {
  aqi: number;
  minAqi: number;
  maxAqi: number;
  hourlyAqi: number[];
  pm2_5: number;
  pm10: number;
  no2: number;
  so2: number;
  co: number;
  temp: number;
  humidity: number;
  wind: number;
  pressure: number;
  visibility: number;
  forecast: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
  status: {
    label: string;
    color: string;
    bg: string;
    hex: string;
    advisory: string;
  };
}

export default function AirQualityDashboard() {
  const [selectedCity, setSelectedCity] = useState(CITIES[0]);
  const [data, setData] = useState<AQIData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getAQIStatus = (aqi: number) => {
    if (aqi <= 50) return { 
      label: "Good", 
      color: "text-emerald-400", 
      bg: "bg-emerald-500", 
      hex: "#10b981",
      advisory: "Air quality is satisfactory. It's a great day for outdoor activities."
    };
    if (aqi <= 100) return { 
      label: "Moderate", 
      color: "text-amber-400", 
      bg: "bg-amber-500", 
      hex: "#fbbf24",
      advisory: "Sensitive individuals should limit prolonged outdoor exertion."
    };
    if (aqi <= 150) return { 
      label: "Unhealthy (SG)", 
      color: "text-orange-400", 
      bg: "bg-orange-500", 
      hex: "#fb923c",
      advisory: "Members of sensitive groups should reduce outdoor time."
    };
    if (aqi <= 200) return { 
      label: "Unhealthy", 
      color: "text-red-400", 
      bg: "bg-red-500", 
      hex: "#f87171",
      advisory: "Everyone should limit outdoor activities. Wear an N95 mask."
    };
    return { 
      label: "Hazardous", 
      color: "text-rose-500", 
      bg: "bg-rose-600", 
      hex: "#e11d48",
      advisory: "Emergency condition. Stay indoors and use air purifiers."
    };
  };

  const fetchData = useCallback(async (city: typeof CITIES[0]) => {
    setLoading(true);
    setError(false);
    try {
      const [aqResponse, weatherResponse] = await Promise.all([
        fetch(
          `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${city.lat}&longitude=${city.lon}&current=us_aqi,pm2_5,pm10,nitrogen_dioxide,sulphur_dioxide,carbon_monoxide&hourly=us_aqi&timezone=auto`
        ),
        fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
        )
      ]);

      if (!aqResponse.ok || !weatherResponse.ok) throw new Error("Failed to fetch data");

      const aqData = await aqResponse.json();
      const weatherData = await weatherResponse.json();

      const hourlyAqi = aqData.hourly.us_aqi.slice(-24);
      const minAqi = Math.min(...hourlyAqi);
      const maxAqi = Math.max(...hourlyAqi);

      setData({
        aqi: aqData.current.us_aqi,
        minAqi,
        maxAqi,
        hourlyAqi,
        pm2_5: aqData.current.pm2_5,
        pm10: aqData.current.pm10,
        no2: aqData.current.nitrogen_dioxide,
        so2: aqData.current.sulphur_dioxide,
        co: aqData.current.carbon_monoxide,
        temp: weatherData.current.temperature_2m,
        humidity: weatherData.current.relative_humidity_2m,
        wind: weatherData.current.wind_speed_10m,
        pressure: weatherData.current.surface_pressure,
        visibility: 10,
        forecast: weatherData.daily,
        status: getAQIStatus(aqData.current.us_aqi)
      });
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(selectedCity);
  }, [selectedCity, fetchData]);


  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const getDayName = (dateStr: string) => {
    const date = new Date(dateStr);
    return dayNames[date.getDay()];
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, rotateY: 10 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      style={{ perspective: 1000 }}
      className="relative w-full"
    >
      <div className="bg-slate-900 border border-white/10 backdrop-blur-xl shadow-[0_0_100px_rgba(0,0,0,0.5)] rounded-[32px] p-5 lg:p-6 relative max-w-[550px] mx-auto lg:mx-0">
        
        {/* Header */}
        <div className="relative z-20 flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-white font-black text-[11px] tracking-tight uppercase">
            <div className="p-1.5 bg-emerald-500/10 rounded-lg shadow-sm border border-emerald-500/20">
              <MapPin size={14} className="text-emerald-400" />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-black tracking-tight uppercase">Live Air Quality</span>
            </div>
          </div>

          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-1.5 text-[10px] font-black border border-white/10 text-slate-300 shadow-sm hover:bg-white/10 transition-all"
            >
              {selectedCity.name} <ChevronDown size={12} className={`text-slate-500 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-56 max-h-[300px] overflow-y-auto bg-slate-900 border border-white/10 rounded-2xl shadow-2xl z-50 p-2"
                >
                  {CITIES.map((city) => (
                    <button
                      key={city.name}
                      onClick={() => {
                        setSelectedCity(city);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                        selectedCity.name === city.name 
                        ? 'bg-emerald-500/10 text-emerald-400' 
                        : 'text-slate-400 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {city.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {loading ? (
          <div className="h-[400px] flex flex-col items-center justify-center gap-4">
            <RefreshCw size={40} className="text-emerald-500 animate-spin" />
            <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Fetching Live Data...</span>
          </div>
        ) : error ? (
          <div className="h-[400px] flex flex-col items-center justify-center gap-4 text-center px-10">
            <AlertCircle size={40} className="text-red-500" />
            <div className="text-sm font-black text-white">Connection Interrupted</div>
            <button onClick={() => fetchData(selectedCity)} className="mt-4 px-6 py-2 bg-emerald-600 text-white rounded-full text-xs font-bold hover:bg-emerald-700 transition-colors">Retry Sync</button>
          </div>
        ) : data && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6"
          >
            {/* AQI Panel */}
            <div className="lg:border-r border-white/5 lg:pr-6">
              <div className="flex items-center gap-2 mb-4">
                <div 
                  style={{ boxShadow: `0 0 12px ${data.status.hex}80` }} 
                  className={`h-2.5 w-2.5 rounded-full ${data.status.bg} animate-pulse`} 
                />
                <span className={`text-[10px] font-black ${data.status.color} uppercase tracking-widest`}>{data.status.label}</span>
                <div className="ml-auto flex items-baseline gap-1">
                  <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">AQI</span>
                  <span className="text-4xl font-black text-white tracking-tighter">{data.aqi}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 mb-6">
                <div className="flex items-center justify-between bg-white/5 p-2.5 rounded-[18px] border border-white/5 shadow-sm hover:border-white/10 transition-all group">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-emerald-500/10 rounded-lg group-hover:bg-emerald-500/20 transition-colors"><Leaf size={12} className="text-emerald-400" /></div>
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">PM 2.5</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-black text-white">{Math.round(data.pm2_5)} <span className="text-[8px] text-slate-500 uppercase ml-0.5">μg</span></span>
                  </div>
                </div>
                <div className="flex items-center justify-between bg-white/5 p-2.5 rounded-[18px] border border-white/5 shadow-sm hover:border-white/10 transition-all group">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-orange-500/10 rounded-lg group-hover:bg-orange-500/20 transition-colors"><Activity size={12} className="text-orange-400" /></div>
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">NO₂ Gas</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-black text-white">{Math.round(data.no2)} <span className="text-[8px] text-slate-500 uppercase ml-0.5">μg</span></span>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-end mb-2">
                  <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest">AQI Spectrum</div>
                  <div className="text-[8px] font-bold text-slate-600">Range: {data.minAqi} - {data.maxAqi}</div>
                </div>
                <div className="relative h-2 w-full rounded-full bg-white/5 flex overflow-hidden shadow-inner">
                  <div className="h-full bg-emerald-400" style={{ width: '16.6%' }} />
                  <div className="h-full bg-amber-400" style={{ width: '16.6%' }} />
                  <div className="h-full bg-orange-400" style={{ width: '16.6%' }} />
                  <div className="h-full bg-red-400" style={{ width: '16.6%' }} />
                  <div className="h-full bg-purple-500" style={{ width: '16.6%' }} />
                  <div className="h-full bg-rose-600" style={{ width: '17%' }} />
                </div>
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={data.aqi}
                className="mt-6 p-4 rounded-[22px] bg-white/5 border border-white/5 shadow-2xl"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className={`p-1.5 rounded-lg bg-white/5 shadow-sm ${data.status.color}`}>
                    <AlertCircle size={12} />
                  </div>
                  <span className="text-[9px] font-black text-white uppercase tracking-widest">Advisory</span>
                </div>
                <p className="text-[10px] text-slate-400 font-medium leading-relaxed">
                  {data.status.advisory}
                </p>
              </motion.div>
            </div>

            {/* Weather Panel */}
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative h-16 w-16 rounded-[24px] bg-white/5 flex items-center justify-center text-amber-400 shadow-2xl border border-white/5 overflow-hidden">
                  <CloudSun size={32} className="drop-shadow-sm relative z-10" />
                </div>
                <div>
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-4xl font-black text-white tracking-tighter">{Math.round(data.temp)}°</span>
                    <span className="text-xl font-black text-slate-600">C</span>
                  </div>
                  <div className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.1em]">
                    Feels like {Math.round(data.temp + 2)}°C
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  { icon: <Droplets size={12} />, label: "Humid", val: `${data.humidity}%`, color: "text-blue-400" },
                  { icon: <Wind size={12} />, label: "Wind", val: `${data.wind} km`, color: "text-emerald-400" },
                ].map((m, i) => (
                  <div key={i} className="bg-white/5 border border-white/5 rounded-2xl p-3 group hover:border-white/10 transition-all cursor-default shadow-xl">
                    <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                      <span className={m.color}>{m.icon}</span> {m.label}
                    </div>
                    <div className="text-sm font-black text-white">{m.val}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
