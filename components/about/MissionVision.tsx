"use client";
import { motion } from "framer-motion";
import { Target, Eye, Heart } from "lucide-react";
import SectionLabel from "@/components/shared/SectionLabel";

const items = [
  {
    icon: Target,
    color: "#052e16",
    bg: "#f0fdf4",
    label: "Our Mission",
    text:
      "To empower startups and SMEs with scalable digital solutions that drive measurable business growth - combining technical excellence with strategic clarity at every step.",
  },
  {
    icon: Eye,
    color: "#1d4ed8",
    bg: "#eff6ff",
    label: "Our Vision",
    text:
      "To be the most trusted technology partner for growing businesses across India and beyond - known for integrity, innovation, and outcomes that genuinely matter.",
  },
  {
    icon: Heart,
    color: "#be123c",
    bg: "#fff1f2",
    label: "Our Values",
    text:
      "We lead with honesty, build with craft, and always put our clients first. Every decision we make is guided by respect, responsibility, and a relentless commitment to quality.",
  },
];

export default function MissionVision() {
  return (
    <section style={{ backgroundColor: "#fff", padding: "96px 24px" }}>
      <div className="max-w-7xl mx-auto">

        {/* Culture banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 80 }}
        >
          <div
            style={{
              position: "relative",
              borderRadius: 20,
              overflow: "hidden",
              background: "linear-gradient(135deg, #052e16 0%, #064e3b 60%, #065f46 100%)",
              padding: "56px 48px",
              display: "flex",
              alignItems: "center",
              minHeight: 260,
            }}
          >
            {/* Decorative circles */}
            <div
              style={{
                position: "absolute",
                right: -40,
                top: -40,
                width: 300,
                height: 300,
                borderRadius: "50%",
                background: "rgba(74,222,128,0.08)",
              }}
            />
            <div
              style={{
                position: "absolute",
                right: 80,
                bottom: -60,
                width: 200,
                height: 200,
                borderRadius: "50%",
                background: "rgba(74,222,128,0.05)",
              }}
            />

            <div style={{ position: "relative", maxWidth: 520 }}>
              <span
                style={{
                  display: "inline-block",
                  backgroundColor: "rgba(74,222,128,0.15)",
                  border: "1px solid rgba(74,222,128,0.3)",
                  color: "#4ade80",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  padding: "4px 12px",
                  borderRadius: 9999,
                  marginBottom: 20,
                }}
              >
                Clyra Culture
              </span>
              <h2
                style={{
                  fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                  fontWeight: 800,
                  color: "#ffffff",
                  lineHeight: 1.25,
                  marginBottom: 24,
                  letterSpacing: "-0.02em",
                }}
              >
                A Culture of Continuous Growth.
              </h2>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  "We learn together - sharing knowledge across every project",
                  "We celebrate every milestone, big or small",
                  "We hold ourselves accountable to our clients and each other",
                ].map((item) => (
                  <li
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                      color: "rgba(187,247,208,0.9)",
                      fontSize: 15,
                      lineHeight: 1.5,
                    }}
                  >
                    <span style={{ color: "#4ade80", marginTop: 1, flexShrink: 0 }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Mission / Vision / Values */}
        <div style={{ marginBottom: 24, textAlign: "center" }}>
          <div className="flex justify-center mb-3">
            <SectionLabel label="Our Purpose" />
          </div>
          <h2
            style={{
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
              fontWeight: 800,
              color: "#111827",
              letterSpacing: "-0.02em",
              marginBottom: 8,
            }}
          >
            What drives us every single day
          </h2>
          <p style={{ color: "#6b7280", fontSize: 16, maxWidth: 480, margin: "0 auto" }}>
            Three pillars that shape every conversation, every decision, and every line of code we write.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 20,
            marginTop: 40,
          }}
        >
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                backgroundColor: "#fff",
                border: "1px solid #f3f4f6",
                borderRadius: 16,
                padding: 28,
                boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                transition: "box-shadow 0.2s",
              }}
              whileHover={{ boxShadow: "0 6px 24px rgba(0,0,0,0.09)" }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 12,
                  backgroundColor: item.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 18,
                }}
              >
                <item.icon size={22} color={item.color} />
              </div>
              <h3
                style={{
                  fontWeight: 700,
                  fontSize: 17,
                  color: "#111827",
                  marginBottom: 10,
                }}
              >
                {item.label}
              </h3>
              <p style={{ color: "#6b7280", fontSize: 14, lineHeight: 1.65 }}>
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
