"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-900 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-rose-500/5 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3" />
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold font-outfit text-slate-900 dark:text-white mb-6"
            >
              Ready to meet your <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-indigo-600">Perfect Match?</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-slate-600 dark:text-slate-400 mb-8"
            >
              Contact our Relationship Advisors today to learn more about our premium ecosystem and how we can help you find lasting love.
            </motion.p>

            <div className="space-y-6 mb-10">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-rose-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-rose-500">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Phone Support</h4>
                  <p className="text-slate-600 dark:text-slate-400">+91 98765 43210 (Mon-Sat, 9 AM - 6 PM)</p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-indigo-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-indigo-500">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Email Us</h4>
                  <p className="text-slate-600 dark:text-slate-400">concierge@corporatepair.com</p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-emerald-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-emerald-500">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Corporate HQ</h4>
                  <p className="text-slate-600 dark:text-slate-400">Cyber City, Gurugram, India 122002</p>
                </div>
              </motion.div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none"
          >
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Book a Free Consultation</h3>
            <form className="space-y-4" onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const data = {
                firstName: formData.get("firstName") as string,
                lastName: formData.get("lastName") as string,
                email: formData.get("email") as string,
                phone: formData.get("phone") as string,
              };
              
              if (!data.firstName || !data.lastName) {
                alert("Please provide both your first and last name.");
                return;
              }
              if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
                alert("Please provide a valid email address.");
                return;
              }
              if (!data.phone || !/^\+?[0-9]{10,15}$/.test(data.phone.replace(/\s/g, ''))) {
                alert("Please provide a valid phone number.");
                return;
              }
              
              alert("Consultation scheduled successfully! Our team will contact you shortly.");
              (e.target as HTMLFormElement).reset();
            }}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">First Name</label>
                  <Input name="firstName" placeholder="John" className="h-12 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Last Name</label>
                  <Input name="lastName" placeholder="Doe" className="h-12 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
                <Input name="email" type="email" placeholder="john@corporate.com" className="h-12 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Phone</label>
                <Input name="phone" type="tel" placeholder="+91 98765 43210" className="h-12 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800" required />
              </div>
              <Button type="submit" className="w-full h-14 rounded-xl text-base font-medium bg-gradient-to-r from-rose-500 to-indigo-600 hover:opacity-90 border-0 shadow-lg shadow-rose-500/20 mt-4">
                Schedule Consultation
              </Button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
