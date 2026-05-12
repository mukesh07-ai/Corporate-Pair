"use client";

import { motion } from "framer-motion";
import { Star, ShieldCheck, Briefcase, MapPin, Check, X, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const matches = [
    {
      id: 1,
      name: "Sneha Patel",
      age: 34,
      role: "Marketing Director",
      company: "Global Tech Inc.",
      location: "Mumbai, India",
      matchScore: 96,
      kundali: "32/36 Points",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
      tags: ["Ambitious", "Family-oriented", "Traveler"]
    },
    {
      id: 2,
      name: "Priya Sharma",
      age: 32,
      role: "Corporate Lawyer",
      company: "Legal Associates",
      location: "Delhi, India",
      matchScore: 92,
      kundali: "28/36 Points",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop",
      tags: ["Intellectual", "Fitness Enthusiast", "Dog Lover"]
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-outfit text-slate-900 dark:text-white">AI Match Recommendations</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Here are your top highly compatible matches for today.</p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 flex items-center gap-4 shadow-sm">
          <div className="text-center px-4 border-r border-slate-200 dark:border-slate-800">
            <p className="text-xs text-slate-500 font-medium">Profile Views</p>
            <p className="text-xl font-bold text-slate-900 dark:text-white">42</p>
          </div>
          <div className="text-center px-4">
            <p className="text-xs text-slate-500 font-medium">Interests Received</p>
            <p className="text-xl font-bold text-rose-500">8</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {matches.map((match, idx) => (
          <motion.div 
            key={match.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1, duration: 0.4 }}
            className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xl shadow-slate-200/50 dark:shadow-none flex flex-col group"
          >
            <div className="relative h-80 w-full overflow-hidden">
              <img 
                src={match.image} 
                alt={match.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                <ShieldCheck size={14} className="text-emerald-500" />
                <span className="text-slate-900 dark:text-white">Verified</span>
              </div>

              <div className="absolute top-4 right-4 bg-gradient-to-r from-rose-500 to-indigo-600 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1 shadow-lg">
                <Star size={14} className="fill-current" />
                {match.matchScore}% Match
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <h2 className="text-3xl font-bold text-white font-outfit drop-shadow-md">{match.name}, {match.age}</h2>
                <div className="flex flex-wrap gap-3 mt-2 text-sm text-white/90">
                  <div className="flex items-center gap-1"><Briefcase size={14} /> {match.role}</div>
                  <div className="flex items-center gap-1"><MapPin size={14} /> {match.location}</div>
                </div>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-indigo-50 dark:bg-indigo-950/30 p-3 rounded-xl border border-indigo-100 dark:border-indigo-900/50">
                  <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold mb-1">Kundali Score</p>
                  <p className="font-bold text-slate-900 dark:text-white">{match.kundali}</p>
                </div>
                <div className="bg-rose-50 dark:bg-rose-950/30 p-3 rounded-xl border border-rose-100 dark:border-rose-900/50">
                  <p className="text-xs text-rose-600 dark:text-rose-400 font-semibold mb-1">Company</p>
                  <p className="font-bold text-slate-900 dark:text-white truncate">{match.company}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {match.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full text-xs font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-800 flex gap-4">
                <Button variant="outline" className="flex-1 h-12 rounded-xl border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white group transition-all">
                  <X size={20} className="mr-2 group-hover:scale-110 transition-transform" /> Pass
                </Button>
                <Button className="flex-1 h-12 rounded-xl bg-gradient-to-r from-rose-500 to-indigo-600 hover:opacity-90 border-0 shadow-lg shadow-rose-500/20 text-white group transition-all">
                  <Heart size={20} className="mr-2 group-hover:scale-110 transition-transform" /> Connect
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
