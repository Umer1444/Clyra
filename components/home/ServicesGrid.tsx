"use client";
import Link from "next/link";
import { Code2, Globe, TrendingUp, Smartphone, Brain, Workflow, GraduationCap } from "lucide-react";
import SectionLabel from "@/components/shared/SectionLabel";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Reveal from "@/components/ui/Reveal";
import GradientText from "@/components/ui/GradientText";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    desc: "Fast, beautiful, conversion-optimised websites that represent your brand and drive real results.",
    href: "/services/web-development",
  },
  {
    icon: Code2,
    title: "App Development",
    desc: "Custom web and mobile applications built with modern stacks for performance, scale, and great user experience.",
    href: "/services/software-app-development",
  },
  {
    icon: Workflow,
    title: "n8n Workflow Automation",
    desc: "Connect your apps and let reliable n8n workflows run your operations 24/7 - no more manual busywork.",
    href: "/services/n8n-automation",
    isNew: true,
  },
  {
    icon: GraduationCap,
    title: "College Student Projects",
    desc: "Final-year & semester projects done right - working code, documentation, report, and viva prep.",
    href: "/services/college-student-projects",
    isNew: true,
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Native and cross-platform mobile apps for iOS and Android with exceptional UX and performance.",
    href: "/services/mobile-app-development",
  },
  {
    icon: Brain,
    title: "Large Language Model Training",
    desc: "Custom LLM fine-tuning and training pipelines for your business data. AI that actually understands your domain.",
    href: "/services/llm-training",
  },
  {
    icon: TrendingUp,
    title: "SEO & Marketing Optimization",
    desc: "Data-driven SEO and digital marketing that drive qualified traffic and measurable growth.",
    href: "/services/seo-marketing",
  },
];

export default function ServicesGrid() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <Reveal className="mb-4 flex justify-center">
            <SectionLabel label="Everything You Need" />
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              One team to build, <GradientText>launch, and automate.</GradientText>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mx-auto max-w-2xl text-lg text-gray-500">
              From idea to infrastructure to automation - we cover every layer of
              your digital operations.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((svc, i) => (
            <Reveal key={svc.title} delay={(i % 3) * 0.08}>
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
                <div className="mt-5">
                  <Link
                    href={svc.href}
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
