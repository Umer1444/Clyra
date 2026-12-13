"use client";
import { motion } from "framer-motion";
import { Globe, Code2, Workflow, GraduationCap, Star } from "lucide-react";
import GradientText from "@/components/ui/GradientText";
import SectionLabel from "@/components/shared/SectionLabel";

const EASE = [0.22, 1, 0.36, 1] as const;

const capabilities = [
  { icon: Globe, label: "Web Development", color: "#141210" },
  { icon: Code2, label: "App Development", color: "#ec4899" },
  { icon: Workflow, label: "n8n Automation", color: "#2563eb" },
  { icon: GraduationCap, label: "College Projects", color: "#d97706" },
];

export default function AboutHero() {
  return (
    <section
      className="relative overflow-hidden px-6 pb-20 pt-36"
      style={{ backgroundColor: "var(--cream)" }}
    >
      {/* decorative shapes */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[10%] top-[20%] hidden h-14 w-14 rounded-full border-2 border-[#141210]/70 lg:block" />
        <motion.div
          animate={{ rotate: [45, 60, 45] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[12%] top-[22%] hidden h-6 w-6 rotate-45 bg-[#f6c344] lg:block"
        />
        <Star className="absolute right-[22%] top-[44%] hidden text-[#f6c344] lg:block" size={22} fill="#f6c344" />
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#141210]/10 blur-3xl" />
        <div className="absolute -right-16 top-0 h-72 w-72 rounded-full bg-[#ec4899]/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-16 text-center"
        >
          <div className="mb-5 flex justify-center">
            <SectionLabel label="Being @ Clyra" />
          </div>
          <h1 className="mx-auto mb-5 max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-[#141210] sm:text-5xl lg:text-6xl">
            We Are <GradientText>Architects</GradientText> of the Digital Future
          </h1>
          <p className="mx-auto max-w-xl text-lg leading-relaxed text-[#57534e]">
            Clyra is a collective of builders, thinkers, and makers - dedicated
            to creating software that genuinely matters for startups and growing
            businesses.
          </p>
        </motion.div>

        {/* Capability strip (replaces stock imagery) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease: EASE }}
          className="grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {capabilities.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.08, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="flex flex-col items-center gap-3 rounded-2xl border-2 border-[#141210] bg-white px-4 py-7 text-center shadow-[4px_4px_0_#141210]"
            >
              <span
                className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
                style={{ backgroundColor: c.color }}
              >
                <c.icon size={20} />
              </span>
              <span className="text-sm font-bold text-[#141210]">{c.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
