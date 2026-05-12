"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import Image from "next/image";

export function SuccessStories() {
  const stories = [
    {
      names: "Rajiv & Anjali",
      roles: "VP Engineering & Marketing Director",
      story: "After years of focusing on our careers, finding someone who understands the corporate lifestyle was tough. CorporatePair's AI matching and dedicated coordinator made the process seamless. We just celebrated our 1st anniversary!",
      image: "https://images.unsplash.com/photo-1544928147-79a2dbc1f389?q=80&w=600&auto=format&fit=crop"
    },
    {
      names: "Vikram & Neha",
      roles: "Investment Banker & Senior Architect",
      story: "The Kundali matching combined with psychological profiling is revolutionary. We had a 96% compatibility score, and honestly, it felt like we had known each other for years on our first date.",
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=600&auto=format&fit=crop"
    },
    {
      names: "Arjun & Priya",
      roles: "Surgeon & Tech Entrepreneur",
      story: "Privacy was my biggest concern. The fact that my profile was only shown to verified, highly compatible matches gave me peace of mind. CorporatePair arranged everything perfectly.",
      image: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?q=80&w=600&auto=format&fit=crop"
    }
  ];

  return (
    <section id="success-stories" className="py-24 bg-white dark:bg-slate-900 overflow-hidden relative">

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/50 dark:border-slate-800/50 shadow-sm mb-6"
          >
            <span className="flex h-2 w-2 rounded-full bg-rose-500 animate-pulse"></span>
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 tracking-wider">The exclusive network</span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold font-outfit text-slate-900 dark:text-white mb-6">
            Real Professionals. <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-indigo-600">Real Love.</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Join thousands of successful couples who found their perfect match through our ecosystem.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {stories.map((story, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="bg-slate-50 dark:bg-slate-950 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 relative group"
            >
              <Quote className="absolute top-8 right-8 text-slate-200 dark:text-slate-800 rotate-180" size={48} />
              
              <div className="flex gap-1 text-yellow-400 mb-6">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} className="fill-current" />)}
              </div>
              
              <p className="text-slate-700 dark:text-slate-300 mb-8 relative z-10 italic">
                "{story.story}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full overflow-hidden relative">
                  <Image src={story.image} alt={story.names} fill sizes="48px" className="object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{story.names}</h4>
                  <p className="text-xs text-slate-500">{story.roles}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
