import Link from "next/link";
import { Heart } from "lucide-react";
import ClyraLogo from "./ClyraLogo";

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const quickLinks = ["Home", "About", "Services", "Contact", "Login"];

const services = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "Software & App Development", href: "/services/software-app-development" },
  { label: "Mobile App Development", href: "/services/mobile-app-development" },
  { label: "SEO & Marketing", href: "/services/seo-marketing" },
  { label: "LLM Training", href: "/services/llm-training" },
];

const resources = ["Resources", "Blog", "Case Studies", "Documentation", "Support", "FAQ"];
const legal = ["Privacy Policy", "Terms & Conditions", "Refund Policy", "Security Policy"];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#052e16" }} className="text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1 - Brand */}
          <div>
            <div className="mb-4">
              <ClyraLogo size={32} showWordmark={true} wordmarkColor="white" />
            </div>
            <p className="text-green-300 text-sm mb-5 leading-relaxed">
              Where Vision Meets Execution
            </p>
            <p className="text-gray-400 text-sm mb-5 leading-relaxed">
              We build software that matters - for startups and growing businesses across India and beyond.
            </p>
            <a
              href="https://www.linkedin.com/in/umershaikh-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-green-800 hover:bg-green-600 transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon />
            </a>
          </div>

          {/* Col 2 - Quick Links */}
          <div>
            <h3 className="font-semibold text-xs uppercase tracking-widest text-green-400 mb-5">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item}>
                  <Link
                    href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    className="text-gray-300 text-sm hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 - Services */}
          <div>
            <h3 className="font-semibold text-xs uppercase tracking-widest text-green-400 mb-5">
              Services
            </h3>
            <ul className="space-y-2.5">
              {services.map((svc) => (
                <li key={svc.href}>
                  <Link
                    href={svc.href}
                    className="text-gray-300 text-sm hover:text-white transition-colors"
                  >
                    {svc.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 - Resources + Legal */}
          <div>
            <h3 className="font-semibold text-xs uppercase tracking-widest text-green-400 mb-5">
              Resources
            </h3>
            <ul className="space-y-2.5 mb-8">
              {resources.map((r) => (
                <li key={r}>
                  <Link href="#" className="text-gray-300 text-sm hover:text-white transition-colors">
                    {r}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="font-semibold text-xs uppercase tracking-widest text-green-400 mb-5">
              Legal &amp; Compliance
            </h3>
            <ul className="space-y-2.5">
              {legal.map((l) => (
                <li key={l}>
                  <Link href="#" className="text-gray-300 text-sm hover:text-white transition-colors">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Row */}
        <div className="mt-12 pt-8 border-t border-green-800 flex flex-wrap gap-6 text-sm text-gray-400">
          <a href="mailto:support@clyra.co.in" className="hover:text-white transition-colors">
            support@clyra.co.in
          </a>
          <a href="tel:+918591708274" className="hover:text-white transition-colors">
            +91 85917 08274
          </a>
          <span>Navi Mumbai, Maharashtra, India</span>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <span>© 2025 Clyra. All rights reserved. Made with</span>
            <Heart size={12} className="text-red-400 inline" />
            <span>in India</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-gray-300 transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-gray-300 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
