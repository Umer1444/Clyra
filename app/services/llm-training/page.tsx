import type { Metadata } from "next";
import { getServiceData } from "@/lib/services-data";
import { allServicesData } from "@/lib/all-services-data";
import ServiceDetailClient from "../[slug]/ServiceDetailClient";

export const metadata: Metadata = {
  title: "Large Language Model Training - Clyra Services",
  description:
    "Custom LLM fine-tuning and training pipelines for your business data. From dataset curation to model deployment - we build AI that actually understands your domain.",
};

export default function LLMTrainingPage() {
  const service = getServiceData("llm-training");
  const otherServices = allServicesData
    .filter((s) => s.slug !== "llm-training")
    .slice(0, 4)
    .map((s) => ({
      iconName: s.iconName,
      title: s.title,
      slug: s.slug,
      desc: s.desc,
    }));

  return <ServiceDetailClient service={service} otherServices={otherServices} />;
}
