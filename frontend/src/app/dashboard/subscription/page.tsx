"use client";

import { CreditCard, CheckCircle2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SubscriptionPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-outfit text-slate-900 dark:text-white">Subscription & Billing</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your premium membership plan.</p>
      </div>

      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 shadow-xl text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3" />
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold mb-4 uppercase tracking-wider">
              <Zap size={14} className="fill-current" /> Active Plan
            </div>
            <h2 className="text-3xl font-bold font-outfit mb-2">Gold Membership</h2>
            <p className="text-slate-300">Renews on Jan 14, 2027 • ₹99,999 / 6 months</p>
          </div>
          <Button className="bg-white text-slate-900 hover:bg-slate-100 rounded-xl h-12 px-8">Upgrade to Platinum</Button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm space-y-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Payment Method</h3>
        <div className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-800 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-xl"><CreditCard className="text-slate-500" /></div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Visa ending in 4242</p>
              <p className="text-xs text-slate-500">Expires 12/28</p>
            </div>
          </div>
          <Button variant="ghost" className="text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-xl">Edit</Button>
        </div>
      </div>
    </div>
  );
}
