"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Code2, Globe, TrendingUp, Smartphone, Brain } from "lucide-react";

export const allServices = [
  {
    icon: Code2,
    title: "Software & App Development",
    desc: "Custom web and mobile applications built with modern stacks for performance, scale, and great UX.",
    slug: "software-app-development",
    packages: "3 Packages",
  },
  {
    icon: Globe,
    title: "Website Development",
    desc: "Fast, beautiful, conversion-optimised websites that represent your brand and drive real results.",
    slug: "web-development",
    packages: "3 Packages",
  },
  {
    icon: TrendingUp,
    title: "SEO & Marketing Optimization",
    desc: "Data-driven SEO and digital marketing that drive qualified traffic and measurable growth.",
    slug: "seo-marketing",
    packages: "3 Packages",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Native and cross-platform mobile apps for iOS and Android with exceptional UX and performance.",
    slug: "mobile-app-development",
    packages: "3 Packages",
  },
  {
    icon: Brain,
    title: "Large Language Model Training",
    desc: "Custom LLM fine-tuning and training pipelines for your business data. AI that actually understands your domain.",
    slug: "llm-training",
    packages: "3 Packages",
    isNew: true,
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ServicesListGrid() {
  return (
    <section id="services-grid" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {allServices.map((svc) => (
            <motion.div
              key={svc.slug}
              variants={cardVariants}
              className="group bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg hover:border-green-100 transition-all duration-300 hover:-translate-y-1 flex flex-col relative"
            >
              {/* New badge */}
              {svc.isNew && (
                <span className="absolute top-4 right-4 bg-green-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                  New
                </span>
              )}
              <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center mb-5 group-hover:bg-green-100 transition-colors">
                <svc.icon size={22} className="text-green-700" />
              </div>
              <h3 className="font-semibold text-gray-900 text-base mb-2">{svc.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed flex-1">{svc.desc}</p>
              <div className="mt-5">
                <Link
                  href={`/services/${svc.slug}`}
                  className="text-green-700 text-sm font-semibold hover:text-green-800 transition-colors"
                >
                  See more →
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
