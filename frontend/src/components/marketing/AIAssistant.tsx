"use client";

import { motion } from "framer-motion";
import { Brain, Activity, Target, Zap, Orbit } from "lucide-react";

export function AIAssistant() {
  return (
    <section id="ai-matchmaking" className="py-24 bg-background overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-rose-500/5 dark:bg-rose-500/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* AI UI Dashboard Representation */}
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl text-indigo-600 dark:text-indigo-400">
                    <Brain size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">NeuroMatch AI Engine</h4>
                    <p className="text-xs text-slate-500">Analyzing 1,240 compatibility data points</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500 animate-pulse" />
                  <div className="w-3 h-3 rounded-full bg-indigo-500 animate-pulse delay-75" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <p className="text-xs text-slate-500 mb-2">Overall Match</p>
                  <div className="flex items-end gap-2">
                    <span className="text-4xl font-outfit font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-indigo-600">94%</span>
                    <Activity size={20} className="text-emerald-500 mb-1" />
                  </div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <p className="text-xs text-slate-500 mb-2">Kundali Score</p>
                  <div className="flex items-end gap-2">
                    <span className="text-4xl font-outfit font-bold text-slate-900 dark:text-white">32<span className="text-2xl text-slate-400">/36</span></span>
                    <Orbit size={20} className="text-indigo-500 mb-1" />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600 dark:text-slate-300">Emotional Intelligence</span>
                    <span className="text-slate-900 dark:text-white font-medium">High Match</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "92%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                      className="bg-gradient-to-r from-rose-400 to-rose-600 h-full rounded-full"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600 dark:text-slate-300">Career Trajectory</span>
                    <span className="text-slate-900 dark:text-white font-medium">Aligned</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "88%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.7 }}
                      className="bg-gradient-to-r from-indigo-400 to-indigo-600 h-full rounded-full"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600 dark:text-slate-300">Lifestyle & Values</span>
                    <span className="text-slate-900 dark:text-white font-medium">Perfect</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "98%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.9 }}
                      className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-full rounded-full"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Glowing Effects */}
            <div className="absolute inset-0 bg-gradient-to-tr from-rose-500/20 to-indigo-500/20 rounded-3xl blur-3xl -z-10" />
          </div>

          {/* Text Content */}
          <div>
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
              className="text-3xl md:text-5xl font-bold font-outfit text-slate-900 dark:text-white mb-6 leading-tight"
            >
              Predictive Matchmaking powered by <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Deep Learning.</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-600 dark:text-slate-400 mb-8"
            >
              Our NeuroMatch AI goes beyond basic preferences. By analyzing over 1,000 data points encompassing personality traits, career aspirations, financial habits, and Vedic astrology (Kundali), we present matches with the highest probability of long-term success.
            </motion.p>
            
            <div className="space-y-4">
              {[
                { title: "Psychological Profiling", desc: "Deep assessment of emotional compatibility and conflict resolution styles." },
                { title: "Astrological Synergy", desc: "Scientific approach to traditional Kundali matching for holistic alignment." },
                { title: "Lifestyle Synchronization", desc: "Matching based on daily habits, future goals, and family values." }
              ].map((feature, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (idx * 0.1) }}
                  className="flex gap-4 items-start"
                >
                  <div className="mt-1 bg-rose-100 dark:bg-rose-900/30 p-2 rounded-full text-rose-500">
                    <Target size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{feature.title}</h4>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
