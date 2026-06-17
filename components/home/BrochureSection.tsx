"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { FileText } from "lucide-react";

export default function BrochureSection() {
  return (
    <section className="py-16 px-6" style={{ backgroundColor: "#f0fdf4" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white border border-green-100 rounded-2xl p-8 hover:shadow-md transition-shadow duration-300"
        >
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center flex-shrink-0">
              <FileText size={26} className="text-green-700" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-xl mb-1">Download our brochure</h3>
              <p className="text-gray-500 text-sm max-w-md">
                Get a detailed overview of our services, process, and past work. Great for sharing with your team.
              </p>
            </div>
          </div>
          <Link
            href="#"
            className="flex-shrink-0 bg-green-700 text-white font-semibold px-7 py-3 rounded-full hover:bg-green-800 transition-colors text-sm"
          >
            Download Brochure →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
