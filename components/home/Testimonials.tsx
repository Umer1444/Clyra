"use client";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import SectionLabel from "@/components/shared/SectionLabel";

const testimonials = [
  {
    quote:
      "Clyra delivered exactly what we needed, on time and on budget. The team was incredibly communicative throughout. Highly recommended.",
    name: "Priya S.",
    company: "Founder @ Buildify",
    initials: "PS",
    color: "bg-green-600",
  },
  {
    quote:
      "The most communicative dev team we've ever worked with. Zero surprises - just consistent, high-quality delivery at every sprint.",
    name: "Rahul M.",
    company: "CEO @ FlowBase",
    initials: "RM",
    color: "bg-blue-600",
  },
  {
    quote:
      "They understood our vision from day one. The execution was exceptional and they really felt like an extension of our own team.",
    name: "Neha K.",
    company: "CTO @ Tracktile",
    initials: "NK",
    color: "bg-purple-600",
  },
];

export default function Testimonials() {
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
            <SectionLabel label="Loved by Founders" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            What our clients say
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(0,0,0,0.09)" }}
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm transition-colors duration-300 hover:border-green-100 cursor-default"
              style={{ willChange: "transform" }}
            >
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, s) => (
                  <Star key={s} size={14} className="fill-yellow-400 text-yellow-400" aria-hidden="true" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
