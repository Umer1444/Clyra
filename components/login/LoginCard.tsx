"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building,
  CheckCircle2,
  ChevronDown,
  Database,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase";

type AuthMode = "signin" | "signup";

type CountryOption = {
  iso: string;
  name: string;
  dialCode: string;
  minLength: number;
  maxLength: number;
};

const COUNTRY_OPTIONS: CountryOption[] = [
  { iso: "IN", name: "India", dialCode: "+91", minLength: 10, maxLength: 10 },
  { iso: "US", name: "United States", dialCode: "+1", minLength: 10, maxLength: 10 },
  { iso: "GB", name: "United Kingdom", dialCode: "+44", minLength: 10, maxLength: 11 },
  { iso: "CA", name: "Canada", dialCode: "+1", minLength: 10, maxLength: 10 },
  { iso: "AU", name: "Australia", dialCode: "+61", minLength: 9, maxLength: 9 },
  { iso: "SG", name: "Singapore", dialCode: "+65", minLength: 8, maxLength: 8 },
  { iso: "AE", name: "United Arab Emirates", dialCode: "+971", minLength: 9, maxLength: 9 },
  { iso: "SA", name: "Saudi Arabia", dialCode: "+966", minLength: 9, maxLength: 9 },
  { iso: "DE", name: "Germany", dialCode: "+49", minLength: 10, maxLength: 13 },
  { iso: "FR", name: "France", dialCode: "+33", minLength: 9, maxLength: 9 },
  { iso: "BR", name: "Brazil", dialCode: "+55", minLength: 10, maxLength: 11 },
  { iso: "ZA", name: "South Africa", dialCode: "+27", minLength: 9, maxLength: 9 },
  { iso: "JP", name: "Japan", dialCode: "+81", minLength: 10, maxLength: 10 },
  { iso: "KR", name: "South Korea", dialCode: "+82", minLength: 9, maxLength: 10 },
  { iso: "NG", name: "Nigeria", dialCode: "+234", minLength: 10, maxLength: 10 },
  { iso: "MX", name: "Mexico", dialCode: "+52", minLength: 10, maxLength: 10 },
];

const DEFAULT_COUNTRY = COUNTRY_OPTIONS[0];

function onlyDigits(value: string) {
  return value.replace(/\D/g, "");
}

function joinPhone(country: CountryOption, digits: string) {
  return `${country.dialCode}${digits ? ` ${digits}` : ""}`;
}

function validateEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function validatePhone(country: CountryOption, digits: string) {
  return digits.length >= country.minLength && digits.length <= country.maxLength;
}

function passwordStrength(password: string) {
  const checks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[a-z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];

  const score = checks.filter(Boolean).length;

  if (!password) {
    return { label: "Use at least 8 characters", value: 0, tone: "bg-gray-200" };
  }

  if (score <= 2) {
    return { label: "Weak password", value: 33, tone: "bg-rose-500" };
  }

  if (score === 3 || score === 4) {
    return { label: "Good password", value: 66, tone: "bg-amber-500" };
  }

  return { label: "Strong password", value: 100, tone: "bg-emerald-500" };
}

