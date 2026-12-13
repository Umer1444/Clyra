"use client";
import { motion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

interface CTABannerProps {
  heading: string;
  subtext: string;
  buttonLabel: string;
  buttonHref?: string;
}

export default function CTABanner({
  heading,
  subtext,
  buttonLabel,
  buttonHref = "/contact",
}: CTABannerProps) {
  return (
    <section className="px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-6xl"
      >
        {/* offset shadow block */}
        <div
          aria-hidden
          className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[2rem] bg-[#f6c344]"
        />
        <div
          className="relative overflow-hidden rounded-[2rem] border-[3px] border-[#141210] px-8 py-20 text-center"
          style={{ backgroundColor: "#2563eb" }}
        >
          {/* decorative shapes */}
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
            <div className="absolute bottom-[-30px] right-10 h-24 w-24 rotate-45 bg-[#f6c344]/20" />
          </div>
          <div className="relative z-10">
            <h2 className="mx-auto mb-4 max-w-2xl font-display text-3xl font-extrabold text-white md:text-5xl">
              {heading}
            </h2>
            <p className="mx-auto mb-9 max-w-xl text-lg text-white/85">
              {subtext}
            </p>
            <MagneticButton
              href={buttonHref}
              className="inline-flex items-center rounded-full bg-[#f6c344] px-8 py-4 text-sm font-bold text-[#141210] transition-transform hover:scale-[1.03]"
            >
              {buttonLabel}
            </MagneticButton>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
