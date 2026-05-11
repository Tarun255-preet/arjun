"use client";

import { motion } from "framer-motion";
import { 
  Terminal, 
  ShieldCheck, 
  Activity, 
  Cpu, 
  Network, 
  Settings,
  AlertTriangle,
  Zap
} from "lucide-react";
import { useState, useEffect } from "react";

const LOG_ENTRIES = [
  "INITIALIZING NEXUS CORE...",
  "SYNCING GLOBAL NODE NETWORK...",
  "DECRYPTING AIR QUALITY DATASETS...",
  "UPDATING SKILLS ONTOLOGY...",
  "OPTIMIZING JOB PLACEMENT MODELS...",
  "SECURE CHANNEL ESTABLISHED [0x4F2A]",
  "ANOMALY DETECTED IN SECTOR 7G (RESOLVED)",
  "SYSTEM STATUS: OPTIMAL"
];

export default function NexusSidebar() {
  const [logs, setLogs] = useState<string[]>([]);
  const [activeItem, setActiveItem] = useState("Command");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setLogs(prev => [...prev.slice(-7), LOG_ENTRIES[index % LOG_ENTRIES.length]]);
      index++;
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { name: "Command", icon: <Terminal size={18} /> },
    { name: "Security", icon: <ShieldCheck size={18} /> },
    { name: "Analytics", icon: <Activity size={18} /> },
    { name: "Nodes", icon: <Network size={18} /> },
    { name: "Hardware", icon: <Cpu size={18} /> },
    { name: "Config", icon: <Settings size={18} /> },
  ];

  return (
    <div className="w-80 h-full flex flex-col gap-4 p-4 border-r border-amber-500/10 bg-black/40 backdrop-blur-xl">
      
      {/* System Status Header */}
      <div className="nexus-border p-4">
        <div className="nexus-corner-tl" />
        <div className="nexus-corner-tr" />
        <div className="flex items-center gap-3 mb-4">
          <div className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
          <span className="nexus-text-glitch text-[10px]">ARJUN NEXUS OS v4.2</span>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-[9px] font-mono text-amber-500/50 uppercase">
            <span>Core Temp</span>
            <span className="text-amber-500">42°C</span>
          </div>
          <div className="w-full h-1 bg-amber-500/10 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-amber-500" 
              initial={{ width: "0%" }}
              animate={{ width: "65%" }}
            />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 flex flex-col gap-1">
        {navItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setActiveItem(item.name)}
            className={`flex items-center gap-3 px-4 py-3 text-xs font-mono uppercase tracking-widest transition-all relative group ${
              activeItem === item.name ? "text-amber-500 bg-amber-500/5" : "text-amber-500/40 hover:text-amber-500/70"
            }`}
          >
            {activeItem === item.name && (
              <motion.div 
                layoutId="nav-indicator"
                className="absolute left-0 w-1 h-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]" 
              />
            )}
            {item.icon}
            <span>{item.name}</span>
            <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
               <Zap size={10} className="animate-pulse" />
            </div>
          </button>
        ))}
      </div>

      {/* Live Logs Console */}
      <div className="nexus-border p-4 bg-black/80">
        <div className="flex items-center gap-2 mb-3 border-b border-amber-500/10 pb-2">
           <Terminal size={12} className="text-amber-500" />
           <span className="text-[9px] font-mono text-amber-500 uppercase tracking-tighter">System Output</span>
        </div>
        <div className="h-48 overflow-hidden flex flex-col-reverse gap-1">
          {logs.slice().reverse().map((log, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1 - i * 0.15, x: 0 }}
              className="text-[9px] font-mono text-amber-400/90 leading-tight flex gap-2"
            >
              <span className="text-amber-700">[{new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}]</span>
              <span className="truncate">{log}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer Info */}
      <div className="px-2 py-2 flex items-center justify-between">
         <div className="flex items-center gap-2">
            <AlertTriangle size={12} className="text-amber-500/40" />
            <span className="text-[8px] font-mono text-amber-500/40 uppercase">No Threats Detected</span>
         </div>
         <span className="text-[8px] font-mono text-amber-500/40">ID: 0x8821B</span>
      </div>
    </div>
  );
}
