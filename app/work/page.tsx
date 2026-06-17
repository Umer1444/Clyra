import type { Metadata } from "next";
import SelectedWork from "@/components/home/SelectedWork";
import CTABanner from "@/components/shared/CTABanner";

export const metadata: Metadata = {
  title: "Our Work - Clyra",
  description: "A showcase of real software projects built by Clyra with precision and purpose.",
};

export default function WorkPage() {
  return (
    <>
      <div className="pt-20">
        <SelectedWork />
      </div>
      <CTABanner
        heading="Ready to build something extraordinary?"
        subtext="Let's discuss what extraordinary really means for your business."
        buttonLabel="Start Somewhere →"
      />
    </>
  );
}
