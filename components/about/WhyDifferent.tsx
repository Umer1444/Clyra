"use client";
import { motion } from "framer-motion";
import { Building2, Sparkles, MessageSquare } from "lucide-react";

const cards = [
  {
    icon: Building2,
    title: "Business-First Code",
    desc: "We build software with business outcomes in mind, not just technical specs. Every line of code serves a purpose.",
  },
  {
    icon: Sparkles,
    title: "Future-Proof Stack",
    desc: "We only use modern, maintained technologies - so your products remain performant, secure, and easy to scale.",
  },
  {
    icon: MessageSquare,
    title: "Transparent Comms",
    desc: "Weekly updates, clear timelines, and honest conversations. No surprises - just consistent, reliable delivery.",
  },
];

export default function WhyDifferent() {
  return (
    <section className="py-24 px-6" style={{ backgroundColor: "#052e16" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="mb-4">
            <span className="inline-block bg-green-800/50 text-green-300 text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full border border-green-700/40">
              Where Technology Meets Business Growth
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 max-w-2xl">
            Why We Are Different
          </h2>
          <p className="text-green-200/70 text-base max-w-2xl leading-relaxed">
            At Clyra, we combine deep technical expertise with strategic business thinking to deliver
            solutions that actually move the needle. We&apos;re not just developers - we&apos;re partners in growth.
          </p>
          <div className="flex gap-10 mt-8">
            <div>
              <div className="text-3xl font-bold text-white">25+</div>
              <div className="text-green-300 text-sm">Projects</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">95%</div>
              <div className="text-green-300 text-sm">Client Satisfaction</div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-green-900/40 border border-green-700/30 rounded-2xl p-6"
            >
              <div className="w-11 h-11 rounded-xl bg-green-700/50 flex items-center justify-center mb-5">
                <card.icon size={22} className="text-green-300" />
              </div>
              <h3 className="font-bold text-white text-base mb-2">{card.title}</h3>
              <p className="text-green-200/70 text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
