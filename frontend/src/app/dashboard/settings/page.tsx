"use client";

import { Bell, Lock, Eye, Moon, Monitor } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-outfit text-slate-900 dark:text-white">Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your account preferences and privacy.</p>
      </div>

      <div className="space-y-6">
        {/* Appearance */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <Monitor className="text-slate-400" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Appearance</h2>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setTheme('light')}
              className={`flex-1 py-3 px-4 rounded-xl border ${theme === 'light' ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400' : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'} font-medium transition-all`}
            >
              Light
            </button>
            <button 
              onClick={() => setTheme('dark')}
              className={`flex-1 py-3 px-4 rounded-xl border ${theme === 'dark' ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400' : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'} font-medium transition-all`}
            >
              Dark
            </button>
            <button 
              onClick={() => setTheme('system')}
              className={`flex-1 py-3 px-4 rounded-xl border ${theme === 'system' ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400' : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'} font-medium transition-all`}
            >
              System
            </button>
          </div>
        </div>

        {/* Privacy */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <Eye className="text-slate-400" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Privacy Controls</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Profile Visibility</p>
                <p className="text-sm text-slate-500">Only verified premium members can view my profile.</p>
              </div>
              <div className="w-12 h-6 bg-rose-500 rounded-full relative cursor-pointer">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Photo Blur</p>
                <p className="text-sm text-slate-500">Blur my photos until I accept a match request.</p>
              </div>
              <div className="w-12 h-6 bg-slate-200 dark:bg-slate-800 rounded-full relative cursor-pointer">
                <div className="absolute left-1 top-1 w-4 h-4 bg-white dark:bg-slate-500 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
