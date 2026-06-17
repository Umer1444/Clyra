import Hero from "@/components/home/Hero";
import ServicesGrid from "@/components/home/ServicesGrid";
import SelectedWork from "@/components/home/SelectedWork";
import Testimonials from "@/components/home/Testimonials";
import BrochureSection from "@/components/home/BrochureSection";
import Stats from "@/components/home/Stats";
import HowWeWork from "@/components/home/HowWeWork";
import CTABanner from "@/components/shared/CTABanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <SelectedWork />
      <Testimonials />
      <BrochureSection />
      <Stats />
      <HowWeWork />
      <CTABanner
        heading="Ready to build something extraordinary?"
        subtext="Let's discuss what extraordinary really means for your business."
        buttonLabel="Start Somewhere →"
      />
    </>
  );
}
