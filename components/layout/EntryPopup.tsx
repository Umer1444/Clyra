"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, PhoneCall } from "lucide-react";
import { createClient } from "@/lib/supabase";

const SESSION_KEY = "clyra_popup_shown";

/* ─── Field label style ─── */
const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: 11,
  fontWeight: 600,
  color: "#6b7280",
  letterSpacing: "0.07em",
  textTransform: "uppercase",
  marginBottom: 4,
};

/* ─── Input base style ─── */
const inputBase: React.CSSProperties = {
  width: "100%",
  border: "1px solid #e5e7eb",
  borderRadius: 8,
  padding: "10px 12px",
  fontSize: 14,
  color: "#111827",
  backgroundColor: "#fff",
  outline: "none",
  boxSizing: "border-box",
  transition: "border-color 150ms, box-shadow 150ms",
};

/* ─── Toast ─── */
function Toast({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            zIndex: 70,
            backgroundColor: "#ffffff",
            border: "1px solid #e2dbca",
            boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
            borderRadius: 14,
            padding: "12px 18px",
            fontSize: 14,
            color: "#374151",
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontWeight: 500,
          }}
        >
          <span style={{ fontSize: 16 }}>✅</span>
          We&apos;ll call you soon!
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Main component ─── */
export default function EntryPopup() {
  const [isOpen, setIsOpen]     = useState(false);
  const [toast, setToast]       = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [fields, setFields] = useState({
    name: "",
    phone: "",
    email: "",
    bestTime: "",
  });
  const [errors, setErrors] = useState({ name: false, phone: false });

  const nameRef  = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  /* Show once per session after 1.5 s */
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(SESSION_KEY) === "true") return;
    const t = setTimeout(() => {
      setIsOpen(true);
      sessionStorage.setItem(SESSION_KEY, "true");
    }, 1500);
    return () => clearTimeout(t);
  }, []);

  /* Body scroll lock */
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  /* Toast auto-dismiss */
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(false), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const handleClose = () => setIsOpen(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (name === "name")  setErrors((prev) => ({ ...prev, name: false }));
    if (name === "phone") setErrors((prev) => ({ ...prev, phone: false }));
  };

  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = {
      name:  fields.name.trim() === "",
      phone: fields.phone.trim() === "",
    };
    setErrors(newErrors);
    if (newErrors.name || newErrors.phone) return;

    try {
      const { error } = await supabase
        .from("call_requests")
        .insert({
          name: fields.name,
          phone: fields.phone,
          email: fields.email || null,
          best_time: fields.bestTime || null
        });

      if (error) {
        console.error("Supabase call request submission error:", error.message);
      }
    } catch (err) {
      console.error("Unexpected call request submission error:", err);
    }

    /* Success path */
    setSubmitted(true);
    setTimeout(() => {
      setIsOpen(false);
      setToast(true);
    }, 600);
  };

  const fieldBorder = (hasError: boolean) =>
    hasError ? "#ef4444" : "#e5e7eb";
  const fieldShadow = (hasError: boolean) =>
    hasError ? "0 0 0 3px rgba(239,68,68,0.12)" : "none";

  const focusStyle = {
    borderColor: "#141210",
    boxShadow: "0 0 0 3px rgba(20, 18, 16,0.15)",
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          /* Backdrop - this centers everything */
          <motion.div
            key="popup-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 z-[55] flex items-center justify-center"
            style={{
              background: 'rgba(0,0,0,0.45)',
              backdropFilter: 'blur(6px)',
              WebkitBackdropFilter: 'blur(6px)',
            }}
          >
            {/* Modal card - stop click propagation so clicking card doesn't close */}
            <motion.div
              key="popup-card"
              initial={{ opacity: 0, scale: 0.92, y: 0 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="entry-popup-title"
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white dark:bg-gray-900 rounded-2xl p-7 shadow-2xl overflow-y-auto"
              style={{
                width: '420px',
                maxWidth: 'calc(100vw - 32px)',
                maxHeight: '85vh',
              }}
            >
              {/* X close button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "18px",
                  lineHeight: "1",
                }}
              >
                ✕
              </button>

              {submitted ? (
                /* ── Success state ── */
                <div style={{ textAlign: "center", padding: "24px 0" }}>
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: "50%",
                      backgroundColor: "#f4efe3",
                      border: "2px solid #e2dbca",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 16px",
                      fontSize: 26,
                    }}
                  >
                    ✅
                  </div>
                  <p style={{ fontSize: 17, fontWeight: 700, color: "#111827", marginBottom: 6 }}>
                    Request received!
                  </p>
                  <p style={{ fontSize: 13, color: "#6b7280" }}>
                    Thanks{fields.name ? `, ${fields.name.split(" ")[0]}` : ""}. We&apos;ll reach out within 24-48 hrs.
                  </p>
                </div>
              ) : (
                <>
                  {/* ── Header ── */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 20, paddingRight: 28 }}>
                    {/* Green phone icon */}
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        backgroundColor: "#141210",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <PhoneCall size={18} color="#ffffff" strokeWidth={2} />
                    </div>
                    <div>
                      <h2
                        id="entry-popup-title"
                        style={{ fontSize: 18, fontWeight: 700, color: "#111827", margin: 0, lineHeight: 1.25 }}
                      >
                        Request a call
                      </h2>
                      <p style={{ fontSize: 13, color: "#6b7280", margin: "4px 0 0", lineHeight: 1.4 }}>
                        Leave your details and we&apos;ll reach out.
                      </p>
                    </div>
                  </div>

                  {/* ── Form ── */}
                  <form onSubmit={handleSubmit} noValidate>

                    {/* NAME */}
                    <div style={{ marginBottom: 14 }}>
                      <label htmlFor="ep-name" style={labelStyle}>
                        Name <span style={{ color: "#ef4444" }}>*</span>
                      </label>
                      <input
                        ref={nameRef}
                        id="ep-name"
                        name="name"
                        type="text"
                        placeholder="Your name"
                        value={fields.name}
                        onChange={handleChange}
                        style={{
                          ...inputBase,
                          borderColor: fieldBorder(errors.name),
                          boxShadow: fieldShadow(errors.name),
                        }}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = focusStyle.borderColor;
                          e.currentTarget.style.boxShadow  = focusStyle.boxShadow;
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = errors.name ? "#ef4444" : "#e5e7eb";
                          e.currentTarget.style.boxShadow  = errors.name ? fieldShadow(true) : "none";
                        }}
                      />
                      {errors.name && (
                        <p style={{ fontSize: 11, color: "#ef4444", marginTop: 4 }}>Name is required.</p>
                      )}
                    </div>

                    {/* PHONE */}
                    <div style={{ marginBottom: 14 }}>
                      <label htmlFor="ep-phone" style={labelStyle}>
                        Phone <span style={{ color: "#ef4444" }}>*</span>
                      </label>
                      <input
                        ref={phoneRef}
                        id="ep-phone"
                        name="phone"
                        type="tel"
                        placeholder="+91 ..."
                        value={fields.phone}
                        onChange={handleChange}
                        style={{
                          ...inputBase,
                          borderColor: fieldBorder(errors.phone),
                          boxShadow: fieldShadow(errors.phone),
                        }}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = focusStyle.borderColor;
                          e.currentTarget.style.boxShadow  = focusStyle.boxShadow;
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = errors.phone ? "#ef4444" : "#e5e7eb";
                          e.currentTarget.style.boxShadow  = errors.phone ? fieldShadow(true) : "none";
                        }}
                      />
                      {errors.phone && (
                        <p style={{ fontSize: 11, color: "#ef4444", marginTop: 4 }}>Phone is required.</p>
                      )}
                    </div>

                    {/* EMAIL */}
                    <div style={{ marginBottom: 14 }}>
                      <label htmlFor="ep-email" style={labelStyle}>
                        Email{" "}
                        <span style={{ color: "#9ca3af", fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>
                          (optional)
                        </span>
                      </label>
                      <input
                        id="ep-email"
                        name="email"
                        type="email"
                        placeholder="you@company.com"
                        value={fields.email}
                        onChange={handleChange}
                        style={{ ...inputBase }}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = focusStyle.borderColor;
                          e.currentTarget.style.boxShadow  = focusStyle.boxShadow;
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = "#e5e7eb";
                          e.currentTarget.style.boxShadow  = "none";
                        }}
                      />
                    </div>

                    {/* BEST TIME TO CALL */}
                    <div style={{ marginBottom: 22 }}>
                      <label htmlFor="ep-besttime" style={labelStyle}>
                        Best time to call{" "}
                        <span style={{ color: "#9ca3af", fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>
                          (optional)
                        </span>
                      </label>
                      <div style={{ position: "relative" }}>
                        <select
                          id="ep-besttime"
                          name="bestTime"
                          value={fields.bestTime}
                          onChange={handleChange}
                          style={{
                            ...inputBase,
                            appearance: "none",
                            cursor: "pointer",
                            color: fields.bestTime ? "#111827" : "#9ca3af",
                          }}
                          onFocus={(e) => {
                            e.currentTarget.style.borderColor = focusStyle.borderColor;
                            e.currentTarget.style.boxShadow  = focusStyle.boxShadow;
                          }}
                          onBlur={(e) => {
                            e.currentTarget.style.borderColor = "#e5e7eb";
                            e.currentTarget.style.boxShadow  = "none";
                          }}
                        >
                          <option value="">No preference</option>
                          <option value="morning">Morning (9am - 12pm)</option>
                          <option value="afternoon">Afternoon (12pm - 4pm)</option>
                          <option value="evening">Evening (4pm - 7pm)</option>
                        </select>
                        {/* Chevron */}
                        <svg
                          style={{
                            position: "absolute",
                            right: 12,
                            top: "50%",
                            transform: "translateY(-50%)",
                            pointerEvents: "none",
                            color: "#9ca3af",
                          }}
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </div>
                    </div>

                    {/* Submit button */}
                    <button
                      type="submit"
                      style={{
                        width: "100%",
                        padding: "12px",
                        fontSize: 14,
                        fontWeight: 500,
                        color: "#ffffff",
                        backgroundColor: "#141210",
                        border: "none",
                        borderRadius: 8,
                        cursor: "pointer",
                        transition: "background-color 150ms",
                        letterSpacing: "0.01em",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.backgroundColor = "#141210")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.backgroundColor = "#141210")
                      }
                    >
                      Request my call ✈
                    </button>

                    {/* Privacy note */}
                    <p
                      style={{
                        textAlign: "center",
                        fontSize: 11,
                        color: "#9ca3af",
                        marginTop: 12,
                        lineHeight: 1.5,
                      }}
                    >
                      We respect your privacy. This appears once per visit - you can close anytime.
                    </p>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast notification */}
      <Toast visible={toast} />
    </>
  );
}
