"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import GradientText from "@/components/ui/GradientText";
import MagneticButton from "@/components/ui/MagneticButton";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ServicesHero() {
  return (
    <section
      className="relative overflow-hidden px-6 pb-24 pt-36 text-center"
      style={{ backgroundColor: "var(--cream)" }}
    >
      {/* decorative shapes */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[12%] top-[24%] hidden h-16 w-16 rounded-full border-2 border-[#141210]/70 lg:block" />
        <motion.div
          animate={{ rotate: [45, 60, 45] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[14%] top-[28%] hidden h-7 w-7 rotate-45 bg-[#f6c344] lg:block"
        />
        <Star className="absolute bottom-[18%] left-[20%] hidden text-[#f6c344] lg:block" size={24} fill="#f6c344" />
        <div className="absolute bottom-[24%] right-[20%] hidden h-3.5 w-3.5 rounded-full bg-[#ec4899] lg:block" />
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#141210]/10 blur-3xl" />
        <div className="absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-[#f6c344]/15 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <div className="mb-6 text-xs font-bold uppercase tracking-[0.22em] text-[#b45309]">
            Our Expertise
          </div>
          <h1 className="mb-6 font-display text-[clamp(2.6rem,6.5vw,4.6rem)] font-extrabold leading-[0.95] tracking-tight text-[#141210]">
            Engineering Digital Excellence{" "}
            <GradientText>for Your Business.</GradientText>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-[#57534e]">
            We combine technical depth with native strategy to build software that drives real growth.
            From potential leads to customer-facing products - we deliver results.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <MagneticButton
              href="/contact"
              className="inline-flex items-center rounded-full bg-[#141210] px-8 py-4 text-sm font-bold text-[#f4efe3] transition-transform hover:scale-[1.03]"
            >
              Start a Project →
            </MagneticButton>
            <Link
              href="#services-grid"
              className="rounded-full border-2 border-[#141210] px-8 py-[14px] text-sm font-bold text-[#141210] transition-colors hover:bg-[#141210] hover:text-[#f4efe3]"
            >
              Explore Services
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
