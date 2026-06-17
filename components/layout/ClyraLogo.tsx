'use client'
import { motion } from 'framer-motion'

interface ClyraLogoProps {
  size?: number
  showWordmark?: boolean
  className?: string
  wordmarkColor?: string
}

export default function ClyraLogo({
  size = 32,
  showWordmark = true,
  className = '',
  wordmarkColor = '#111827',
}: ClyraLogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Animated SVG Logomark */}
      <div style={{ width: size, height: size }} className="relative shrink-0">
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          overflow="visible"
        >
          {/* Glow filter */}
          <defs>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="dotGlow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer arc track (subtle background ring) */}
          <motion.path
            d="M 76 24 A 38 38 0 1 0 76 76"
            stroke="#052e16"
            strokeWidth="11"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeInOut', delay: 0.1 }}
          />

          {/* Main C arc - animated draw */}
          <motion.path
            d="M 76 24 A 38 38 0 1 0 76 76"
            stroke="#16a34a"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
            filter="url(#glow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: 'easeInOut', delay: 0.15 }}
          />

          {/* Inner arc */}
          <motion.path
            d="M 68 32 A 26 26 0 1 0 68 68"
            stroke="#15803d"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: 'easeInOut', delay: 0.35 }}
          />

          {/* Top dot */}
          <motion.circle
            cx="76"
            cy="24"
            r="5"
            fill="#052e16"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.9, type: 'spring', stiffness: 400 }}
          />
          {/* Top dot glow */}
          <motion.circle
            cx="76"
            cy="24"
            r="3.5"
            fill="#4ade80"
            filter="url(#dotGlow)"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.3, 1], opacity: [0, 1, 1] }}
            transition={{ duration: 0.4, delay: 1.0 }}
          />

          {/* Bottom dot */}
          <motion.circle
            cx="76"
            cy="76"
            r="5"
            fill="#052e16"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 1.0, type: 'spring', stiffness: 400 }}
          />
          {/* Bottom dot glow */}
          <motion.circle
            cx="76"
            cy="76"
            r="3.5"
            fill="#4ade80"
            filter="url(#dotGlow)"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.3, 1], opacity: [0, 1, 1] }}
            transition={{ duration: 0.4, delay: 1.1 }}
          />

          {/* Pulsing ring on top dot */}
          <motion.circle
            cx="76"
            cy="24"
            r="5"
            stroke="#4ade80"
            strokeWidth="1.5"
            fill="none"
            initial={{ scale: 1, opacity: 0.8 }}
            animate={{ scale: [1, 2.2, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1, delay: 1.4 }}
          />

          {/* Pulsing ring on bottom dot */}
          <motion.circle
            cx="76"
            cy="76"
            r="5"
            stroke="#4ade80"
            strokeWidth="1.5"
            fill="none"
            initial={{ scale: 1, opacity: 0.8 }}
            animate={{ scale: [1, 2.2, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1, delay: 1.8 }}
          />
        </svg>
      </div>

      {/* Wordmark */}
      {showWordmark && (
        <motion.span
          className="font-semibold tracking-tight select-none"
          style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontSize: size * 0.65,
            lineHeight: 1,
            color: wordmarkColor,
          }}
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.5, ease: 'easeOut' }}
        >
          Clyra
        </motion.span>
      )}
    </div>
  )
}
