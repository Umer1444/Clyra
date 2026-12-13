"use client";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Word-by-word reveal (reactbits-style "Split Text"): each word rises and
 * un-blurs in sequence. Accepts plain text, or segments (so an accent phrase
 * can be a styled node) via the `parts` prop. Reduced-motion safe.
 */
export default function SplitText({
  text,
  parts,
  className = "",
  delay = 0,
  stagger = 0.06,
}: {
  text?: string;
  parts?: ReactNode[];
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  const words: ReactNode[] = parts ?? (text ? text.split(" ") : []);

  if (reduce) {
    return (
      <span className={className}>
        {words.map((w, i) => (
          <span key={i}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className={className} style={{ display: "inline" }}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          style={{ display: "inline-block", willChange: "transform, filter" }}
          initial={{ opacity: 0, y: "0.5em", filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, delay: delay + i * stagger, ease: EASE }}
        >
          {w}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </span>
  );
}
