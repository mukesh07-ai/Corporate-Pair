"use client";

import { Activity, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function MatchesPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Match Tracking</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Monitor AI recommendations and manual matchmaking progress.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-start mb-6">
              <div className="flex -space-x-4">
                <div className="w-12 h-12 rounded-full border-2 border-white dark:border-slate-900 bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-500 font-bold text-xs">M1</div>
                <div className="w-12 h-12 rounded-full border-2 border-white dark:border-slate-900 bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center text-rose-500 font-bold text-xs">F1</div>
              </div>
              <span className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 text-xs px-2 py-1 rounded font-medium">Date Planned</span>
            </div>
            
            <div className="space-y-2 mb-6">
              <h3 className="font-bold text-slate-900 dark:text-white">Rajesh & Sneha</h3>
              <p className="text-sm text-slate-500 flex items-center gap-2"><Activity size={14} /> 94% AI Compatibility</p>
            </div>
            
            <div className="flex gap-2">
              <Button className="flex-1 text-xs h-9">View Details</Button>
              <Button variant="outline" className="flex-1 text-xs h-9">Contact Agents</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
