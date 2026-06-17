"use client";
import { motion } from "framer-motion";

const stats = [
  { value: "25+", label: "Projects Completed" },
  { value: "98%", label: "Client Satisfaction Rate" },
  { value: "3+", label: "Years Experience" },
  { value: "24/7", label: "Support Available" },
];

export default function Stats() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center bg-gray-50/70 border border-gray-100 rounded-2xl py-8 px-4 hover:border-green-100 hover:bg-green-50/30 transition-colors duration-300 cursor-default"
            >
              <div className="text-4xl md:text-5xl font-bold text-green-700 mb-2 tabular-nums">
                {stat.value}
              </div>
              <div className="text-gray-500 text-sm font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
