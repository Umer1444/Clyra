"use client";
import { motion } from "framer-motion";
import CountUp from "@/components/ui/CountUp";

type Stat = {
  to?: number;
  suffix?: string;
  raw?: string;
  label: string;
};

const stats: Stat[] = [
  { to: 25, suffix: "+", label: "Projects Completed" },
  { to: 98, suffix: "%", label: "Client Satisfaction Rate" },
  { to: 3, suffix: "+", label: "Years Experience" },
  { raw: "24/7", label: "Support Available" },
];

export default function Stats() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="cursor-default rounded-2xl border border-gray-100 bg-gray-50/70 px-4 py-8 text-center transition-colors duration-300 hover:border-[#ece5d5] hover:bg-[#f4efe3]/30"
            >
              <div className="mb-2 text-4xl font-bold tabular-nums text-[#141210] md:text-5xl">
                {stat.raw ? (
                  stat.raw
                ) : (
                  <CountUp to={stat.to ?? 0} suffix={stat.suffix} />
                )}
              </div>
              <div className="text-sm font-medium text-gray-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
