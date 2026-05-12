"use client";

import { Search, MoreVertical } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function MessagesPage() {
  const conversations = [
    { id: 1, name: "Sneha Patel", message: "Looking forward to our coffee date on Saturday!", time: "2m ago", unread: 1 },
    { id: 2, name: "Aditi (Coordinator)", message: "I have shared two new profiles with you.", time: "1h ago", unread: 0 },
    { id: 3, name: "Priya Sharma", message: "Thank you! I enjoyed our conversation too.", time: "Yesterday", unread: 0 },
  ];

  return (
    <div className="max-w-6xl mx-auto h-[80vh] flex bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      {/* Sidebar List */}
      <div className="w-1/3 border-r border-slate-200 dark:border-slate-800 flex flex-col">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-xl font-bold font-outfit text-slate-900 dark:text-white mb-4">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <Input placeholder="Search messages..." className="pl-9 h-10 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 rounded-xl" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((chat) => (
            <div key={chat.id} className="p-4 border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer flex gap-3 transition-colors">
              <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-800 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-semibold text-slate-900 dark:text-white truncate">{chat.name}</h4>
                  <span className="text-xs text-slate-400 whitespace-nowrap">{chat.time}</span>
                </div>
                <p className={`text-sm truncate ${chat.unread ? 'text-slate-900 dark:text-white font-medium' : 'text-slate-500'}`}>{chat.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-slate-50 dark:bg-slate-950/50">
        <div className="p-6 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800" />
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">Sneha Patel</h3>
              <p className="text-xs text-emerald-500">Online</p>
            </div>
          </div>
          <button className="text-slate-400 hover:text-slate-600"><MoreVertical size={20} /></button>
        </div>
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="text-center text-xs text-slate-400 my-4">Today</div>
          <div className="flex gap-3 mb-4 flex-row-reverse">
            <div className="bg-gradient-to-r from-rose-500 to-indigo-600 text-white p-3 rounded-2xl rounded-tr-none max-w-md shadow-sm">
              <p className="text-sm">Hi Sneha, are we still on for this Saturday?</p>
            </div>
          </div>
          <div className="flex gap-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 shrink-0" />
            <div className="bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 p-3 rounded-2xl rounded-tl-none max-w-md shadow-sm border border-slate-200 dark:border-slate-700">
              <p className="text-sm">Looking forward to our coffee date on Saturday!</p>
            </div>
          </div>
        </div>
        <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
          <div className="flex gap-2">
            <Input placeholder="Type a message..." className="flex-1 h-12 bg-slate-50 dark:bg-slate-950 rounded-xl border-slate-200 dark:border-slate-800" />
          </div>
        </div>
      </div>
    </div>
  );
}
