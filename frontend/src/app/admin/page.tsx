"use client";

import { Users, UserCheck, ShieldAlert, TrendingUp, MoreVertical } from "lucide-react";

export default function AdminPage() {
  const stats = [
    { label: "Total Users", value: "15,402", increase: "+12%", icon: <Users className="text-blue-500" /> },
    { label: "Pending Verifications", value: "142", increase: "-5%", icon: <UserCheck className="text-emerald-500" /> },
    { label: "Reported Profiles", value: "18", increase: "0%", icon: <ShieldAlert className="text-rose-500" /> },
    { label: "Revenue (MRR)", value: "₹4.2M", increase: "+8%", icon: <TrendingUp className="text-indigo-500" /> },
  ];

  const recentUsers = [
    { id: "USR-001", name: "Ananya Sharma", role: "VP Engineering", status: "Pending Verification", date: "2 mins ago" },
    { id: "USR-002", name: "Rajiv Menon", role: "Director Sales", status: "Verified", date: "1 hour ago" },
    { id: "USR-003", name: "Priya Desai", role: "Consultant", status: "Rejected - Fake ID", date: "3 hours ago" },
    { id: "USR-004", name: "Vikram Singh", role: "CEO", status: "Verified", date: "5 hours ago" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg">
                {stat.icon}
              </div>
              <span className={`text-sm font-semibold ${stat.increase.startsWith('+') ? 'text-emerald-500' : stat.increase.startsWith('-') ? 'text-rose-500' : 'text-slate-500'}`}>
                {stat.increase}
              </span>
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Registrations</h3>
          <button className="text-sm font-medium text-blue-600 hover:text-blue-700">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 font-medium">
              <tr>
                <th className="px-6 py-4">User ID</th>
                <th className="px-6 py-4">Name / Role</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Registered At</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {recentUsers.map((user, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-300 font-medium">{user.id}</td>
                  <td className="px-6 py-4">
                    <p className="text-slate-900 dark:text-white font-medium">{user.name}</p>
                    <p className="text-slate-500 dark:text-slate-400 text-xs">{user.role}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      user.status === 'Verified' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                      user.status === 'Pending Verification' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                      'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{user.date}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
