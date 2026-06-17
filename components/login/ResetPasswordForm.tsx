"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Lock, Eye, EyeOff, XCircle } from "lucide-react";
import { createClient } from "@/lib/supabase";

export default function ResetPasswordForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [tokenStatus, setTokenStatus] = useState<"checking" | "valid" | "invalid" | "expired">("checking");

  const supabase = createClient();

  // Check if user has valid reset token
  useEffect(() => {
    const checkToken = async () => {
      const { data: { session }, error } = await supabase.auth.getSession();
      
      if (error || !session) {
        setTokenStatus("invalid");
      } else {
        setTokenStatus("valid");
      }
    };

    checkToken();
  }, [supabase.auth]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(false);
    setErrorMsg("");
    setSuccessMsg("");

    if (!password || !confirmPassword) {
      setErrorMsg("Both password fields are required.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({
        password: password,
      });

      if (error) {
        if (error.message.includes("expired") || error.message.includes("invalid")) {
          setTokenStatus("expired");
        }
        setErrorMsg(error.message);
      } else {
        setSuccessMsg("Password updated successfully! Redirecting to login...");
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred.";
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  // Show invalid/expired token state
  if (tokenStatus === "invalid" || tokenStatus === "expired") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md mx-auto overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 shadow-[0_24px_80px_rgba(5,46,22,0.10)] backdrop-blur-2xl text-center"
      >
        <div className="p-6 sm:p-8">
        <div className="w-16 h-16 rounded-full bg-red-50 border-2 border-red-200 flex items-center justify-center mx-auto mb-4">
          <XCircle size={32} className="text-red-600" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {tokenStatus === "expired" ? "Reset link expired" : "Invalid reset link"}
        </h3>
        <p className="text-gray-600 text-sm mb-6">
          {tokenStatus === "expired" 
            ? "This password reset link has expired. Please request a new one."
            : "This password reset link is invalid or has already been used. Please request a new one."}
        </p>
        <Link href="/forgot-password" className="inline-flex w-full items-center justify-center rounded-2xl bg-[#052e16] px-4 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(5,46,22,0.22)] transition-all hover:bg-[#04401d]">Request new reset link</Link>
        <Link href="/login" className="inline-block mt-3 text-sm text-gray-600 hover:text-gray-900 font-medium">Back to login</Link>
        </div>
      </motion.div>
    );
  }

  // Show loading state while checking token
  if (tokenStatus === "checking") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md mx-auto overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 shadow-[0_24px_80px_rgba(5,46,22,0.10)] backdrop-blur-2xl text-center"
      >
        <div className="p-6 sm:p-8">
        <p className="text-gray-600 text-sm">Verifying reset link...</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative w-full max-w-md mx-auto overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 shadow-[0_24px_80px_rgba(5,46,22,0.10)] backdrop-blur-2xl"
    >
      <div className="p-6 sm:p-8">
      <h2 className="font-semibold text-gray-900 text-2xl tracking-tight mb-2">Create new password</h2>
      <p className="text-gray-600 text-sm leading-6 mb-6">Enter your new password below. Make it strong and unique.</p>

      {errorMsg && (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-2xl px-4 py-3 mb-5 font-medium">⚠️ {errorMsg}</div>
      )}

      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm rounded-2xl px-4 py-3 mb-5 font-medium">✅ {successMsg}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* PASSWORD */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-gray-700" htmlFor="new-password">
            New Password
          </label>
          <div className="relative">
            <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              id="new-password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-10 pr-10 text-sm text-gray-900 placeholder-gray-400 transition-all duration-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-gray-600"
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-gray-700" htmlFor="confirm-password">
            Confirm New Password
          </label>
          <div className="relative">
            <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              id="confirm-password"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-10 pr-10 text-sm text-gray-900 placeholder-gray-400 transition-all duration-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-gray-600"
              aria-label="Toggle password visibility"
            >
              {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-2xl bg-[#052e16] px-4 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(5,46,22,0.22)] transition-all hover:bg-[#04401d] disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.99]"
        >
          {loading ? "Updating..." : "Update password →"}
        </button>

        <div className="text-center">
          <Link href="/login" className="text-sm text-gray-600 hover:text-gray-900 font-medium">
            Back to login
          </Link>
        </div>
      </form>
      </div>
    </motion.div>
  );
}