export default function LoginCard({ initialMode = "signin" }: { initialMode?: AuthMode }) {
  const router = useRouter();
  const emailRef = useRef<HTMLInputElement>(null);
  const countryMenuRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [countryOpen, setCountryOpen] = useState(false);
  const [countryQuery, setCountryQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(DEFAULT_COUNTRY);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phoneDigits, setPhoneDigits] = useState("");
  const [loading, setLoading] = useState(false);
  const [supabaseLoading, setSupabaseLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [touched, setTouched] = useState({
    fullName: false,
    email: false,
    password: false,
    confirmPassword: false,
    phone: false,
  });

  const supabase = createClient();
  const completePhoneNumber = joinPhone(selectedCountry, phoneDigits);
  const strength = passwordStrength(password);

  const filteredCountries = useMemo(() => {
    const query = countryQuery.trim().toLowerCase();
    if (!query) return COUNTRY_OPTIONS;

    return COUNTRY_OPTIONS.filter((country) => {
      return (
        country.name.toLowerCase().includes(query) ||
        country.iso.toLowerCase().includes(query) ||
        country.dialCode.includes(query)
      );
    });
  }, [countryQuery]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (countryMenuRef.current && !countryMenuRef.current.contains(event.target as Node)) {
        setCountryOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleContinueWithSupabase = () => {
    setSupabaseLoading(true);
    setErrorMsg("");

    window.setTimeout(() => {
      setSupabaseLoading(false);
      emailRef.current?.focus();
      emailRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 400);
  };

  const updateTouched = (field: keyof typeof touched) => {
    setTouched((current) => ({ ...current, [field]: true }));
  };

  const validateForm = () => {
    if (mode === "signup") {
      if (!fullName.trim()) return "Full name is required.";
      if (!validateEmail(email)) return "Enter a valid email address.";
      if (!validatePhone(selectedCountry, phoneDigits)) {
        return `Phone number is required and must be valid for ${selectedCountry.name}.`;
      }
      if (password.length < 8) return "Password must be at least 8 characters.";
      if (password !== confirmPassword) return "Passwords do not match.";
      return "";
    }

    if (!validateEmail(email)) return "Enter a valid email address.";
    if (!password) return "Password is required.";
    return "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setTouched({
      fullName: true,
      email: true,
      password: true,
      confirmPassword: true,
      phone: true,
    });

    const validationError = validateForm();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setLoading(true);

    try {
      if (mode === "signin") {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });

        if (error) {
          setErrorMsg(error.message);
        } else if (data.user) {
          supabase
            .from("profiles")
            .update({ last_login_at: new Date().toISOString() })
            .eq("id", data.user.id)
            .then(() => {});

          setSuccessMsg("Success! Redirecting...");
          window.setTimeout(() => {
            router.push("/dashboard");
            router.refresh();
          }, 600);
        }
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName.trim(),
              company_name: companyName.trim() || null,
              phone: completePhoneNumber,
            },
          },
        });

        if (error) {
          setErrorMsg(error.message);
        } else if (data.user) {
          await supabase.from("profiles").upsert(
            {
              id: data.user.id,
              full_name: fullName.trim(),
              company_name: companyName.trim() || null,
              phone: completePhoneNumber,
              last_login_at: new Date().toISOString(),
            },
            { onConflict: "id" }
          );

          setSuccessMsg("Account created! Redirecting...");
          window.setTimeout(() => {
            router.push("/dashboard");
            router.refresh();
          }, 600);
        }
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred.";
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    const nextMode = mode === "signin" ? "signup" : "signin";
    setMode(nextMode);
    setErrorMsg("");
    setSuccessMsg("");
    setEmail("");
    setPassword("");
    setFullName("");
    setConfirmPassword("");
    setCompanyName("");
    setPhoneDigits("");
    setCountryOpen(false);
    setCountryQuery("");
    setTouched({
      fullName: false,
      email: false,
      password: false,
      confirmPassword: false,
      phone: false,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="relative w-full max-w-md mx-auto overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 shadow-[0_24px_80px_rgba(5,46,22,0.10)] backdrop-blur-2xl"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-green-200 to-transparent" />
      <div className="absolute -top-24 right-0 h-40 w-40 rounded-full bg-green-200/40 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-0 h-40 w-40 rounded-full bg-emerald-200/30 blur-3xl pointer-events-none" />

      <div className="relative p-6 sm:p-8">
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-green-100 bg-green-50/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-green-700 mb-4">
            <Sparkles size={12} />
            {mode === "signin" ? "Welcome back" : "Create account"}
          </div>
          <h2 className="font-semibold text-gray-900 text-2xl tracking-tight mb-2">
            {mode === "signin" ? "Sign in to continue" : "Create your portal account"}
          </h2>
          <p className="text-gray-600 text-sm leading-6">
            {mode === "signin"
              ? "Access project updates, deliverables, and messages in a secure workspace."
              : "Set up your account to collaborate, track deliverables, and manage your project space."}
          </p>
        </div>

        <button
          type="button"
          onClick={handleContinueWithSupabase}
          disabled={supabaseLoading || loading}
          className="w-full flex items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-3.5 text-sm font-semibold text-gray-800 shadow-sm transition-all hover:border-green-200 hover:bg-green-50/60 disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.99]"
          aria-label="Continue with Supabase"
        >
          {supabaseLoading ? (
            <span className="h-4 w-4 rounded-full border-2 border-gray-300 border-t-green-600 animate-spin" />
          ) : (
            <Database size={16} className="text-green-700 shrink-0" />
          )}
          <span>{supabaseLoading ? "Preparing sign-in..." : "Continue with Supabase"}</span>
        </button>

        <div className="flex items-center gap-3 my-5">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gray-400">Or use email</span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        <AnimatePresence mode="wait">
          {errorMsg && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 shadow-sm"
              role="alert"
            >
              <div className="flex items-start gap-2">
                <X size={16} className="mt-0.5 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            </motion.div>
          )}

          {successMsg && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              className="mb-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 shadow-sm"
              role="status"
            >
              <div className="flex items-start gap-2">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                <span>{successMsg}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {mode === "signup" && (
            <>
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-gray-700" htmlFor="reg-name">
                  Full Name *
                </label>
                <div className="relative">
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    id="reg-name"
                    type="text"
                    placeholder="John Doe"
                    value={fullName}
                    onBlur={() => updateTouched("fullName")}
                    onChange={(e) => setFullName(e.target.value)}
                    autoComplete="name"
                    className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 transition-all duration-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                  />
                </div>
                {touched.fullName && !fullName.trim() && (
                  <p className="text-xs text-rose-600">Full name is required.</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-gray-700" htmlFor="reg-company">
                  Company Name <span className="font-normal text-gray-400">(Optional)</span>
                </label>
                <div className="relative">
                  <Building size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    id="reg-company"
                    type="text"
                    placeholder="Acme Corp"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    autoComplete="organization"
                    className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 transition-all duration-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                  />
                </div>
              </div>

              <div className="space-y-1.5" ref={countryMenuRef}>
                <label className="block text-xs font-semibold text-gray-700" htmlFor="reg-phone">
                  Phone Number *
                </label>

                <div className="grid grid-cols-[minmax(9.5rem,11rem)_1fr] gap-2">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setCountryOpen((current) => !current)}
                      className="flex h-full w-full items-center justify-between gap-2 rounded-2xl border border-gray-200 bg-white px-3 py-3 text-left text-sm text-gray-900 transition-all hover:border-green-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                      aria-haspopup="listbox"
                      aria-expanded={countryOpen}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Phone size={15} className="shrink-0 text-gray-400" />
                        <span className="truncate font-medium">{selectedCountry.dialCode}</span>
                      </span>
                      <ChevronDown size={15} className={`shrink-0 text-gray-400 transition-transform ${countryOpen ? "rotate-180" : ""}`} />
                    </button>

                    <AnimatePresence>
                      {countryOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -6, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.98 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-0 top-[calc(100%+0.5rem)] z-20 w-[18rem] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.14)]"
                        >
                          <div className="border-b border-gray-100 p-2">
                            <div className="relative">
                              <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                              <input
                                value={countryQuery}
                                onChange={(event) => setCountryQuery(event.target.value)}
                                placeholder="Search country"
                                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-9 pr-3 text-sm text-gray-900 placeholder-gray-400 focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10"
                              />
                            </div>
                          </div>
                          <div className="max-h-64 overflow-y-auto p-2">
                            {filteredCountries.map((country) => (
                              <button
                                key={country.iso}
                                type="button"
                                onClick={() => {
                                  setSelectedCountry(country);
                                  setCountryOpen(false);
                                  setCountryQuery("");
                                  setPhoneDigits((current) => current.slice(0, country.maxLength));
                                }}
                                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-green-50 ${selectedCountry.iso === country.iso ? "bg-green-50 text-green-900" : "text-gray-700"}`}
                              >
                                <span className="font-medium">{country.name}</span>
                                <span className="text-xs font-semibold text-gray-500">{country.dialCode}</span>
                              </button>
                            ))}
                            {filteredCountries.length === 0 && (
                              <div className="px-3 py-8 text-center text-sm text-gray-500">No countries found.</div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="space-y-1.5">
                    <div className="relative">
                      <input
                        id="reg-phone"
                        type="tel"
                        inputMode="tel"
                        placeholder="9876543210"
                        value={phoneDigits}
                        onBlur={() => updateTouched("phone")}
                        onChange={(e) => setPhoneDigits(onlyDigits(e.target.value).slice(0, selectedCountry.maxLength))}
                        autoComplete="tel"
                        className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-4 pr-4 text-sm text-gray-900 placeholder-gray-400 transition-all duration-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                      />
                    </div>
                    <p className="text-[11px] text-gray-500">Stored as {completePhoneNumber}</p>
                  </div>
                </div>

                {touched.phone && !validatePhone(selectedCountry, phoneDigits) && (
                  <p className="text-xs text-rose-600">Enter a valid phone number for {selectedCountry.name}.</p>
                )}
              </div>
            </>
          )}

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-700" htmlFor="login-email">
              Email *
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                ref={emailRef}
                id="login-email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onBlur={() => updateTouched("email")}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
                className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 transition-all duration-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
              />
            </div>
            {touched.email && !validateEmail(email) && (
              <p className="text-xs text-rose-600">Enter a valid email address.</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-700" htmlFor="login-password">
              Password *
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onBlur={() => updateTouched("password")}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                required
                className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-10 pr-11 text-sm text-gray-900 placeholder-gray-400 transition-all duration-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-gray-600"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {mode === "signup" && (
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-[11px] font-medium text-gray-500">
                  <span>{strength.label}</span>
                  <span>{strength.value}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">
                  <motion.div
                    className={`h-full rounded-full ${strength.tone}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${strength.value}%` }}
                    transition={{ duration: 0.25 }}
                  />
                </div>
              </div>
            )}
            {touched.password && mode === "signin" && !password && (
              <p className="text-xs text-rose-600">Password is required.</p>
            )}
            {touched.password && mode === "signup" && password.length < 8 && (
              <p className="text-xs text-rose-600">Use at least 8 characters.</p>
            )}
          </div>

          {mode === "signup" && (
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-700" htmlFor="reg-confirm-password">
                Confirm Password *
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="reg-confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={confirmPassword}
                  onBlur={() => updateTouched("confirmPassword")}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                  className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-10 pr-11 text-sm text-gray-900 placeholder-gray-400 transition-all duration-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((current) => !current)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-gray-600"
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {touched.confirmPassword && confirmPassword !== password && (
                <p className="text-xs text-rose-600">Passwords do not match.</p>
              )}
            </div>
          )}

          {mode === "signin" && (
            <div className="flex justify-end pt-1">
              <Link
                href="/forgot-password"
                className="text-xs font-semibold text-green-700 transition-colors hover:text-green-800"
              >
                Forgot password?
              </Link>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="group w-full overflow-hidden rounded-2xl bg-[#052e16] px-4 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(5,46,22,0.22)] transition-all hover:bg-[#04401d] disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.99]"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-4 w-4 rounded-full border-2 border-white/35 border-t-white animate-spin" />
                {mode === "signin" ? "Signing in..." : "Creating account..."}
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                {mode === "signin" ? "Sign In" : "Create Account"}
                <CheckCircle2 size={15} className="opacity-90 transition-transform group-hover:translate-x-0.5" />
              </span>
            )}
          </button>

          <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs font-medium text-green-700">
              <ShieldCheck size={14} />
              <span>Secure connection</span>
            </div>
            <button
              type="button"
              onClick={switchMode}
              className="text-left text-xs font-medium text-gray-600 transition-colors hover:text-gray-900 sm:text-right"
            >
              {mode === "signin" ? (
                <>
                  New here? <span className="font-semibold text-green-700">Create account</span>
                </>
              ) : (
                <>
                  Already have an account? <span className="font-semibold text-green-700">Sign in</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}