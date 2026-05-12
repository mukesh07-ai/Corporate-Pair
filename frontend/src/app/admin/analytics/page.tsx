"use client";

import { BarChart3, TrendingUp, Users, Heart } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Platform Analytics</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Monitor ecosystem growth and match success rates.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm h-64 flex flex-col items-center justify-center text-slate-400">
          <BarChart3 size={48} className="mb-4 opacity-50" />
          <p>User Growth Chart Placeholder</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm h-64 flex flex-col items-center justify-center text-slate-400">
          <TrendingUp size={48} className="mb-4 opacity-50" />
          <p>Revenue Trends Placeholder</p>
        </div>
      </div>
    </div>
  );
}
