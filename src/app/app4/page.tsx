"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Globe, Database, Shield, Zap } from "lucide-react";
import Link from "next/link";

export default function App4Page() {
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
          <div className="h-16 w-16 rounded-2xl bg-primary-50 flex items-center justify-center text-primary-600 mb-8">
            <Globe size={32} />
          </div>

          <h1 className="text-5xl font-black text-slate-800 mb-6 tracking-tight">Partner Portal: App 4</h1>
          <p className="text-xl text-slate-500 mb-12 leading-relaxed">
            Welcome to the dedicated dashboard for our global partners. This portal provides real-time access to cross-border data insights and collaborative AI initiatives.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: <Database />, title: "Data Exchange", desc: "Securely share and analyze environmental datasets." },
              { icon: <Shield />, title: "Policy Sandbox", desc: "Simulate regulatory impacts on AI deployment." },
              { icon: <Zap />, title: "Rapid Response", desc: "Direct channel for emergency climate interventions." },
              { icon: <Globe />, title: "Global Network", desc: "Connect with other international organizations." }
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:border-primary-200 transition-colors group cursor-default">
                <div className="text-primary-500 mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
}
