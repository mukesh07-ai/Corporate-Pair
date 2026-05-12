"use client";

import { CheckCircle, XCircle, FileText, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function VerificationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Profile Verifications</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Review uploaded IDs and corporate documents.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {[1, 2].map((i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-800" />
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">Rahul Mehta</h3>
                  <p className="text-xs text-amber-500 font-medium">Pending Review</p>
                </div>
              </div>
              <span className="text-xs text-slate-400">10 mins ago</span>
            </div>
            
            <div className="space-y-3 mb-6 bg-slate-50 dark:bg-slate-950 p-4 rounded-lg border border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><FileText size={16} /> Govt ID</span>
                <span className="text-emerald-500 font-medium text-xs bg-emerald-50 dark:bg-emerald-900/30 px-2 py-1 rounded">Valid Match</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><FileText size={16} /> Salary Slip</span>
                <span className="text-amber-500 font-medium text-xs bg-amber-50 dark:bg-amber-900/30 px-2 py-1 rounded">Needs Manual Check</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white gap-2">
                <CheckCircle size={16} /> Approve
              </Button>
              <Button variant="outline" className="flex-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 border-slate-200 dark:border-slate-800 gap-2">
                <XCircle size={16} /> Reject
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
