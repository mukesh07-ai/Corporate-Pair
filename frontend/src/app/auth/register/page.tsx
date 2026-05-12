"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ArrowRight, Upload, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function RegisterPage() {
  const [step, setStep] = React.useState(1);
  const totalSteps = 4;

  const handleNext = () => setStep(s => Math.min(s + 1, totalSteps));
  const handlePrev = () => setStep(s => Math.max(s - 1, 1));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col pt-20 pb-10 px-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-rose-500/5 dark:bg-rose-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3" />
      <div className="fixed bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3" />
      
      <div className="container max-w-3xl mx-auto relative z-10 flex-1 flex flex-col">
        <Link href="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors mb-10 w-fit">
          <ChevronLeft size={20} />
          <span className="font-medium">Back to Home</span>
        </Link>

        {/* Progress Bar */}
        <div className="mb-10">
          <div className="flex justify-between mb-2">
            {[...Array(totalSteps)].map((_, i) => (
              <span key={i} className={cn("text-xs font-bold", step >= i + 1 ? "text-rose-500" : "text-slate-400")}>
                Step {i + 1}
              </span>
            ))}
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2">
            <motion.div 
              className="bg-gradient-to-r from-rose-500 to-indigo-600 h-2 rounded-full"
              initial={{ width: "25%" }}
              animate={{ width: `${(step / totalSteps) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        <form onSubmit={(e) => {
          e.preventDefault();
          if (step < totalSteps) {
            handleNext();
          } else {
            window.location.href = "/dashboard";
          }
        }} className="flex-1 flex flex-col">
          <motion.div 
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl border border-white/20 dark:border-slate-800 p-8 md:p-12 shadow-2xl shadow-slate-200/50 dark:shadow-none flex-1"
          >
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Personal Details</h2>
                  <p className="text-slate-500">Let's start with the basics to build your premium profile.</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">First Name</label>
                    <Input name="firstName" placeholder="John" className="h-12 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 focus-visible:ring-rose-500" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Last Name</label>
                    <Input name="lastName" placeholder="Doe" className="h-12 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 focus-visible:ring-rose-500" required />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Gender</label>
                    <select name="gender" className="flex h-12 w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500" required>
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Date of Birth</label>
                    <Input name="dob" type="date" className="h-12 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 focus-visible:ring-rose-500" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Marital Status</label>
                  <select name="maritalStatus" className="flex h-12 w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500" required>
                    <option value="never_married">Never Married</option>
                    <option value="divorced">Divorced</option>
                    <option value="widowed">Widowed</option>
                  </select>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Professional Details</h2>
                  <p className="text-slate-500">We match accomplished individuals with equal caliber.</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Current Profession / Job Title</label>
                  <Input name="profession" placeholder="e.g. VP of Engineering" className="h-12 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 focus-visible:ring-rose-500" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Company Name</label>
                  <Input name="company" placeholder="e.g. Google, McKinsey" className="h-12 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 focus-visible:ring-rose-500" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Annual Income Range</label>
                  <select name="income" className="flex h-12 w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500" required>
                    <option value="1">₹20L - ₹35L</option>
                    <option value="2">₹35L - ₹50L</option>
                    <option value="3">₹50L - ₹1Cr</option>
                    <option value="4">₹1Cr+</option>
                  </select>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Astrology & Values</h2>
                  <p className="text-slate-500">Essential for our AI Kundali engine.</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Time of Birth</label>
                    <Input name="tob" type="time" className="h-12 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 focus-visible:ring-rose-500" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Place of Birth</label>
                    <Input name="pob" placeholder="City, Country" className="h-12 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 focus-visible:ring-rose-500" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Upload Horoscope / Kundali (Optional)</label>
                  <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer">
                    <Upload className="text-slate-400 mb-2" size={32} />
                    <p className="text-sm font-medium text-slate-900 dark:text-white">Click to upload or drag and drop</p>
                    <p className="text-xs text-slate-500 mt-1">PDF, JPG, or PNG (max. 5MB)</p>
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6 text-center py-8">
                <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center text-emerald-500 mx-auto mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Almost There!</h2>
                <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-md mx-auto">
                  Your profile has been saved. The final step is identity and professional verification to activate your premium matching.
                </p>
                <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 max-w-md mx-auto text-left mb-8">
                  <h4 className="font-bold text-slate-900 dark:text-white mb-4">Required Documents:</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                      <div className="w-2 h-2 rounded-full bg-rose-500"></div> Government ID (Aadhar/Passport)
                    </li>
                    <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                      <div className="w-2 h-2 rounded-full bg-indigo-500"></div> Corporate Email ID / LinkedIn Profile
                    </li>
                    <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div> Latest Salary Slip / ITR
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </motion.div>

          <div className="flex justify-between items-center mt-8">
            <Button 
              type="button"
              variant="outline" 
              onClick={handlePrev}
              disabled={step === 1}
              className="h-12 px-6 rounded-xl border-slate-200 dark:border-slate-800"
            >
              Back
            </Button>
            {step < totalSteps ? (
              <Button 
                type="submit"
                className="h-12 px-8 rounded-xl bg-gradient-to-r from-rose-500 to-indigo-600 hover:opacity-90 border-0 shadow-lg shadow-rose-500/20 gap-2"
              >
                Continue <ArrowRight size={18} />
              </Button>
            ) : (
              <Button 
                type="submit"
                className="h-12 px-8 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:opacity-90 border-0 shadow-lg shadow-emerald-500/20"
              >
                Start Verification
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
