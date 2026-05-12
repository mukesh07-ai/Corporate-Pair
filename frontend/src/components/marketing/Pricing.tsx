"use client";

import { motion } from "framer-motion";
import { Check, Star, Sparkles, Diamond } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Pricing() {
  const plans = [
    {
      name: "Silver",
      price: "₹49,999",
      period: "6 months",
      desc: "Perfect for independent professionals seeking high-quality AI matches.",
      icon: <Star size={24} className="text-slate-400" />,
      features: [
        "AI Compatibility Matching",
        "Verified Profile Badge",
        "Up to 5 Premium Matches/month",
        "Standard Kundali Analysis",
        "Basic Relationship Support",
      ]
    },
    {
      name: "Gold",
      price: "₹99,999",
      period: "6 months",
      popular: true,
      desc: "Comprehensive matchmaking with dedicated human support.",
      icon: <Sparkles size={24} className="text-rose-400" />,
      features: [
        "Everything in Silver",
        "Dedicated Relationship Manager",
        "Up to 15 Premium Matches/month",
        "Deep Psychological Profiling",
        "Premium Date Planning",
        "Priority Customer Support"
      ]
    },
    {
      name: "Platinum",
      price: "₹1,99,999",
      period: "12 months",
      desc: "The ultimate luxury concierge experience for elite professionals.",
      icon: <Diamond size={24} className="text-indigo-400" />,
      features: [
        "Everything in Gold",
        "Unlimited Premium Matches",
        "Family Meeting Facilitation",
        "Expert Astrologer Consultation",
        "Image Consulting & Grooming",
        "End-to-end Marriage Assistance"
      ]
    }
  ];

  return (
    <section id="membership" className="py-32 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      {/* Background glow for the premium vibe */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 dark:bg-rose-500/5 rounded-full blur-[120px] pointer-events-none" />
      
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
            Invest in Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-indigo-600">Future</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600 dark:text-slate-400"
          >
            Premium memberships designed exclusively for serious professionals committed to finding the right life partner.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.7, ease: "easeOut" }}
              className={`relative bg-white/60 dark:bg-slate-900/60 backdrop-blur-2xl rounded-[2rem] border ${plan.popular ? 'border-rose-300 dark:border-rose-500/50 shadow-[0_20px_60px_-15px_rgba(244,63,94,0.3)] dark:shadow-[0_20px_60px_-15px_rgba(244,63,94,0.15)] scale-100 lg:scale-105 z-10' : 'border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none hover:-translate-y-2 hover:shadow-2xl transition-all duration-500'} p-8 lg:p-10 flex flex-col h-full`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-rose-500 to-indigo-600 text-white px-6 py-1.5 rounded-full text-sm font-bold flex items-center gap-1.5 shadow-lg shadow-rose-500/25 whitespace-nowrap">
                  <Sparkles size={16} className="fill-current animate-pulse" /> Most Recommended
                </div>
              )}
              
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold font-outfit text-slate-900 dark:text-white">{plan.name}</h3>
                <div className={`p-3 rounded-2xl ${plan.popular ? 'bg-rose-100 dark:bg-rose-950/50' : 'bg-slate-100 dark:bg-slate-800'}`}>
                  {plan.icon}
                </div>
              </div>

              <p className="text-slate-500 dark:text-slate-400 text-sm mb-8 min-h-[40px] leading-relaxed">{plan.desc}</p>
              
              <div className="mb-8 pb-8 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-black font-outfit text-slate-900 dark:text-white tracking-tight">{plan.price}</span>
                </div>
                <span className="text-slate-500 dark:text-slate-400 font-medium text-sm mt-1 block">billed every {plan.period}</span>
              </div>
              
              <ul className="space-y-5 mb-10 flex-1">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3">
                    <div className={`mt-0.5 rounded-full p-1 ${plan.popular ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20' : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'}`}>
                      <Check size={12} strokeWidth={4} />
                    </div>
                    <span className="text-slate-700 dark:text-slate-300 font-medium text-sm leading-tight">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                className={`w-full h-14 rounded-2xl text-base font-bold transition-all duration-300 ${plan.popular ? 'bg-gradient-to-r from-rose-500 to-indigo-600 hover:scale-[1.02] hover:shadow-lg hover:shadow-rose-500/25 border-0 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 hover:scale-[1.02]'}`}
              >
                Get Started
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
