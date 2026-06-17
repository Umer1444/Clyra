"use client";
import { motion } from "framer-motion";

const stats = [
  { value: "25+", label: "Projects Completed" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "3+", label: "Years Experience" },
  { value: "24/7", label: "Support" },
];

export default function GlobalImpact() {
  return (
    <section className="py-24 px-6" style={{ backgroundColor: "#052e16" }}>
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Global Impact</h2>
          <p className="text-green-200/70 text-lg max-w-xl mx-auto">
            Serving clients across India and beyond - delivering digital solutions that scale with ambition.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-green-900/40 border border-green-700/30 rounded-2xl py-8 px-4"
            >
              <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-green-300 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
