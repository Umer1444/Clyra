"use client";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MessageCircle, Clock, Info } from "lucide-react";
import type { ComponentType } from "react";

function LinkedinSVG({ size = 17, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

type IconType = ComponentType<{ size?: number; className?: string }>;

const contactItems: { icon: IconType; label: string; value: string; href: string }[] = [
  {
    icon: Mail,
    label: "EMAIL US",
    value: "beingofficial@gmail.com",
    href: "mailto:beingofficial@gmail.com",
  },
  {
    icon: Phone,
    label: "CALL US",
    value: "+91 85917 08274",
    href: "tel:+918591708274",
  },
  {
    icon: MapPin,
    label: "ADDRESS",
    value: "Navi Mumbai, Maharashtra, India",
    href: "#",
  },
  {
    icon: MessageCircle,
    label: "WHATSAPP",
    value: "Chat with us",
    href: "https://wa.me/918591708274",
  },
  {
    icon: LinkedinSVG,
    label: "LINKEDIN",
    value: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/umershaikh-ai",
  },
];

export default function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex flex-col gap-6"
    >
      <div>
        <h2 className="font-bold text-gray-900 text-xl mb-2">Start a conversation</h2>
        <p className="text-gray-500 text-sm leading-relaxed">
          We&apos;d love to hear about your project. Reach out through any of the channels below - or use the form.
        </p>
      </div>

      <div className="space-y-3">
        {contactItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-white border border-gray-100 rounded-xl px-4 py-4 hover:border-green-200 hover:bg-green-50/50 transition-all group"
          >
            <div className="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0 group-hover:bg-green-100 transition-colors">
              <item.icon size={17} className="text-green-700" />
            </div>
            <div className="flex-1">
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-0.5">
                {item.label}
              </div>
              <div className="text-sm text-gray-800 font-medium">{item.value}</div>
            </div>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-gray-300 group-hover:text-green-600 transition-colors">
              <path d="M4 8h8M9 5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        ))}
      </div>

      {/* Response time */}
      <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-4 flex items-start gap-3">
        <Clock size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
        <p className="text-green-800 text-xs leading-relaxed">
          We typically reply within <strong>24–48 hours</strong> on business days.
        </p>
      </div>

      {/* What to include */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-4 flex items-start gap-3">
        <Info size={16} className="text-blue-600 mt-0.5 flex-shrink-0" />
        <p className="text-blue-800 text-xs leading-relaxed">
          <strong>What to include:</strong> Project type, timeline, and any technical constraints.
          The more detail, the better we can tailor our response.
        </p>
      </div>
    </motion.div>
  );
}
