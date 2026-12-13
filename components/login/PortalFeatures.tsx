"use client";
import { motion } from "framer-motion";
import { FolderOpen, MessageSquare, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: FolderOpen,
    title: "Deliverables in one place",
    desc: "View and download project files and updates anytime.",
  },
  {
    icon: MessageSquare,
    title: "Stay in sync",
    desc: "Communicate with your team and track progress.",
  },
];

export default function PortalFeatures() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      className="w-full max-w-md mx-auto mt-6 rounded-3xl border border-[#ece5d5]/70 bg-white/75 backdrop-blur-xl shadow-[0_18px_60px_rgba(20,18,16,0.08)] px-6 py-6"
    >
      <div className="flex items-center justify-between gap-3 mb-5">
        <h3 className="font-semibold text-gray-900 text-sm tracking-tight">Why use the client portal?</h3>
        <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#141210] bg-[#f4efe3] border border-[#ece5d5] rounded-full px-2.5 py-1">
          Secure
        </span>
      </div>
      <div className="space-y-4 mb-5">
        {features.map((f) => (
          <div key={f.title} className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#f4efe3] border border-[#ece5d5] flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
              <f.icon size={16} className="text-[#141210]" />
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm leading-5">{f.title}</p>
              <p className="text-gray-500 text-xs mt-0.5 leading-5">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 text-xs text-gray-500 border-t border-gray-100 pt-4">
        <ShieldCheck size={14} className="text-[#141210]" />
        <span>Secure sign-in. Your data is protected.</span>
      </div>
    </motion.div>
  );
}
