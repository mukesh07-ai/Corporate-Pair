import { Heart } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 w-full animate-pulse flex flex-col">
      {/* Navbar Skeleton */}
      <div className="border-b border-slate-100 dark:border-slate-800/50 p-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800/50" />
            <div className="w-32 h-6 rounded-md bg-slate-200 dark:bg-slate-800/50" />
          </div>
          <div className="hidden md:flex gap-8">
            <div className="w-20 h-4 rounded-full bg-slate-200 dark:bg-slate-800/50" />
            <div className="w-20 h-4 rounded-full bg-slate-200 dark:bg-slate-800/50" />
            <div className="w-20 h-4 rounded-full bg-slate-200 dark:bg-slate-800/50" />
          </div>
          <div className="flex gap-4">
            <div className="w-24 h-10 rounded-full bg-slate-200 dark:bg-slate-800/50" />
          </div>
        </div>
      </div>

      {/* Main Content Skeleton */}
      <div className="flex-1 container mx-auto px-4 py-20 flex flex-col items-center justify-center">
        {/* Central Pulse Logo (Brand Identity) */}
        <div className="mb-12 relative flex items-center justify-center">
          <div className="absolute inset-0 bg-rose-200 dark:bg-rose-900/30 blur-2xl rounded-full" />
          <div className="w-20 h-20 rounded-full bg-slate-200 dark:bg-slate-800/80 flex items-center justify-center relative z-10 shadow-lg border-4 border-white dark:border-slate-900">
            <Heart size={32} className="text-slate-300 dark:text-slate-600" />
          </div>
        </div>

        {/* Text Skeletons */}
        <div className="space-y-6 w-full max-w-2xl mx-auto flex flex-col items-center">
          <div className="h-12 md:h-16 bg-slate-200 dark:bg-slate-800/50 rounded-2xl w-3/4" />
          <div className="h-6 bg-slate-200 dark:bg-slate-800/50 rounded-lg w-1/2" />
          <div className="h-4 bg-slate-100 dark:bg-slate-800/30 rounded-lg w-1/3 mt-4" />
        </div>

        {/* Card Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mx-auto mt-24">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-64 rounded-3xl bg-slate-100 dark:bg-slate-800/30 border border-slate-200 dark:border-slate-800/50 p-6 flex flex-col justify-end">
              <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-800/60 mb-4" />
              <div className="h-6 bg-slate-200 dark:bg-slate-800/60 rounded-md w-2/3 mb-2" />
              <div className="h-4 bg-slate-200 dark:bg-slate-800/40 rounded-md w-full mb-2" />
              <div className="h-4 bg-slate-200 dark:bg-slate-800/40 rounded-md w-4/5" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
