"use client";
import { motion } from "framer-motion";
import SectionLabel from "@/components/shared/SectionLabel";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  );
}

const leaders = [
  {
    name: "Tanisha Chauhan",
    role: "Founder & MLOps Engineer",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&q=80",
    bio:
      "Visionary product strategist who drives Clyra's mission to deliver software that truly matters. Tanisha leads client relationships and ensures every project aligns with its business goals.",
    tags: ["Product Strategy", "Client Relations", "UX Design"],
    linkedin: "https://linkedin.com/in/tanisha-chauhan",
    github: "https://github.com/GLITCHIVY",
  },
  {
    name: "Umer Shaikh",
    role: "Founder & AI Engineer",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80",
    bio:
      "Full-stack engineer and technical architect who ensures every product Clyra ships is built to the highest standard - fast, scalable, and future-proof.",
    tags: ["Full-Stack Dev", "Cloud Architecture", "AI & LLMs"],
    linkedin: "https://www.linkedin.com/in/umershaikh-ai",
    github: "https://github.com/Umer1444",
  },
];

export default function MeetLeaders() {
  return (
    <section style={{ backgroundColor: "#fff", padding: "96px 24px" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 56 }}
        >
          <div className="flex justify-center mb-4">
            <SectionLabel label="Meet the Founders" />
          </div>
          <h2
            style={{
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
              fontWeight: 800,
              color: "#111827",
              letterSpacing: "-0.02em",
              marginBottom: 10,
            }}
          >
            The people behind Clyra
          </h2>
          <p style={{ color: "#6b7280", fontSize: 16, maxWidth: 440, margin: "0 auto" }}>
            Two founders building something they&apos;re proud of - with conviction, care, and craft.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24,
            maxWidth: 800,
            margin: "0 auto",
          }}
        >
          {leaders.map((leader, i) => (
            <motion.div
              key={leader.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              style={{
                backgroundColor: "#fff",
                border: "1px solid #f3f4f6",
                borderRadius: 20,
                overflow: "hidden",
                boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                transition: "box-shadow 0.25s, transform 0.25s",
              }}
              whileHover={{ boxShadow: "0 10px 40px rgba(0,0,0,0.1)", y: -4 }}
            >
              {/* Image */}
              <div style={{ position: "relative", overflow: "hidden", height: 240 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={leader.image}
                  alt={leader.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center top",
                    transition: "transform 0.5s ease",
                  }}
                />
                {/* Gradient overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(5,46,22,0.4) 0%, transparent 60%)",
                  }}
                />
              </div>

              {/* Content */}
              <div style={{ padding: "22px 24px 24px" }}>
                <h3
                  style={{
                    fontWeight: 800,
                    fontSize: 18,
                    color: "#111827",
                    marginBottom: 2,
                  }}
                >
                  {leader.name}
                </h3>
                <p
                  style={{
                    color: "#16a34a",
                    fontSize: 13,
                    fontWeight: 600,
                    marginBottom: 12,
                    letterSpacing: "0.01em",
                  }}
                >
                  {leader.role}
                </p>
                <p
                  style={{
                    color: "#6b7280",
                    fontSize: 14,
                    lineHeight: 1.65,
                    marginBottom: 16,
                  }}
                >
                  {leader.bio}
                </p>

                {/* Tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18 }}>
                  {leader.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: "#052e16",
                        backgroundColor: "#f0fdf4",
                        border: "1px solid #bbf7d0",
                        borderRadius: 9999,
                        padding: "3px 10px",
                        letterSpacing: "0.02em",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Social links */}
                <div style={{ display: "flex", gap: 8 }}>
                  <a
                    href={leader.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-green-50 hover:text-green-600 transition-colors flex items-center justify-center"
                    aria-label={`${leader.name} LinkedIn`}
                  >
                    <LinkedinIcon className="w-[15px] h-[15px]" />
                  </a>
                  <a
                    href={leader.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-green-50 hover:text-green-600 transition-colors flex items-center justify-center"
                    aria-label={`${leader.name} GitHub`}
                  >
                    <GithubIcon className="w-[15px] h-[15px]" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
