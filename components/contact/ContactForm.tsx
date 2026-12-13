"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import { createClient } from "@/lib/supabase";

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  subject: string;
  message: string;
}

const serviceOptions = [
  "Organisation Setup",
  "Software & App Development",
  "Website Management",
  "Infrastructure & Cloud",
  "Security & Compliance",
  "Automation & AI",
  "IT Support & Maintenance",
  "Consulting & Strategy",
];

export default function ContactForm() {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>();

  const supabase = createClient();

  const onSubmit = async (data: FormData) => {
    try {
      const { error } = await supabase
        .from("contact_submissions")
        .insert({
          name: data.name,
          email: data.email,
          phone: data.phone || null,
          service: data.service || null,
          subject: data.subject || null,
          message: data.message,
          source_page: '/contact'
        });

      if (error) {
        console.error("Supabase contact form submission error:", error.message);
        alert("Failed to submit form. Please try again.");
        return;
      }

      // Show success modal
      setShowSuccessModal(true);
      reset();
      
    } catch (err) {
      console.error("Unexpected submission error:", err);
      alert("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <>
      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
            onClick={() => setShowSuccessModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 max-w-md mx-4 shadow-2xl text-center"
            >
              <div className="w-16 h-16 rounded-full bg-[#f4efe3] border-2 border-[#e2dbca] flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-[#141210]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Submission Successful</h3>
              <p className="text-gray-600 text-sm mb-6">
                Thank you. Your information has been submitted successfully. Our team will contact you shortly.
              </p>
              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full bg-[#141210] text-white font-semibold py-3 rounded-full hover:bg-[#141210] transition-colors"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm"
      >
        <h2 className="font-bold text-gray-900 text-xl mb-1">Send us a message</h2>
        <p className="text-gray-500 text-sm mb-7">
          Fill in the form and we&apos;ll get back to you within 24-48 hours.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5" htmlFor="name">
              Name *
            </label>
            <input
              id="name"
              type="text"
              placeholder="Your full name"
              {...register("name", { required: "Name is required" })}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#141210] focus:ring-1 focus:ring-[#141210] transition-colors"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5" htmlFor="email">
              Email *
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@company.com"
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email" },
              })}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#141210] focus:ring-1 focus:ring-[#141210] transition-colors"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>
        </div>

        <div className="mb-5">
          <label className="block text-xs font-semibold text-gray-700 mb-1.5" htmlFor="phone">
            Contact number
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+91 98765 43210"
            {...register("phone")}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#141210] focus:ring-1 focus:ring-[#141210] transition-colors"
          />
        </div>

        <div className="mb-5">
          <label className="block text-xs font-semibold text-gray-700 mb-1.5" htmlFor="service">
            Service *
          </label>
          <select
            id="service"
            {...register("service", { required: "Please select a service" })}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-[#141210] focus:ring-1 focus:ring-[#141210] transition-colors bg-white"
          >
            <option value="">Select a service...</option>
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
        </div>

        <div className="mb-5">
          <label className="block text-xs font-semibold text-gray-700 mb-1.5" htmlFor="subject">
            Subject
          </label>
          <input
            id="subject"
            type="text"
            placeholder="Brief subject line"
            {...register("subject")}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#141210] focus:ring-1 focus:ring-[#141210] transition-colors"
          />
        </div>

        <div className="mb-7">
          <label className="block text-xs font-semibold text-gray-700 mb-1.5" htmlFor="message">
            Message *
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="Tell us about your project, timeline, and any technical constraints..."
            {...register("message", { required: "Message is required" })}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#141210] focus:ring-1 focus:ring-[#141210] transition-colors resize-none"
          />
          {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#141210] text-white font-semibold py-3.5 rounded-full hover:bg-[#141210] transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed text-sm"
        >
          {isSubmitting ? (
            "Sending..."
          ) : (
            <>
              Send message <Send size={16} />
            </>
          )}
        </button>
      </form>
    </motion.div>
    </>
  );
}
