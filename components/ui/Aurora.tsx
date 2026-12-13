/**
 * Decorative animated aurora/beam backdrop for dark hero sections.
 * Pure CSS (see .aurora-* keyframes in globals.css). Non-interactive and
 * hidden from assistive tech. Place as a direct child of a `relative` section
 * and keep foreground content at `z-10`.
 */
export default function Aurora({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="aurora-blob aurora-blob-1" />
      <div className="aurora-blob aurora-blob-2" />
      <div className="aurora-blob aurora-blob-3" />
      {/* subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(20, 18, 16,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(20, 18, 16,0.25) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black 0%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black 0%, transparent 75%)",
        }}
      />
    </div>
  );
}
