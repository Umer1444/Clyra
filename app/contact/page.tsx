import type { Metadata } from "next";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import SectionLabel from "@/components/shared/SectionLabel";

export const metadata: Metadata = {
  title: "Contact Clyra - Let's Build Something Great Together",
  description:
    "Get in touch with the Clyra team. Share your project idea and we'll respond with a clear plan and next steps.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center mb-5">
            <SectionLabel label="Get in Touch" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Let&apos;s build something{" "}
            <span className="text-green-700">great together</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Have a project in mind? We&apos;d love to hear from you. Share your ideas and
            we&apos;ll get back with a clear plan and next steps.
          </p>
        </div>
      </section>

      {/* Two-column contact section */}
      <section className="pb-20 px-6" style={{ backgroundColor: "#f9fafb" }}>
        <div className="max-w-7xl mx-auto pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Bottom CTA card */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div
            className="rounded-3xl px-8 py-14 text-center"
            style={{ backgroundColor: "#052e16" }}
          >
            <h2 className="text-3xl font-bold text-white mb-3">Ready to start your project?</h2>
            <p className="text-green-200/80 mb-8 max-w-md mx-auto text-sm">
              Use the form above or reach out directly - we typically reply within 24–48 hours.
            </p>
          <a
              href="#contact-form"
              className="inline-block border border-white/50 text-white font-semibold px-7 py-3 rounded-full hover:bg-white/10 transition-colors text-sm"
            >
              Back to form →
            </a>
          </div>
          <p className="text-center text-gray-400 text-xs mt-6 max-w-xl mx-auto">
            No commitment required. Share your idea and we&apos;ll respond with honest feedback and a clear path forward.
          </p>
        </div>
      </section>
    </>
  );
}
