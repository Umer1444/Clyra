"use client";
import { motion } from "framer-motion";
import SectionLabel from "@/components/shared/SectionLabel";

const steps = [
  {
    num: "01",
    title: "Understand & Plan",
    desc: "We start with a deep discovery session to understand your goals, constraints, and vision - then map out a clear, achievable roadmap.",
  },
  {
    num: "02",
    title: "Build Your Team",
    desc: "We assemble the right talent from our collective - engineers, designers, and strategists - matched to your specific project needs.",
  },
  {
    num: "03",
    title: "Seamless Delivery",
    desc: "Sprint-based, agile, and transparent delivery with regular demos and feedback loops. You always know where things stand.",
  },
  {
    num: "04",
    title: "Ongoing Support",
    desc: "We stay on after launch - maintaining, monitoring, and iterating your product as your business grows.",
  },
];

export default function HowWeWork() {
  return (
    <section className="py-24 px-6" style={{ backgroundColor: "#f9fafb" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="flex justify-center mb-4">
            <SectionLabel label="How We Work" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            A process built for <span className="text-green-700">clarity and speed.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-md hover:border-green-100 transition-all duration-300 cursor-default"
            >
              <div className="text-5xl font-bold text-green-200 mb-4 leading-none select-none">
                {step.num}
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
