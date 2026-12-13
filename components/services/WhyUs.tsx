"use client";
import { motion } from "framer-motion";
import { Zap, RefreshCw, MessageCircle, Lock } from "lucide-react";
import SectionLabel from "@/components/shared/SectionLabel";

const features = [
  {
    icon: Zap,
    title: "Senior Engineering Talent",
    desc: "Every project is staffed with experienced engineers who have shipped production products.",
  },
  {
    icon: RefreshCw,
    title: "Agile & Iterative Delivery",
    desc: "Sprint-based development with regular demos, feedback loops, and full transparency.",
  },
  {
    icon: MessageCircle,
    title: "Transparent Communication",
    desc: "Weekly updates, Slack channels, and honest conversations - no black boxes.",
  },
  {
    icon: Lock,
    title: "Quality & Security Built-In",
    desc: "Code reviews, automated tests, and security checks are standard - not optional extras.",
  },
];

const stats = [
  { value: "95%", label: "Client Satisfaction" },
  { value: "25+", label: "Projects" },
  { value: "24/7", label: "Support Running" },
];

export default function WhyUs() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="flex justify-center mb-4">
            <SectionLabel label="Why Choose Clyra" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            We build software that <span className="text-[#141210]">drives results.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-md hover:border-[#ece5d5] transition-all duration-300 cursor-default"
            >
              <div className="w-11 h-11 rounded-xl bg-[#f4efe3] flex items-center justify-center mb-4">
                <f.icon size={22} className="text-[#141210]" />
              </div>
              <h3 className="font-bold text-gray-900 text-sm mb-2">{f.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-10 py-10 border-t border-gray-100">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-[#141210]">{stat.value}</div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
