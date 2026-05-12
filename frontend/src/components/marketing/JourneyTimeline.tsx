"use client";

import { motion } from "framer-motion";
import { UserPlus, FileText, BrainCircuit, Users, Coffee, Users2, ShieldCheck, Heart } from "lucide-react";

export function JourneyTimeline() {
  const steps = [
    { 
      title: "Exclusive Application", 
      desc: "Submit your corporate ID. Our team strictly verifies every applicant to ensure a genuine elite community.", 
      icon: <UserPlus size={20} />, 
    },
    { 
      title: "Deep Profiling", 
      desc: "Detail your lifestyle, career trajectory, and precise partner preferences through our comprehensive onboarding.", 
      icon: <FileText size={20} />, 
    },
    { 
      title: "NeuroMatch AI", 
      desc: "Our proprietary engine assesses 36 Gunas alongside critical psychological compatibility metrics.", 
      icon: <BrainCircuit size={20} />, 
    },
    { 
      title: "Curated Introductions", 
      desc: "Receive highly vetted, hand-picked match recommendations directly to your secure dashboard.", 
      icon: <Users size={20} />, 
    },
    { 
      title: "Premium Dates", 
      desc: "Your dedicated relationship coordinator orchestrates secure, high-end venues for your first meeting.", 
      icon: <Coffee size={20} />, 
    },
    { 
      title: "Happily Ever After", 
      desc: "Seamless end-to-end support until you successfully transition into a committed marriage.", 
      icon: <Heart size={20} className="text-rose-500 fill-rose-500" />, 
      highlight: true
    },
  ];

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        
        <div className="text-center mb-20 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/50 dark:border-slate-800/50 shadow-sm mb-6"
          >
            <span className="flex h-2 w-2 rounded-full bg-rose-500 animate-pulse"></span>
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 tracking-wider">The exclusive network</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-outfit text-slate-900 dark:text-white mb-6 tracking-tight"
          >
            The Relationship <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-indigo-600">Journey</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto"
          >
            A structured, highly secure, and proven path tailored for corporate professionals to find their perfect life partner.
          </motion.p>
        </div>

        <div className="relative">
          {/* Tracking Line */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-1 bg-gradient-to-b from-indigo-100 via-rose-200 to-rose-100 dark:from-indigo-900/50 dark:via-rose-900/50 dark:to-rose-900/20 md:-translate-x-1/2 rounded-full" />

          <div className="space-y-12">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className={`relative flex flex-col md:flex-row items-center w-full group ${idx % 2 !== 0 ? "md:flex-row-reverse" : ""}`}
              >
                
                {/* Content Card */}
                <div className={`w-full md:w-[45%] flex ${idx % 2 !== 0 ? "md:justify-start" : "md:justify-end"} pl-16 md:pl-0`}>
                  <div className={`relative bg-white dark:bg-slate-900 p-8 rounded-2xl w-full transition-all duration-500 hover:-translate-y-1 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] border border-slate-100 dark:border-slate-800 ${step.highlight ? 'ring-1 ring-rose-200 dark:ring-rose-900 bg-gradient-to-br from-rose-50/50 to-white dark:from-rose-950/20 dark:to-slate-900' : ''}`}>
                    <div className="absolute top-8 opacity-5 text-8xl font-black font-outfit -translate-y-1/2 right-4 pointer-events-none text-slate-900 dark:text-white">
                      0{idx + 1}
                    </div>
                    <div className="relative z-10">
                      <h3 className={`text-xl font-bold mb-3 font-outfit tracking-wide ${step.highlight ? 'text-rose-600 dark:text-rose-400' : 'text-slate-900 dark:text-white'}`}>
                        {step.title}
                      </h3>
                      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Center Icon Node */}
                <div className={`absolute left-6 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full flex items-center justify-center z-10 transition-all duration-500 shadow-xl ${step.highlight ? 'bg-white dark:bg-slate-900 border-2 border-rose-200 dark:border-rose-900' : 'bg-white dark:bg-slate-900 border-2 border-indigo-100 dark:border-indigo-900 text-indigo-500'} group-hover:scale-110 top-6 md:top-auto`}>
                  {step.icon}
                </div>

              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
