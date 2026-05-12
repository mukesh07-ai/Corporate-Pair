"use client";

import Link from "next/link";
import { Heart, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 py-16 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-gradient-to-tr from-rose-500 to-indigo-500 p-2 rounded-full text-white shadow-lg">
                <Heart size={20} className="fill-current" />
              </div>
              <span className="text-xl font-bold font-outfit tracking-tight text-white">
                CorporatePair
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              The premier AI-driven relationship ecosystem designed exclusively for accomplished professionals seeking serious commitments.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-rose-500/20 hover:text-rose-400 transition-colors text-xs font-bold uppercase">FB</a>
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-rose-500/20 hover:text-rose-400 transition-colors text-xs font-bold uppercase">TW</a>
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-rose-500/20 hover:text-rose-400 transition-colors text-xs font-bold uppercase">IG</a>
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-rose-500/20 hover:text-rose-400 transition-colors text-xs font-bold uppercase">IN</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Platform</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/#how-it-works" className="hover:text-rose-400 transition-colors">How It Works</Link></li>
              <li><Link href="/#ai-matchmaking" className="hover:text-rose-400 transition-colors">AI Matchmaking</Link></li>
              <li><Link href="/#membership" className="hover:text-rose-400 transition-colors">Membership</Link></li>
              <li><Link href="/#success-stories" className="hover:text-rose-400 transition-colors">Success Stories</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-6">Support</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/faq" className="hover:text-rose-400 transition-colors">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-rose-400 transition-colors">Contact Us</Link></li>
              <li><Link href="/privacy" className="hover:text-rose-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-rose-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-6">Newsletter</h3>
            <p className="text-sm text-slate-400 mb-4">
              Subscribe to get relationship insights and premium matching tips.
            </p>
            <form className="flex flex-col gap-3" onSubmit={(e) => {
              e.preventDefault();
              const email = new FormData(e.currentTarget).get("email") as string;
              if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                alert("Please provide a valid email address to subscribe.");
                return;
              }
              alert("Successfully subscribed to the CorporatePair newsletter!");
              (e.target as HTMLFormElement).reset();
            }}>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <Input 
                  name="email"
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-slate-900 border-slate-800 pl-10 text-white placeholder:text-slate-500 focus-visible:ring-rose-500"
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-slate-800 hover:bg-slate-700 text-white border-0 transition-colors">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CorporatePair. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Secure & Encrypted</span>
            <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
            <span>Premium Matchmaking</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
