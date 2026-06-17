"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import SectionLabel from "@/components/shared/SectionLabel";

export default function ServicesHero() {
  return (
    <section
      className="py-24 px-6 text-center relative overflow-hidden"
      style={{ backgroundColor: "#052e16" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 70% 50% at 50% 40%, rgba(22,163,74,0.12) 0%, transparent 70%)",
        }}
      />
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 bg-green-900/60 border border-green-700/40 text-green-300 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full">
              Our Expertise
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Engineering Digital Excellence{" "}
            <span className="text-green-400">for Your Business.</span>
          </h1>
          <p className="text-green-200/80 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            We combine technical depth with native strategy to build software that drives real growth.
            From potential leads to customer-facing products - we deliver results.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="bg-white text-green-900 font-semibold px-8 py-3.5 rounded-full hover:bg-green-50 transition-colors text-sm"
            >
              Start a Project →
            </Link>
            <a
              href="#services-grid"
              className="border border-white/40 text-white font-semibold px-8 py-3.5 rounded-full hover:bg-white/10 transition-colors text-sm"
            >
              Explore Services
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
