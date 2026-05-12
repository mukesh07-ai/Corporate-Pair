"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
  const faqs = [
    {
      q: "How does the AI matchmaking work?",
      a: "Our NeuroMatch AI analyzes over 1,000 data points including psychological traits, Vedic astrology (Kundali), financial habits, and career trajectories to find highly compatible partners."
    },
    {
      q: "Is profile verification mandatory?",
      a: "Yes. To maintain a premium, high-trust ecosystem, all members must verify their corporate ID, income proof, and government ID before their profile goes live."
    },
    {
      q: "How are dates arranged?",
      a: "For our premium members, a dedicated Relationship Coordinator acts as a concierge, scheduling dates at secure, high-end venues tailored to both partners' preferences."
    },
    {
      q: "Is my privacy protected?",
      a: "Absolutely. We are a privacy-first platform. Your photos, name, and details are only visible to matches you have mutually approved or those hand-picked by your Relationship Manager."
    },
    {
      q: "How does payment work?",
      a: "We offer secure online payments for all membership tiers. Payments can be made via credit card or net banking, with EMI options available for Platinum plans."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-outfit text-slate-900 dark:text-white mb-6"
          >
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-indigo-600">Questions</span>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm"
        >
          <Accordion className="w-full">
            {faqs.map((faq, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`} className="border-slate-200 dark:border-slate-800">
                <AccordionTrigger className="text-left font-semibold text-slate-900 dark:text-white hover:text-rose-500 dark:hover:text-rose-400">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
