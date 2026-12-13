import type { Metadata } from "next";
import Link from "next/link";
import LoginCard from "@/components/login/LoginCard";
import PortalFeatures from "@/components/login/PortalFeatures";

export const metadata: Metadata = {
  title: "Create Account - Clyra Client Portal",
  description: "Access your Clyra client portal - project updates, deliverables, and messages.",
};

export default function SignupPage() {
  return (
    <main className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#f4efe3_0%,#ffffff_28%,#ffffff_100%)]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] opacity-70"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(20, 18, 16,0.12) 0, transparent 28%), radial-gradient(circle at 80% 0%, rgba(20,18,16,0.08) 0, transparent 24%)",
        }}
      />

      <section className="relative pt-28 pb-12 px-6 text-center">
        <div className="max-w-2xl mx-auto animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e2dbca]/80 bg-white/80 backdrop-blur px-4 py-2 text-xs font-semibold text-[#141210] shadow-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-[#141210] animate-pulse" />
            Start your portal access
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-3">
            Join Clyra client portal
          </h1>
          <p className="text-gray-600 text-base md:text-lg max-w-xl mx-auto leading-7">
            Create a secure account to access project updates, deliverables, and shared workspace tools.
          </p>
        </div>
      </section>

      <section className="relative py-10 px-6 pb-16">
        <div className="max-w-xl mx-auto">
          <LoginCard initialMode="signup" />
          <PortalFeatures />
        </div>
      </section>

      <section className="relative py-6 px-6 pb-20">
        <div className="max-w-xl mx-auto">
          <div className="rounded-[2rem] border border-[#141210]/5 bg-[#141210] px-8 py-14 text-center shadow-[0_24px_80px_rgba(20,18,16,0.18)] animate-scale-in">
            <p className="text-[#f6c344] text-[11px] uppercase tracking-[0.32em] font-semibold mb-3">
              Need Help?
            </p>
            <h2 className="text-3xl font-bold text-white mb-3 tracking-tight">We&apos;re here for you</h2>
            <p className="text-[#e2dbca]/80 text-sm mb-8 max-w-sm mx-auto leading-6">
              Questions about access, projects, or anything else - reach out anytime.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-white/15 hover:border-white/30 active:scale-[0.99]"
            >
              Contact us →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
