"use client";
import { motion } from "framer-motion";
import SectionLabel from "@/components/shared/SectionLabel";
import GradientText from "@/components/ui/GradientText";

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

const founder = {
  name: "Umer Shaikh",
  role: "Founder & Engineer",
  initials: "US",
  bio: "Full-stack and AI engineer who started Clyra to build software that actually ships. From web and mobile apps to n8n automations and final-year college projects, every build is clean, documented, and done right.",
  tags: ["Full-Stack Dev", "AI & LLMs", "n8n Automation", "Cloud Architecture"],
  linkedin: "https://www.linkedin.com/in/umershaikh-ai",
  github: "https://github.com/Umer1444",
};

export default function MeetLeaders() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <div className="mb-4 flex justify-center">
            <SectionLabel label="Who's Behind Clyra" />
          </div>
          <h2 className="mb-2.5 text-2xl font-extrabold tracking-tight text-gray-900 md:text-[2.2rem]">
            The person behind <GradientText>Clyra.</GradientText>
          </h2>
          <p className="mx-auto max-w-md text-base text-gray-500">
            Built and run with conviction, care, and craft.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          whileHover={{ y: -4, boxShadow: "0 18px 50px -12px rgba(20,18,16,0.25)" }}
          className="mx-auto flex max-w-2xl flex-col items-center gap-7 rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-[0_2px_16px_rgba(0,0,0,0.05)] transition-shadow sm:flex-row sm:items-start sm:p-10 sm:text-left"
        >
          {/* Branded initials avatar (no stock photo) */}
          <div
            className="flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-2xl text-3xl font-extrabold text-white shadow-lg"
            style={{
              background: "linear-gradient(135deg, #141210 0%, #141210 100%)",
            }}
            aria-hidden="true"
          >
            {founder.initials}
          </div>

          <div className="flex-1">
            <h3 className="text-xl font-extrabold text-gray-900">{founder.name}</h3>
            <p className="mt-0.5 text-sm font-semibold text-[#141210]">
              {founder.role}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-gray-500">
              {founder.bio}
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-1.5 sm:justify-start">
              {founder.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#e2dbca] bg-[#f4efe3] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#141210]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-6 flex justify-center gap-2 sm:justify-start">
              <a
                href={founder.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-lg bg-gray-100 p-2 text-gray-700 transition-colors hover:bg-[#f4efe3] hover:text-[#141210]"
                aria-label={`${founder.name} LinkedIn`}
              >
                <LinkedinIcon className="h-[15px] w-[15px]" />
              </a>
              <a
                href={founder.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-lg bg-gray-100 p-2 text-gray-700 transition-colors hover:bg-[#f4efe3] hover:text-[#141210]"
                aria-label={`${founder.name} GitHub`}
              >
                <GithubIcon className="h-[15px] w-[15px]" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
