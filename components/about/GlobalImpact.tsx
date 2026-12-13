"use client";
import { motion } from "framer-motion";
import CountUp from "@/components/ui/CountUp";
import GradientText from "@/components/ui/GradientText";

type Stat = { to?: number; suffix?: string; raw?: string; label: string; color: string };

const stats: Stat[] = [
  { to: 25, suffix: "+", label: "Projects Delivered", color: "#2563eb" },
  { to: 20, suffix: "+", label: "Student Projects", color: "#d97706" },
  { to: 3, suffix: "+", label: "Years Building", color: "#e11d48" },
  { raw: "24/7", label: "Support", color: "#0d9488" },
];

export default function GlobalImpact() {
  return (
    <section className="px-6 py-24" style={{ backgroundColor: "var(--cream)" }}>
      <div className="mx-auto max-w-7xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h2 className="mb-4 text-3xl font-bold text-[#141210] md:text-4xl">
            Our <GradientText>impact</GradientText> so far
          </h2>
          <p className="mx-auto max-w-xl text-lg text-[#57534e]">
            Serving founders, businesses, and students across India and beyond,
            delivering software that ships.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border-2 border-[#141210] bg-white px-4 py-8 shadow-[5px_5px_0_#141210]"
            >
              <div className="mb-2 text-4xl font-extrabold" style={{ color: stat.color }}>
                {stat.raw ? stat.raw : <CountUp to={stat.to ?? 0} suffix={stat.suffix} />}
              </div>
              <div className="text-sm font-semibold text-[#57534e]">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
