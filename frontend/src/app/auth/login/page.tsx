"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Mail, Lock, Smartphone, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-rose-500/5 dark:bg-rose-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3" />
      
      <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors z-20">
        <ChevronLeft size={20} />
        <span className="font-medium">Back to Home</span>
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 group mb-6">
            <div className="bg-gradient-to-tr from-rose-500 to-indigo-500 p-2 rounded-full text-white shadow-lg group-hover:shadow-rose-500/20 transition-all">
              <Heart size={20} className="fill-current" />
            </div>
            <span className="text-2xl font-bold font-outfit tracking-tight text-slate-900 dark:text-white">
              CorporatePair
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Welcome Back</h1>
          <p className="text-slate-500 dark:text-slate-400">Sign in to continue your relationship journey</p>
        </div>

        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl border border-white/20 dark:border-slate-800 p-8 shadow-2xl shadow-slate-200/50 dark:shadow-none">
          <Tabs defaultValue="email" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8 bg-slate-100 dark:bg-slate-950 p-1 rounded-xl">
              <TabsTrigger value="email" className="rounded-lg data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800">Email</TabsTrigger>
              <TabsTrigger value="otp" className="rounded-lg data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800">OTP</TabsTrigger>
            </TabsList>
            
            <TabsContent value="email" className="space-y-4">
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const email = formData.get("email") as string;
                const password = formData.get("password") as string;
                if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                  alert("Please enter a valid email address.");
                  return;
                }
                if (!password || password.length < 6) {
                  alert("Please enter a valid password (min 6 characters).");
                  return;
                }
                alert("Login successful!");
                window.location.href = "/dashboard";
              }}>
                <div className="space-y-2 relative">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <Input name="email" type="email" placeholder="john@corporate.com" className="pl-10 h-12 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 focus-visible:ring-rose-500" required />
                  </div>
                </div>
                <div className="space-y-2 mt-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Password</label>
                    <a href="#" className="text-xs text-rose-500 hover:text-rose-600 font-medium">Forgot Password?</a>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <Input name="password" type="password" placeholder="••••••••" className="pl-10 h-12 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 focus-visible:ring-rose-500" required />
                  </div>
                </div>
                <Button type="submit" className="w-full h-12 rounded-xl text-base font-medium bg-gradient-to-r from-rose-500 to-indigo-600 hover:opacity-90 border-0 shadow-lg shadow-rose-500/20 mt-6">
                  Sign In
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="otp" className="space-y-4">
              <form onSubmit={(e) => {
                e.preventDefault();
                const phone = new FormData(e.currentTarget).get("phone") as string;
                if (!phone || !/^[0-9]{10}$/.test(phone.replace(/\s/g, ''))) {
                  alert("Please enter a valid 10-digit mobile number.");
                  return;
                }
                alert("OTP sent to your mobile number.");
              }}>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Mobile Number</label>
                  <div className="relative">
                    <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <div className="absolute left-10 top-1/2 -translate-y-1/2 text-slate-500 text-sm font-medium border-r border-slate-200 dark:border-slate-800 pr-2">+91</div>
                    <Input name="phone" type="tel" placeholder="98765 43210" className="pl-24 h-12 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 focus-visible:ring-rose-500" required />
                  </div>
                </div>
                <Button type="submit" className="w-full h-12 rounded-xl text-base font-medium bg-gradient-to-r from-rose-500 to-indigo-600 hover:opacity-90 border-0 shadow-lg shadow-rose-500/20 mt-6">
                  Send OTP
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <div className="mt-8 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-slate-800"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white dark:bg-slate-900 px-2 text-slate-500">Or continue with</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <Button variant="outline" className="h-12 rounded-xl border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-950 text-slate-700 dark:text-slate-300 bg-transparent">
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              Google
            </Button>
            <Button variant="outline" className="h-12 rounded-xl border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-950 text-slate-700 dark:text-slate-300 bg-transparent">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              LinkedIn
            </Button>
          </div>
        </div>

        <p className="text-center mt-8 text-sm text-slate-600 dark:text-slate-400">
          Don't have an account?{" "}
          <Link href="/auth/register" className="text-rose-500 font-bold hover:text-rose-600 transition-colors">
            Register now
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
