"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Globe, Shield, Zap, Activity, Cpu, Cloud, GraduationCap, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import PlatformTrafficCard from "@/components/PlatformTrafficCard";

const PARTNER_DATA: Record<string, { name: string; icon: any; color: string }> = {
  "1": { name: "Government of Haryana", icon: <Shield />, color: "text-emerald-600" },
  "2": { name: "Government of India", icon: <Shield />, color: "text-orange-600" },
  "3": { name: "World Bank Group", icon: <Globe />, color: "text-blue-600" },
  "4": { name: "World Economic Forum", icon: <Activity />, color: "text-blue-800" },
  "5": { name: "UNDP", icon: <Globe />, color: "text-blue-500" },
  "6": { name: "Microsoft Azure", icon: <Cloud />, color: "text-sky-500" },
  "7": { name: "Google Cloud", icon: <Cloud />, color: "text-red-500" },
  "8": { name: "MIT Media Lab", icon: <Cpu />, color: "text-slate-800" },
};

export default function PartnerAppPage() {
  const params = useParams();
  const id = params.id as string;
  const partner = PARTNER_DATA[id] || { name: "Global Partner", icon: <Globe />, color: "text-primary-600" };

  return (
    <main className="min-h-screen bg-slate-50 pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary-600 transition-colors mb-12 group">
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold text-sm uppercase tracking-widest">Back to Home</span>
        </Link>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[2.5rem] p-12 shadow-xl border border-slate-100"
        >
          <div className={`h-16 w-16 rounded-2xl bg-slate-50 flex items-center justify-center ${partner.color} mb-8 border border-slate-100 shadow-sm`}>
            {partner.icon}
          </div>

          <h1 className="text-5xl font-black text-slate-800 mb-6 tracking-tight">
            {partner.name} <span className="text-slate-300">/</span> Portal
          </h1>
          <p className="text-xl text-slate-500 mb-12 leading-relaxed">
            Welcome to the dedicated {partner.name} integration portal. Explore live metrics, collaborative projects, and strategic AI frameworks.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: <Activity />, title: "Live Metrics", desc: "Real-time performance tracking of joint initiatives." },
              { icon: <Shield />, title: "Security Protocols", desc: "Enterprise-grade data protection and privacy controls." },
              { icon: <Zap />, title: "Rapid Deploy", desc: "One-click deployment for scaling AI solutions." },
              { icon: <GraduationCap />, title: "Resource Lab", desc: "Exclusive research and training documentation." }
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:border-primary-200 transition-colors group cursor-default">
                <div className="text-slate-400 mb-4 group-hover:text-primary-500 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
          {/* Platform Metrics Section */}
          <div className="mt-12 pt-12 border-t border-slate-100">
            <h2 className="text-2xl font-black text-slate-800 mb-8 tracking-tight flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-primary-500" />
              Platform Metrics
            </h2>

            <PlatformTrafficCard />
          </div>
        </motion.div>
      </div>
    </main>
  );
}
