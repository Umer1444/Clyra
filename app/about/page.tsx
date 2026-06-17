import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import WhyDifferent from "@/components/about/WhyDifferent";
import MissionVision from "@/components/about/MissionVision";
import GlobalImpact from "@/components/about/GlobalImpact";
import MeetLeaders from "@/components/about/MeetLeaders";
import CoreValues from "@/components/about/CoreValues";
import CTABanner from "@/components/shared/CTABanner";

export const metadata: Metadata = {
  title: "About Clyra - Architects of the Digital Future",
  description:
    "Meet the Clyra team - Tanisha Chauhan and Umer Shaikh, co-founders building software that matters for startups and SMEs.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <WhyDifferent />
      <MissionVision />
      <GlobalImpact />
      <MeetLeaders />
      <CoreValues />
      <CTABanner
        heading="Ready to build the future?"
        subtext="Let's have a conversation about what Clyra can build for you."
        buttonLabel="Start Your Project →"
      />
    </>
  );
}
