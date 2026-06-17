import type { Metadata } from "next";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesListGrid from "@/components/services/ServicesListGrid";
import TechMarquee from "@/components/services/TechMarquee";
import WhyUs from "@/components/services/WhyUs";
import FAQ from "@/components/services/FAQ";
import CTABanner from "@/components/shared/CTABanner";

export const metadata: Metadata = {
  title: "Services - Clyra | Engineering Digital Excellence",
  description:
    "Explore Clyra's full range of services: software development, cloud infrastructure, automation, security, and more.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesListGrid />
      <TechMarquee />
      <WhyUs />
      <FAQ />
      <CTABanner
        heading="Ready to transform your business?"
        subtext="Let's do something extraordinary together. Schedule a free consultation to discuss your vision."
        buttonLabel="Get a Free Consultation →"
      />
    </>
  );
}
