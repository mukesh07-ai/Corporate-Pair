"use client";

import { motion } from "framer-motion";
import { User, Mail, Briefcase, MapPin, Edit3, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-outfit text-slate-900 dark:text-white">My Profile</h1>
        <Button variant="outline" className="gap-2 rounded-xl h-10 border-slate-200 dark:border-slate-800">
          <Edit3 size={16} /> Edit Profile
        </Button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-rose-500/20 to-indigo-600/20 dark:from-rose-500/10 dark:to-indigo-600/10" />
        
        <div className="relative flex flex-col md:flex-row items-center gap-8 mt-12">
          <div className="relative w-32 h-32 rounded-full border-4 border-white dark:border-slate-900 overflow-hidden bg-slate-100 shadow-xl shrink-0 group cursor-pointer">
            <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop" alt="Profile" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="text-white" size={24} />
            </div>
          </div>
          
          <div className="text-center md:text-left flex-1">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-outfit mb-2">Rajesh Kumar</h2>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-slate-600 dark:text-slate-400">
              <span className="flex items-center gap-1"><Briefcase size={16} /> VP Engineering @ Google</span>
              <span className="flex items-center gap-1"><MapPin size={16} /> Bangalore, India</span>
              <span className="flex items-center gap-1"><Mail size={16} /> rajesh.k@example.com</span>
            </div>
          </div>
          
          <div className="text-center bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shrink-0">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Profile Completeness</p>
            <p className="text-3xl font-bold text-emerald-500 font-outfit">92%</p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">About Me</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
              Passionate technology leader looking for a partner to share life's adventures. I value ambition, intellectual conversations, and a good sense of humor. Weekends are usually spent hiking or trying out new culinary experiences.
            </p>
          </div>
          
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">Astrology Details</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-slate-500 mb-1">Date of Birth</p>
                <p className="font-medium text-slate-900 dark:text-white">14 Oct 1988</p>
              </div>
              <div>
                <p className="text-slate-500 mb-1">Time of Birth</p>
                <p className="font-medium text-slate-900 dark:text-white">08:45 AM</p>
              </div>
              <div>
                <p className="text-slate-500 mb-1">Place of Birth</p>
                <p className="font-medium text-slate-900 dark:text-white">Mumbai, MH</p>
              </div>
              <div>
                <p className="text-slate-500 mb-1">Manglik Status</p>
                <p className="font-medium text-emerald-500">Non-Manglik</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
