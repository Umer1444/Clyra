"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!email) {
      setErrorMsg("Email is required.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) {
        setErrorMsg(error.message);
      } else {
        setSuccessMsg("Password reset link sent! Check your email.");
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred.";
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative w-full max-w-md mx-auto overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 shadow-[0_24px_80px_rgba(5,46,22,0.10)] backdrop-blur-2xl"
    >
      <div className="relative p-6 sm:p-8">
        <h2 className="font-semibold text-gray-900 text-2xl tracking-tight mb-2">Forgot your password?</h2>
        <p className="text-gray-600 text-sm leading-6 mb-6">No worries. Enter your email below and we&apos;ll send you a secure reset link.</p>

        <AnimatePresence mode="wait">
          {errorMsg && (
            <motion.div key="error" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 shadow-sm" role="alert">
              <div className="flex items-start gap-2">⚠️ <span>{errorMsg}</span></div>
            </motion.div>
          )}

          {successMsg && (
            <motion.div key="success" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mb-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 shadow-sm" role="status">
              <div className="flex items-start gap-2">✅ <span>{successMsg}</span></div>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-gray-700" htmlFor="reset-email">
            Email
          </label>
          <div className="relative">
            <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              id="reset-email"
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 transition-all duration-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
            />
          </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-[#052e16] px-4 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(5,46,22,0.22)] transition-all hover:bg-[#04401d] disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.99]"
          >
            {loading ? "Sending..." : "Send reset link →"}
          </button>

          <div className="text-center">
            <Link href="/login" className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 font-medium">
              <ArrowLeft size={14} />
              Back to login
            </Link>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
