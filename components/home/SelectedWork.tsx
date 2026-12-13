"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, GitBranch } from "lucide-react";
import SectionLabel from "@/components/shared/SectionLabel";
import GradientText from "@/components/ui/GradientText";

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
    gradient: "from-[#2563eb] to-[#1d4ed8]",
    label: "tech-nova.co.in",
  },
  {
    title: "BillBlack - Smart Billing System",
    tags: ["Fintech", "Billing", "React"],
    description:
      "A modern billing and invoicing platform with automated payment tracking.",
    liveUrl: "https://bill-black-six.vercel.app/",
    cta: "View Live →",
    gradient: "from-[#0ea5e9] to-[#0284c7]",
    label: "bill-black-six.vercel.app",
  },
  {
    title: "Journal App - Personal Journaling Platform",
    tags: ["Productivity", "Full-Stack", "Next.js"],
    description:
      "A clean, fast journaling app with rich text editing and private entry storage.",
    liveUrl: "https://journal-app-three-ivory.vercel.app/",
    cta: "View Live →",
    gradient: "from-[#0d9488] to-[#0f766e]",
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
    gradient: "from-[#e11d48] to-[#be123c]",
    label: "github.com/Umer1444/heart",
  },
];

const tagColors: Record<string, string> = {
  SaaS: "bg-[#141210]/90",
  Dashboard: "bg-[#141210]/80",
  "Next.js": "bg-[#141210]/80",
  Fintech: "bg-slate-600/90",
  Billing: "bg-slate-700/80",
  React: "bg-cyan-700/80",
  Productivity: "bg-blue-700/80",
  "Full-Stack": "bg-blue-800/80",
  "Machine Learning": "bg-blue-700/80",
  Python: "bg-slate-700/80",
  Healthcare: "bg-rose-700/80",
};

export default function SelectedWork() {
  return (
    <section id="work" className="px-6 py-24" style={{ backgroundColor: "#f4efe3" }}>
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <div className="mb-4">
              <SectionLabel label="Selected Work" />
            </div>
            <h2 className="max-w-xl text-3xl font-bold text-gray-900 md:text-4xl">
              A showcase of <GradientText>real projects</GradientText> we&apos;ve built.
            </h2>
            <p className="mt-3 max-w-lg text-base text-gray-500">
              Across a range of industries and programming domains - built with precision and purpose.
            </p>
          </div>
          <Link
            href="/contact"
            className="whitespace-nowrap text-sm font-semibold text-[#141210] transition-colors hover:text-[#141210]"
          >
            Start a Project →
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-shadow duration-300 hover:shadow-[0_24px_60px_-18px_rgba(20,18,16,0.3)]"
            >
              {/* Browser-window preview */}
              <div className={`relative aspect-[16/9] overflow-hidden bg-gradient-to-br ${project.gradient}`}>
                {/* title bar */}
                <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-2 bg-black/25 px-4 py-2.5 backdrop-blur-sm">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#f6c344]/90" />
                  <span className="ml-2 truncate rounded-md bg-white/15 px-3 py-0.5 font-mono text-[11px] text-white/80">
                    {project.label}
                  </span>
                </div>
                {/* faint repeated label texture */}
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.08]">
                  <span className="font-mono text-2xl font-bold tracking-widest text-white">
                    {project.label}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent transition-opacity duration-300 group-hover:opacity-70" />
              </div>

              {/* Card content */}
              <div className="p-6">
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium text-white ${
                        tagColors[tag] || "bg-gray-600"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="mb-1.5 text-base font-bold leading-snug text-gray-900">
                  {project.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-gray-500">
                  {project.description}
                </p>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-2 text-sm font-semibold text-[#141210] transition-colors hover:text-[#141210]"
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

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="mb-3 text-sm text-gray-400">
            More projects available on request. We&apos;re always building something new.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#141210] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#141210]"
          >
            Start a Project →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
