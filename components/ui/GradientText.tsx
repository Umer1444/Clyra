import type { ReactNode } from "react";

/**
 * Accent word with a hand-drawn marker highlight (inline box-shadow so it never
 * affects spacing or line-wrapping). No gradient. Use on light backgrounds.
 */
export default function GradientText({
  children,
  className = "",
  color = "#f6c344",
}: {
  children: ReactNode;
  className?: string;
  color?: string;
}) {
  return (
    <span
      className={`text-[#141210] ${className}`}
      style={{
        boxShadow: `inset 0 -0.28em 0 ${color}`,
        WebkitBoxDecorationBreak: "clone",
        boxDecorationBreak: "clone",
      }}
    >
      {children}
    </span>
  );
}
