import type { Metadata } from "next";
import { getServiceData, knownSlugs } from "@/lib/services-data";
import { allServicesData } from "@/lib/all-services-data";
import ServiceDetailClient from "./ServiceDetailClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return knownSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceData(slug);
  return {
    title: `${service.title} - Clyra Services`,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceData(slug);
  const otherServices = allServicesData.filter((s) => s.slug !== slug).slice(0, 4);

  return <ServiceDetailClient service={service} otherServices={otherServices} />;
}
