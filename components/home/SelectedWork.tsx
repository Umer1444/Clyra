"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, GitBranch } from "lucide-react";
import SectionLabel from "@/components/shared/SectionLabel";

interface Project {
  title: string;
  tags: string[];
  description: string;
  liveUrl: string;
  cta: string;
  isGitHub?: boolean;
  gradient: string;
  label: string;
}

const projects: Project[] = [
  {
    title: "TechNova - Client Management Platform",
    tags: ["SaaS", "Dashboard", "Next.js"],
    description:
      "A full-featured client portal with project tracking, invoicing, and team collaboration.",
    liveUrl: "https://tech-nova.co.in/login",
    cta: "View Live →",
    gradient: "from-green-900/90 to-green-700/80",
    label: "tech-nova.co.in",
  },
  {
    title: "BillBlack - Smart Billing System",
    tags: ["Fintech", "Billing", "React"],
    description:
      "A modern billing and invoicing platform with automated payment tracking.",
    liveUrl: "https://bill-black-six.vercel.app/",
    cta: "View Live →",
    gradient: "from-gray-900/90 to-slate-700/80",
    label: "bill-black-six.vercel.app",
  },
  {
    title: "Journal App - Personal Journaling Platform",
    tags: ["Productivity", "Full-Stack", "Next.js"],
    description:
      "A clean, fast journaling app with rich text editing and private entry storage.",
    liveUrl: "https://journal-app-three-ivory.vercel.app/",
    cta: "View Live →",
    gradient: "from-blue-900/90 to-indigo-800/80",
    label: "journal-app.vercel.app",
  },
  {
    title: "Heart Disease Prediction - ML Model",
    tags: ["Machine Learning", "Python", "Healthcare"],
    description:
      "An ML pipeline that predicts heart disease risk using clinical data with high accuracy.",
    liveUrl: "https://github.com/Umer1444/heart",
    cta: "View on GitHub →",
    isGitHub: true,
    gradient: "from-purple-900/90 to-fuchsia-800/80",
    label: "github.com/Umer1444/heart",
  },
];

const tagColors: Record<string, string> = {
  SaaS: "bg-green-600/90",
  Dashboard: "bg-green-700/80",
  "Next.js": "bg-emerald-700/80",
  Fintech: "bg-slate-600/90",
  Billing: "bg-slate-700/80",
  React: "bg-cyan-700/80",
  Productivity: "bg-blue-700/80",
  "Full-Stack": "bg-blue-800/80",
  "Machine Learning": "bg-purple-700/80",
  Python: "bg-purple-800/80",
  Healthcare: "bg-fuchsia-800/80",
};

export default function SelectedWork() {
  return (
    <section id="work" className="py-24 px-6" style={{ backgroundColor: "#f9fafb" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4"
        >
          <div>
            <div className="mb-4">
              <SectionLabel label="Selected Work" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 max-w-xl">
              A showcase of real projects we&apos;ve built.
            </h2>
            <p className="text-gray-500 text-base mt-3 max-w-lg">
              Across a range of industries and programming domains - built with precision and purpose.
            </p>
          </div>
          <Link
            href="/contact"
            className="text-green-700 font-semibold text-sm hover:text-green-800 transition-colors whitespace-nowrap"
          >
            Start a Project →
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden bg-gray-900 border border-gray-200 hover:shadow-xl transition-all duration-300"
            >
              {/* Gradient background preview */}
              <div
                className={`w-full aspect-[16/9] bg-gradient-to-br ${project.gradient} flex items-end p-0 relative overflow-hidden`}
              >
                {/* Faint URL label as texture */}
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                  <span className="text-white text-xs font-mono tracking-widest">
                    {project.label}
                  </span>
                </div>
                {/* Overlay gradient for text */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              </div>

              {/* Card content */}
              <div className="p-6 bg-white">
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-white text-xs font-medium px-2.5 py-0.5 rounded-full ${
                        tagColors[tag] || "bg-gray-600"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="font-bold text-gray-900 text-base mb-1.5 leading-snug">
                  {project.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-green-700 text-sm font-semibold hover:text-green-800 transition-colors group/link"
                >
                  {project.isGitHub ? (
                    <GitBranch size={15} className="flex-shrink-0" />
                  ) : (
                    <ExternalLink size={15} className="flex-shrink-0" />
                  )}
                  {project.cta}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Subtle note below cards */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400 text-sm mb-3">
            More projects available on request. We&apos;re always building something new.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-green-700 text-white text-sm font-semibold px-6 py-3 rounded-full hover:bg-green-800 transition-colors"
          >
            Start a Project →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
