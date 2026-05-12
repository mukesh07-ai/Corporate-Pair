"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, Users, ShieldAlert, BarChart3, 
  CreditCard, UserCheck, Activity, Menu, Bell
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    { name: "Overview", href: "/admin", icon: <LayoutDashboard size={20} /> },
    { name: "User Management", href: "/admin/users", icon: <Users size={20} /> },
    { name: "Verifications", href: "/admin/verifications", icon: <UserCheck size={20} /> },
    { name: "Fraud Monitoring", href: "/admin/fraud", icon: <ShieldAlert size={20} /> },
    { name: "Analytics", href: "/admin/analytics", icon: <BarChart3 size={20} /> },
    { name: "Payments", href: "/admin/payments", icon: <CreditCard size={20} /> },
    { name: "Match Tracking", href: "/admin/matches", icon: <Activity size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 hidden lg:flex flex-col flex-shrink-0">
        <div className="p-6 border-b border-slate-800">
          <Link href="/admin" className="text-xl font-bold font-outfit tracking-tight text-white flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-sm">CP</span>
            </div>
            Admin Hub
          </Link>
        </div>
        <div className="p-4 flex-1 overflow-y-auto">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 px-2">Navigation</p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.name} href={item.href}>
                  <div className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-sm",
                    isActive 
                      ? "bg-blue-600/10 text-blue-400 font-semibold" 
                      : "hover:bg-slate-800 hover:text-white"
                  )}>
                    {item.icon}
                    {item.name}
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <button className="lg:hidden text-slate-500">
              <Menu size={20} />
            </button>
            <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">Admin Dashboard</h2>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
              SA
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
