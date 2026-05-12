"use client";

import { motion } from "framer-motion";
import { Shield, UserCircle, Star, Sparkles, HeartHandshake, Coffee, Users, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

export function HowItWorks() {
  const steps = [
    { icon: <Shield />, title: "Register & Verify", desc: "Corporate ID & background verification for 100% genuine profiles." },
    { icon: <UserCircle />, title: "Complete Profile", desc: "Detail your lifestyle, career, and relationship expectations." },
    { icon: <Star />, title: "AI Kundali Analysis", desc: "Deep astrological & psychological compatibility assessment." },
    { icon: <Sparkles />, title: "Match Recommendations", desc: "Receive highly curated matches tailored to your preferences." },
    { icon: <HeartHandshake />, title: "Relationship Coordination", desc: "Dedicated expert to bridge communication between matches." },
    { icon: <Coffee />, title: "Premium Date Planning", desc: "We arrange secure, premium venues for your first meeting." },
    { icon: <Users />, title: "Family Meetings", desc: "Guided facilitation for traditional family introductions." },
    { icon: <Heart className="text-rose-500 fill-rose-500" />, title: "Marriage Facilitation", desc: "End-to-end support until you tie the knot." },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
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
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-outfit text-slate-900 dark:text-white mb-6"
          >
            The Journey to Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-indigo-600">Perfect Match</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 dark:text-slate-400"
          >
            A seamless, secure, and premium experience designed for busy professionals.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative group h-full"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-rose-500 to-indigo-600 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
              <div className={cn(
                "relative h-full bg-white dark:bg-slate-950 rounded-3xl p-8 border border-slate-200 dark:border-slate-800",
                "hover:border-transparent transition-colors duration-300 z-10 flex flex-col"
              )}>
                <div className="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-indigo-500 dark:text-indigo-400 mb-6 shadow-sm border border-slate-100 dark:border-slate-800">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                  <span className="text-slate-300 dark:text-slate-700 mr-2 text-sm">0{index + 1}</span>
                  {step.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mt-auto">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
