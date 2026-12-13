"use client";
import Link from "next/link";
import { Code2, Globe, TrendingUp, Smartphone, Brain, Workflow, GraduationCap } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Reveal from "@/components/ui/Reveal";

export const allServices = [
  {
    icon: Globe,
    title: "Website Development",
    desc: "Fast, beautiful, conversion-optimised websites that represent your brand and drive real results.",
    slug: "web-development",
    packages: "3 Packages",
  },
  {
    icon: Code2,
    title: "App Development",
    desc: "Custom web and mobile applications built with modern stacks for performance, scale, and great UX.",
    slug: "software-app-development",
    packages: "3 Packages",
  },
  {
    icon: Workflow,
    title: "n8n Workflow Automation",
    desc: "Business process automation with n8n - connect your apps, remove manual work, and run operations on reliable workflows.",
    slug: "n8n-automation",
    packages: "3 Packages",
    isNew: true,
  },
  {
    icon: GraduationCap,
    title: "College Student Projects",
    desc: "Final-year & semester projects done right - working code, documentation, report, and viva prep for students.",
    slug: "college-student-projects",
    packages: "3 Packages",
    isNew: true,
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
  },
  {
    icon: TrendingUp,
    title: "SEO & Marketing Optimization",
    desc: "Data-driven SEO and digital marketing that drive qualified traffic and measurable growth.",
    slug: "seo-marketing",
    packages: "3 Packages",
  },
];

export default function ServicesListGrid() {
  return (
    <section id="services-grid" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {allServices.map((svc, i) => (
            <Reveal key={svc.slug} delay={(i % 3) * 0.08}>
              <SpotlightCard className="h-full">
                {svc.isNew && (
                  <span className="absolute right-4 top-4 rounded-full bg-[#141210] px-2.5 py-1 text-xs font-semibold text-white">
                    New
                  </span>
                )}
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#f4efe3] transition-colors group-hover:bg-[#ece5d5]">
                  <svc.icon size={22} className="text-[#141210]" />
                </div>
                <h3 className="mb-2 text-base font-semibold text-gray-900">
                  {svc.title}
                </h3>
                <p className="flex-1 text-sm leading-relaxed text-gray-500">
                  {svc.desc}
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-400">
                    {svc.packages}
                  </span>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#141210] transition-colors hover:text-[#141210]"
                  >
                    See more
                    <span className="transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
