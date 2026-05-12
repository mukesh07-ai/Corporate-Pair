"use client";

import { motion } from "framer-motion";
import { Users, HeartHandshake, Sparkles, UserCheck } from "lucide-react";
import { useEffect, useState } from "react";

function Counter({ end, suffix = "", duration = 2 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [end, duration]);

  return (
    <span className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white font-outfit">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export function TrustIndicators() {
  const stats = [
    { icon: <UserCheck size={32} />, label: "Verified Professionals", value: 15400, suffix: "+" },
    { icon: <HeartHandshake size={32} />, label: "Successful Matches", value: 3200, suffix: "+" },
    { icon: <Sparkles size={32} />, label: "AI Compatibility Accuracy", value: 94, suffix: "%" },
    { icon: <Users size={32} />, label: "Relationship Coordinators", value: 150, suffix: "+" },
  ];

  return (
    <section className="py-20 bg-white dark:bg-slate-950 border-y border-slate-100 dark:border-slate-900 relative overflow-hidden">

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex justify-center mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/50 dark:border-slate-800/50 shadow-sm"
          >
            <span className="flex h-2 w-2 rounded-full bg-rose-500 animate-pulse"></span>
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 tracking-wider">The exclusive network</span>
          </motion.div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="mb-4 p-4 rounded-2xl bg-rose-50 dark:bg-slate-900 text-rose-500 dark:text-rose-400 group-hover:scale-110 group-hover:bg-rose-100 dark:group-hover:bg-slate-800 transition-all duration-300">
                {stat.icon}
              </div>
              <Counter end={stat.value} suffix={stat.suffix} />
              <p className="mt-2 text-sm md:text-base text-slate-500 dark:text-slate-400 font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
