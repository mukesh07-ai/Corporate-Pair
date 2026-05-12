"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Heart, ShieldCheck, Star, Sparkles } from "lucide-react";

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const avatars = [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-white dark:bg-slate-950">
      {/* Background Deep Glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-rose-400/10 dark:bg-rose-500/10 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute top-[20%] right-[-10%] w-[50vw] h-[50vw] bg-indigo-400/10 dark:bg-indigo-500/10 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen animate-pulse" style={{ animationDuration: '12s' }} />
        <div className="absolute bottom-[-10%] left-[20%] w-[40vw] h-[40vw] bg-purple-400/10 dark:bg-purple-500/10 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen animate-pulse" style={{ animationDuration: '10s' }} />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.015] mix-blend-overlay dark:opacity-[0.03]" />

        {/* Prominent Floating Hearts */}
        {mounted && Array.from({ length: 24 }).map((_, i) => (
          <motion.div
            key={`heart-${i}`}
            className="absolute text-rose-600/60 dark:text-rose-700/50 drop-shadow-[0_4px_12px_rgba(225,29,72,0.3)] z-10"
            initial={{ 
              y: "110vh", 
              x: (Math.random() * 90) + "vw", // Spread across 0 to 90vw (ensuring left side coverage)
              scale: Math.random() * 1 + 0.5 
            }}
            animate={{ 
              y: "-20vh",
              x: `calc(${(Math.random() * 90)}vw + ${Math.sin(i) * 120}px)`,
              rotate: 360
            }}
            transition={{ 
              duration: Math.random() * 15 + 15, // Slower, more elegant float
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 10
            }}
          >
            <Heart size={Math.random() > 0.6 ? 48 : 32} className="fill-current" />
          </motion.div>
        ))}
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-2xl relative z-20"
          >
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/50 dark:border-slate-800/50 shadow-sm mb-8"
            >
              <span className="flex h-2 w-2 rounded-full bg-rose-500 animate-pulse"></span>
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 tracking-wider">The exclusive network</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-5xl md:text-6xl lg:text-[5rem] font-bold font-outfit tracking-tighter leading-[1.05] mb-8 text-slate-900 dark:text-white"
            >
              Where Serious <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-purple-500 to-indigo-600 animate-gradient bg-[length:200%_auto]">
                Relationships Begin.
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed max-w-xl font-medium"
            >
              The first matchmaking ecosystem combining <span className="text-slate-900 dark:text-white font-bold">Vedic Astrology</span> and <span className="text-slate-900 dark:text-white font-bold">Neuro-AI</span>, designed exclusively for accomplished professionals aged 35+.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-5"
            >
              <Button size="lg" className="rounded-2xl h-14 px-8 text-base font-bold bg-gradient-to-r from-rose-500 to-indigo-600 hover:scale-[1.02] transition-all border-0 shadow-[0_0_40px_-10px_rgba(244,63,94,0.5)] text-white">
                Apply for Membership
              </Button>
              <Button size="lg" variant="outline" className="rounded-2xl h-14 px-8 text-base font-bold border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 shadow-sm backdrop-blur-md bg-white/50 dark:bg-slate-950/50">
                How It Works
              </Button>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="mt-12 flex items-center gap-5 pt-8 border-t border-slate-200/60 dark:border-slate-800/60"
            >
              <div className="flex -space-x-4">
                {avatars.map((src, i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-[3px] border-white dark:border-slate-950 overflow-hidden relative shadow-md">
                    <Image src={src} alt="Member" fill className="object-cover" />
                  </div>
                ))}
                <div className="w-12 h-12 rounded-full border-[3px] border-white dark:border-slate-950 bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-900 dark:text-white relative shadow-md z-10">
                  9k+
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-yellow-400 mb-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={14} className="fill-current" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                  Trusted by elite professionals
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Image & Floating Cards */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="relative lg:h-[700px] h-[500px] w-full z-10 perspective-1000"
          >
            {/* Outer Orbit Ring */}
            <div className="absolute inset-[-10%] border border-slate-200/50 dark:border-slate-700/30 rounded-full animate-[spin_40s_linear_infinite] pointer-events-none" />
            <div className="absolute inset-[0%] border border-slate-200/50 dark:border-slate-700/30 rounded-full animate-[spin_30s_linear_infinite_reverse] pointer-events-none" />

            <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl shadow-rose-500/10 border border-white/50 dark:border-slate-800/50 bg-slate-100 dark:bg-slate-900 group">
              <Image
                src="/images/hero-couple.png"
                alt="Mature couple"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-[center_20%] transition-transform duration-[10s] group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent z-10" />

              {/* Floating Card 1 */}
              <motion.div 
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute bottom-8 left-4 md:left-8 z-20 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl p-4 md:p-5 rounded-3xl shadow-2xl border border-white/40 dark:border-slate-700/50 flex items-center gap-4 hover:scale-105 transition-transform"
              >
                <div className="w-14 h-14 rounded-2xl bg-rose-500 flex items-center justify-center text-white shadow-lg shadow-rose-500/30">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest mb-1">Security</p>
                  <p className="text-base font-bold font-outfit text-slate-900 dark:text-white">100% Verified Profile</p>
                </div>
              </motion.div>

              {/* Floating Card 2 */}
              <motion.div 
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="absolute top-8 right-4 md:right-8 z-20 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl p-4 md:p-5 rounded-3xl shadow-2xl border border-white/40 dark:border-slate-700/50 flex items-center gap-4 hover:scale-105 transition-transform"
              >
                <div className="w-12 h-12 rounded-full bg-indigo-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
                  <Sparkles size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold font-outfit text-slate-900 dark:text-white">98% Compatibility</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">NeuroMatch Found</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
