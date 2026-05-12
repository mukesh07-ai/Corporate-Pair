"use client";

import { motion } from "framer-motion";
import { Sparkles, Users, UserCheck, HeartHandshake, ShieldCheck, Lock, ScanLine, Clock } from "lucide-react";

export function PremiumFeatures() {
  const features = [
    { 
      icon: <Sparkles size={24} />, 
      title: "NeuroMatch Engine", 
      desc: "Our proprietary AI goes beyond surface-level traits, assessing 36 Vedic Gunas alongside 15 deep psychological compatibility metrics.",
      className: "md:col-span-2 md:row-span-2 bg-gradient-to-br from-indigo-50 to-white dark:from-slate-900 dark:to-slate-950" 
    },
    { 
      icon: <Users size={24} />, 
      title: "Elite Concierge", 
      desc: "Dedicated relationship experts act as your personal matchmakers.",
      className: "md:col-span-1" 
    },
    { 
      icon: <Lock size={24} />, 
      title: "Absolute Privacy", 
      desc: "Stealth mode available. Your identity is only revealed to mutually approved connections.",
      className: "md:col-span-1" 
    },
    { 
      icon: <UserCheck size={24} />, 
      title: "100% Verified Community", 
      desc: "Every member undergoes stringent corporate, financial, and identity verification.",
      className: "md:col-span-1 bg-gradient-to-br from-rose-50 to-white dark:from-rose-950/20 dark:to-slate-950" 
    },
    { 
      icon: <ShieldCheck size={24} />, 
      title: "Fraud Shield AI", 
      desc: "Real-time monitoring actively flags and blocks suspicious activity instantly.",
      className: "md:col-span-1" 
    },
    { 
      icon: <Clock size={24} />, 
      title: "Curated Experiences", 
      desc: "We arrange safe, high-end venues and handle all scheduling for your premium dates.",
      className: "md:col-span-1 bg-gradient-to-br from-indigo-50 to-white dark:from-indigo-950/20 dark:to-slate-950" 
    },
  ];

  return (
    <section className="py-32 bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container relative mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/50 dark:border-slate-800/50 shadow-sm mb-6"
          >
            <span className="flex h-2 w-2 rounded-full bg-rose-500 animate-pulse"></span>
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 tracking-wider">The exclusive network</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-outfit text-slate-900 dark:text-white mb-6 tracking-tight"
          >
            Not Just A Dating App. <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-indigo-600">A Premium Ecosystem.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600 dark:text-slate-400"
          >
            Built from the ground up to address the unique privacy, security, and compatibility needs of highly successful professionals.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5, ease: "easeOut" }}
              className={`group relative p-8 rounded-[2rem] border border-slate-200/60 dark:border-slate-800/60 hover:shadow-2xl hover:shadow-slate-200/50 dark:hover:shadow-none hover:-translate-y-1 transition-all duration-500 overflow-hidden ${feature.className || 'bg-white dark:bg-slate-900'}`}
            >
              {/* Subtle hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-rose-500/0 to-indigo-600/0 group-hover:from-rose-500/5 group-hover:to-indigo-600/5 transition-colors duration-500" />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 ${idx === 0 ? 'bg-gradient-to-br from-indigo-500 to-rose-500 text-white shadow-lg shadow-indigo-500/25' : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white group-hover:bg-rose-100 group-hover:text-rose-600 dark:group-hover:bg-rose-900/40'}`}>
                  {feature.icon}
                </div>
                
                <h3 className={`font-bold font-outfit mb-3 ${idx === 0 ? 'text-2xl md:text-3xl text-slate-900 dark:text-white' : 'text-xl text-slate-900 dark:text-white'}`}>
                  {feature.title}
                </h3>
                
                <p className={`text-slate-600 dark:text-slate-400 leading-relaxed ${idx === 0 ? 'text-base md:text-lg max-w-md' : 'text-sm'}`}>
                  {feature.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
