"use client";

import { Phone, Mail, Calendar, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CoordinatorPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-outfit text-slate-900 dark:text-white">Your Relationship Coordinator</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Your dedicated expert guiding you through your journey.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm flex flex-col md:flex-row gap-8 items-center md:items-start">
        <div className="w-32 h-32 rounded-full overflow-hidden shrink-0 border-4 border-rose-100 dark:border-slate-800">
          <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=400&auto=format&fit=crop" alt="Coordinator" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 text-center md:text-left space-y-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-outfit">Aditi Verma</h2>
            <p className="text-rose-500 font-medium text-sm">Senior Relationship Manager</p>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
            Hi Rajesh! I am here to help you find your perfect match. With over 8 years of experience in executive matchmaking, I specialize in connecting ambitious professionals with complementary lifestyles and values.
          </p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-4">
            <Button className="rounded-xl h-12 px-6 bg-gradient-to-r from-rose-500 to-indigo-600 border-0 hover:opacity-90 shadow-lg shadow-rose-500/20 text-white gap-2">
              <Calendar size={18} /> Schedule Call
            </Button>
            <Button variant="outline" className="rounded-xl h-12 px-6 border-slate-200 dark:border-slate-800 gap-2">
              <MessageSquare size={18} /> Send Message
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
