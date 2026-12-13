"use client";
import type { ReactNode, MouseEvent } from "react";
import { useRef } from "react";

/**
 * Card that reveals a radial glow following the cursor, and lifts on hover.
 * Styling lives in .spotlight-card / .spotlight-glow (globals.css).
 */
export default function SpotlightCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={`spotlight-card group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#e2dbca] hover:shadow-[0_18px_50px_-12px_rgba(20,18,16,0.25)] ${className}`}
    >
      <span className="spotlight-glow" aria-hidden />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  );
}
