"use client";
import { motion } from "framer-motion";
import { Building2, Sparkles, MessageSquare } from "lucide-react";

const cards = [
  {
    icon: Building2,
    color: "#2563eb",
    title: "Business-First Code",
    desc: "We build software with business outcomes in mind, not just technical specs. Every line of code serves a purpose.",
  },
  {
    icon: Sparkles,
    color: "#d97706",
    title: "Future-Proof Stack",
    desc: "We only use modern, maintained technologies, so your products remain performant, secure, and easy to scale.",
  },
  {
    icon: MessageSquare,
    color: "#e11d48",
    title: "Transparent Comms",
    desc: "Weekly updates, clear timelines, and honest conversations. No surprises, just consistent, reliable delivery.",
  },
];

export default function WhyDifferent() {
  return (
    <section className="px-6 py-24" style={{ backgroundColor: "var(--cream)" }}>
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#b45309]">
            Where Technology Meets Business Growth
          </div>
          <h2 className="mb-4 max-w-2xl text-3xl font-bold text-[#141210] md:text-4xl">
            Why We Are Different
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-[#57534e]">
            At Clyra, we combine deep technical expertise with strategic business thinking to deliver
            solutions that actually move the needle. We&apos;re not just developers, we&apos;re partners in growth.
          </p>
          <div className="mt-8 flex gap-10">
            <div>
              <div className="text-3xl font-extrabold text-[#141210]">25+</div>
              <div className="text-sm font-semibold text-[#b45309]">Projects</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-[#141210]">95%</div>
              <div className="text-sm font-semibold text-[#b45309]">Client Satisfaction</div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border-2 border-[#141210] bg-white p-6 shadow-[5px_5px_0_#141210]"
            >
              <div
                className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl text-white"
                style={{ backgroundColor: card.color }}
              >
                <card.icon size={22} />
              </div>
              <h3 className="mb-2 text-base font-bold text-[#141210]">{card.title}</h3>
              <p className="text-sm leading-relaxed text-[#57534e]">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
