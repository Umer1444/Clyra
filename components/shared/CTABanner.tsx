"use client";
import Link from "next/link";
import { motion } from "framer-motion";

interface CTABannerProps {
  heading: string;
  subtext: string;
  buttonLabel: string;
  buttonHref?: string;
}

export default function CTABanner({ heading, subtext, buttonLabel, buttonHref = "/contact" }: CTABannerProps) {
  return (
    <section className="py-16 px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto rounded-3xl px-8 py-16 text-center"
        style={{ backgroundColor: "#052e16" }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{heading}</h2>
        <p className="text-green-200 text-lg mb-8 max-w-xl mx-auto">{subtext}</p>
        <Link
          href={buttonHref}
          className="inline-block bg-white text-green-900 font-semibold px-8 py-3 rounded-full hover:bg-green-50 transition-colors duration-200 cursor-pointer"
        >
          {buttonLabel}
        </Link>
      </motion.div>
    </section>
  );
}
