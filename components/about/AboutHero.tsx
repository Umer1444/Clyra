"use client";
import { motion } from "framer-motion";
import SectionLabel from "@/components/shared/SectionLabel";

export default function AboutHero() {
  return (
    <section style={{ backgroundColor: "#052e16", paddingTop: 120, paddingBottom: 80, paddingLeft: 24, paddingRight: 24 }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-5">
            <SectionLabel label="Being @ Clyra" />
          </div>
          <h1
            style={{
              fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
              fontWeight: 800,
              color: "#ffffff",
              lineHeight: 1.15,
              marginBottom: 20,
              letterSpacing: "-0.02em",
            }}
          >
            We Are{" "}
            <span style={{ color: "#4ade80" }}>Architects</span>
            {" "}of the<br />Digital Future
          </h1>
          <p
            style={{
              color: "rgba(187,247,208,0.75)",
              fontSize: 18,
              maxWidth: 560,
              margin: "0 auto",
              lineHeight: 1.65,
            }}
          >
            Clyra is a collective of builders, thinkers, and makers - dedicated
            to creating software that genuinely matters for startups and growing
            businesses.
          </p>
        </motion.div>

        {/* Team images */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 16,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
            alt="Clyra team collaborating"
            style={{
              width: "100%",
              height: 320,
              objectFit: "cover",
              borderRadius: 16,
            }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80"
            alt="Clyra workspace"
            style={{
              width: "100%",
              height: 320,
              objectFit: "cover",
              borderRadius: 16,
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
