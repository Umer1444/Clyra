"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import SplitText from "@/components/ui/SplitText";
import MagneticButton from "@/components/ui/MagneticButton";

const EASE = [0.22, 1, 0.36, 1] as const;
const chips = ["Web Development", "App Development", "n8n Automation", "College Projects"];

export default function Hero() {
  return (
    <section
      className="relative min-h-screen overflow-hidden px-6 pb-20 pt-28"
      style={{ backgroundColor: "var(--cream)" }}
    >
      {/* ===== decorative shapes ===== */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* diagonal line + purple dot (top center) */}
        <div className="absolute left-[46%] top-[16%] hidden h-px w-24 rotate-[-30deg] bg-[#141210] lg:block" />
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[44%] top-[12%] hidden h-7 w-7 rounded-full bg-[#141210] lg:block"
        />
        {/* outlined ring (right) */}
        <div className="absolute right-[14%] top-[26%] hidden h-20 w-20 rounded-full border-2 border-[#141210]/80 lg:block" />
        {/* diamond */}
        <motion.div
          animate={{ rotate: [45, 60, 45] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[30%] top-[52%] hidden h-6 w-6 rotate-45 bg-[#f6c344] lg:block"
        />
        {/* star */}
        <Star
          className="absolute bottom-[20%] left-[40%] hidden text-[#10b981] lg:block"
          size={26}
          fill="#10b981"
        />
        {/* tilted stacked squares (bottom-left) */}
        <div className="absolute bottom-[14%] left-[16%] hidden h-14 w-20 -rotate-12 rounded-md bg-[#f6c344] lg:block" />
        <div className="absolute bottom-[15%] left-[18%] hidden h-14 w-20 -rotate-12 rounded-md bg-[#141210] lg:block" />
        {/* soft blobs */}
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#f6c344]/20 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#141210]/15 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 pt-6 lg:grid-cols-[1.08fr_0.92fr]">
        {/* ===== left: copy ===== */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-7 text-xs font-bold uppercase tracking-[0.22em] text-[#b45309]"
          >
            Software &amp; Automation Studio
          </motion.div>

          <h1 className="font-display text-[clamp(3.2rem,8.5vw,6.5rem)] font-extrabold leading-[0.9] tracking-tight text-[#141210]">
            <SplitText
              stagger={0.12}
              delay={0.12}
              parts={[
                "Build.",
                "Automate.",
                <span key="scale" className="relative inline-block">
                  <span className="relative z-10">Scale.</span>
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-1.5 z-0 h-4 -rotate-1 bg-[#f6c344]"
                  />
                </span>,
              ]}
            />
          </h1>

          {/* inline accent dots */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-6 flex items-center justify-center gap-2 lg:justify-start"
          >
            <span className="h-3 w-3 rounded-full bg-[#f6c344]" />
            <span className="h-3 w-3 rounded-full bg-[#ec4899]" />
            <span className="h-3 w-3 rounded-full bg-[#2563eb]" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6, ease: EASE }}
            className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[#57534e] lg:mx-0"
          >
            Clyra is a software &amp; automation studio - we ship websites, apps and
            n8n workflows, and build college projects that actually work.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.62, duration: 0.6, ease: EASE }}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
          >
            <MagneticButton
              href="/contact"
              className="inline-flex items-center rounded-full bg-[#141210] px-8 py-4 text-sm font-bold text-[#f4efe3] transition-transform hover:scale-[1.03]"
            >
              Start Your Project →
            </MagneticButton>
            <Link
              href="/services"
              className="rounded-full border-2 border-[#141210] px-8 py-[14px] text-sm font-bold text-[#141210] transition-colors hover:bg-[#141210] hover:text-[#f4efe3]"
            >
              Explore Services
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85, duration: 0.6 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
          >
            {chips.map((c) => (
              <span
                key={c}
                className="rounded-full border border-[#141210]/15 bg-white/60 px-3.5 py-1.5 text-xs font-semibold text-[#57534e]"
              >
                {c}
              </span>
            ))}
          </motion.div>
        </div>

        {/* ===== right: framed visual ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease: EASE }}
          className="relative mx-auto hidden w-full max-w-sm md:block"
        >
          {/* offset shadow block */}
          <div
            aria-hidden
            className="absolute inset-0 translate-x-3 translate-y-3 rounded-[1.5rem] bg-[#f6c344]"
          />
          {/* framed card */}
          <div className="relative overflow-hidden rounded-[1.5rem] border-[3px] border-[#141210]">
            <div
              className="relative flex aspect-[4/5] items-center justify-center"
              style={{ backgroundColor: "#2563eb" }}
            >
              <span className="font-display text-[11rem] font-extrabold leading-none text-white/90">
                C
              </span>
              {/* bottom stat bar */}
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-[#141210] px-5 py-4">
                <span className="font-display text-3xl font-extrabold text-white">
                  25<span className="text-[#10b981]">+</span>
                </span>
                <span className="text-xs leading-tight text-white/70">
                  Projects
                  <br />
                  Delivered
                </span>
              </div>
            </div>
          </div>

          {/* floating chip: satisfaction */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-6 top-12 flex items-center gap-3 rounded-2xl border-2 border-[#141210] bg-white px-4 py-3 shadow-[4px_4px_0_#141210]"
          >
            <span className="font-display text-xl font-extrabold text-[#2563eb]">98%</span>
            <span className="text-[11px] font-semibold leading-tight text-[#57534e]">
              Client
              <br />
              Satisfaction
            </span>
          </motion.div>

          {/* floating chip: student projects */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-5 -top-4 rotate-3 rounded-full border-2 border-[#141210] bg-[#f6c344] px-4 py-2 text-xs font-extrabold text-[#141210] shadow-[3px_3px_0_#141210]"
          >
            20+ Student Projects
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
