"use client";
import { motion } from "framer-motion";
import { Shield, Award, Lightbulb, Users } from "lucide-react";
import SectionLabel from "@/components/shared/SectionLabel";

const values = [
  {
    icon: Shield,
    title: "Integrity",
    desc: "We do what we say, say what we mean, and always act in our clients' best interests.",
  },
  {
    icon: Award,
    title: "Excellence",
    desc: "Good enough is never good enough. We hold ourselves to the highest standards of craft.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    desc: "We stay curious, embrace new ideas, and push the boundaries of what's possible.",
  },
  {
    icon: Users,
    title: "Collaboration",
    desc: "The best outcomes come from genuine partnership - with our clients and with each other.",
  },
];

export default function CoreValues() {
  return (
    <section className="py-24 px-6" style={{ backgroundColor: "#f0fdf4" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="flex justify-center mb-4">
            <SectionLabel label="Our Core Values" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Principles that guide every decision
          </h2>
          <p className="text-gray-500 text-base max-w-lg mx-auto">
            These values aren&apos;t just words on a wall - they shape how we work every single day.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, i) => (
            <motion.div
              key={val.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white border border-green-100 rounded-2xl p-6 text-center hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center mx-auto mb-4">
                <val.icon size={22} className="text-green-700" />
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2">{val.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{val.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
