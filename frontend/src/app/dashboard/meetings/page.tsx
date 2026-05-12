"use client";

import { Calendar, Clock, MapPin, Video } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function MeetingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-outfit text-slate-900 dark:text-white">Upcoming Meetings</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your planned dates and family introductions.</p>
        </div>
        <Button className="rounded-xl h-10 px-4 bg-gradient-to-r from-rose-500 to-indigo-600 border-0 hover:opacity-90 text-white shadow-lg">
          Request Meeting
        </Button>
      </div>

      <div className="space-y-4">
        {[1, 2].map((meeting) => (
          <div key={meeting} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-6 items-center">
            <div className="bg-rose-50 dark:bg-slate-800 w-20 h-20 rounded-2xl flex flex-col items-center justify-center shrink-0 border border-rose-100 dark:border-slate-700">
              <span className="text-rose-500 font-bold text-lg">Oct</span>
              <span className="text-2xl font-bold text-slate-900 dark:text-white">24</span>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white font-outfit mb-2">Coffee Date with Sneha Patel</h3>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-slate-600 dark:text-slate-400">
                <span className="flex items-center gap-1"><Clock size={16} /> 4:00 PM - 5:30 PM</span>
                <span className="flex items-center gap-1"><MapPin size={16} /> The Oberoi Lounge, Bangalore</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="rounded-xl">Reschedule</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
