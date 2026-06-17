"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionLabel from "@/components/shared/SectionLabel";

const faqs = [
  {
    q: "How do you estimate project costs?",
    a: "We start with a free discovery call to understand your requirements, timeline, and constraints. From there, we provide a detailed proposal with transparent pricing - broken down by phase and deliverable.",
  },
  {
    q: "What technologies do you specialize in?",
    a: "Our core stack includes React, Next.js, Node.js, Python, PostgreSQL, MongoDB, and AWS. We also work with Flutter for mobile, Docker for containerisation, and a wide range of third-party integrations.",
  },
  {
    q: "Do you provide post-launch support?",
    a: "Absolutely. All our projects include a post-launch support period, and we offer ongoing maintenance retainers for teams who want continued technical support, updates, and monitoring.",
  },
  {
    q: "How long does a typical project take?",
    a: "It depends on scope, but most MVPs take 6–12 weeks. Larger products with custom infrastructure can take 3–6 months. We always provide a clear timeline upfront - and we stick to it.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-24 px-6" style={{ backgroundColor: "#f9fafb" }}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-4">
            <SectionLabel label="FAQ" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="font-semibold text-gray-900 text-sm pr-4">{faq.q}</span>
                <motion.span
                  animate={{ rotate: open === i ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown size={18} className="text-gray-400" />
                </motion.span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-gray-500 text-sm leading-relaxed border-t border-gray-50 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
