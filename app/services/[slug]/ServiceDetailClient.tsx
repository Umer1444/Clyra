"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Code2,
  Globe,
  ShieldCheck,
  Bot,
  BarChart3,
  TrendingUp,
  Smartphone,
  Brain,
  Workflow,
  GraduationCap,
  CalendarCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ServiceData } from "@/lib/services-data";
import TechMarquee from "@/components/services/TechMarquee";
import CTABanner from "@/components/shared/CTABanner";

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Globe,
  ShieldCheck,
  Bot,
  BarChart3,
  TrendingUp,
  Smartphone,
  Brain,
  Workflow,
  GraduationCap,
  Headphones: BarChart3, // fallback
};

interface OtherService {
  iconName: string;
  title: string;
  slug: string;
  desc: string;
}

interface Props {
  service: ServiceData;
  otherServices: OtherService[];
}

export default function ServiceDetailClient({ service, otherServices }: Props) {
  return (
    <>
      {/* Hero */}
      <section className="py-24 px-6" style={{ backgroundColor: "#141210" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-[#141210]/60 border border-[#141210]/40 text-[#f6c344] text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-8 block w-fit">
              Our Expertise
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 max-w-3xl leading-tight">
              {service.title}
            </h1>
            <p className="text-[#e2dbca]/80 text-lg max-w-2xl mb-8">{service.shortDesc}</p>
            <div className="flex flex-wrap gap-4 mb-8">
              <Link
                href="/contact"
                className="bg-white text-[#141210] font-semibold px-7 py-3 rounded-full hover:bg-[#f4efe3] transition-colors text-sm"
              >
                Book a Free Call →
              </Link>
              <a
                href="#process"
                className="border border-white/40 text-white font-semibold px-7 py-3 rounded-full hover:bg-white/10 transition-colors text-sm"
              >
                Our Process
              </a>
            </div>
          </motion.div>

          {/* Deliverable pills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-wrap gap-4 mt-12"
          >
            {service.deliverables.map((d) => (
              <div
                key={d}
                className="flex items-center gap-2 bg-[#141210]/40 border border-[#141210]/30 text-[#e2dbca] text-sm px-4 py-2.5 rounded-xl"
              >
                <CheckCircle2 size={16} className="text-[#f6c344]" />
                {d}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* What We Deliver */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-5">What we deliver</h2>
            <p className="text-gray-600 text-base leading-relaxed">{service.fullDesc}</p>
          </motion.div>
        </div>
      </section>

      {/* Let's Talk CTA Block */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto rounded-2xl border border-[#ece5d5] p-10 text-center"
            style={{ backgroundColor: "#f4efe3" }}
          >
            {/* Icon */}
            <div className="flex justify-center mb-5">
              <CalendarCheck size={32} className="text-[#141210]" />
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Let&apos;s Talk About Your Project
            </h2>
            <p className="text-gray-500 text-base mt-2 mb-6 leading-relaxed">
              Every project is unique. We scope all engagements personally so you get exactly what you need - nothing more, nothing less. No price lists. Just an honest conversation.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="font-medium text-sm px-6 py-3 rounded-full text-white transition-colors hover:opacity-90"
                style={{ backgroundColor: "#141210" }}
              >
                Book a Free Call →
              </Link>
              <Link
                href="/contact"
                className="font-medium text-sm px-6 py-3 rounded-full bg-transparent transition-colors hover:bg-[#f4efe3]"
                style={{ border: "1px solid #141210", color: "#141210" }}
              >
                Send Us a Message
              </Link>
            </div>

            {/* Trust line */}
            <p className="text-xs text-gray-400 mt-5">
              ✅ No commitment required · ✅ Response within 24-48 hrs · ✅ Honest, transparent scoping
            </p>
          </motion.div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Key features included</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.keyFeatures.map((f, i) => (
                <motion.div
                  key={f}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="flex items-center gap-3 bg-[#f4efe3] rounded-xl px-4 py-3"
                >
                  <CheckCircle2 size={16} className="text-[#141210] flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{f}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tech Marquee */}
      <TechMarquee />

      {/* Process */}
      <section id="process" className="py-20 px-6" style={{ backgroundColor: "#f4efe3" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900">Our process</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white border border-[#ece5d5] rounded-2xl p-6"
              >
                <div className="text-5xl font-bold text-[#ece5d5] mb-4 leading-none">{step.num}</div>
                <h3 className="font-bold text-gray-900 text-base mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Services */}
      {otherServices.length > 0 && (
        <section className="py-20 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Other services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {otherServices.map((svc, i) => {
                const Icon = iconMap[svc.iconName] || BarChart3;
                return (
                  <motion.div
                    key={svc.slug}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-md transition-all"
                  >
                    <Icon size={20} className="text-[#141210] mb-3" />
                    <h3 className="font-semibold text-gray-900 text-sm mb-1">{svc.title}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed mb-3">{svc.desc}</p>
                    <Link href={`/services/${svc.slug}`} className="text-[#141210] text-xs font-semibold hover:text-[#141210]">
                      See more →
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <CTABanner
        heading="Need this for your project?"
        subtext="Tell us about your requirements and we'll respond with a clear plan and next steps."
        buttonLabel="Start a project →"
      />
    </>
  );
}
