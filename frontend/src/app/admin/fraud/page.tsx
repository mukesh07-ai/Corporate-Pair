"use client";

import { ShieldAlert, AlertTriangle, UserX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FraudPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Fraud Monitoring AI</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Real-time alerts for suspicious activity and fake profiles.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm text-center">
        <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <ShieldAlert size={32} />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">System Secure</h2>
        <p className="text-slate-500 max-w-md mx-auto mb-6">No critical fraud alerts detected in the last 24 hours. The AI engine is actively monitoring 12,000+ active sessions.</p>
        <Button variant="outline">Run Manual Scan</Button>
      </div>

      <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-8 mb-4">Recent Flagged Activity</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-50 dark:bg-amber-900/20 text-amber-500 rounded-lg"><AlertTriangle size={20} /></div>
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Multiple Failed Login Attempts</p>
              <p className="text-xs text-slate-500">IP: 192.168.1.1 • User ID: USR-8492</p>
            </div>
          </div>
          <Button variant="ghost" className="text-blue-600">Investigate</Button>
        </div>
        <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-rose-50 dark:bg-rose-900/20 text-rose-500 rounded-lg"><UserX size={20} /></div>
            <div>
              <p className="font-bold text-slate-900 dark:text-white">Fake Profile Picture Detected</p>
              <p className="text-xs text-slate-500">AI Confidence: 98% • User ID: USR-9102</p>
            </div>
          </div>
          <Button variant="ghost" className="text-blue-600">Block User</Button>
        </div>
      </div>
    </div>
  );
}
