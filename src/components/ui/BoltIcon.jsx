import { motion } from 'framer-motion';

/**
 * The BOLT lightning mark. Used in the navbar/footer logo.
 * When `animate` is true it does a quick "strike" draw on mount.
 */
export default function BoltIcon({ className = 'h-8 w-8', animate = false }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="boltGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE14D" />
          <stop offset="1" stopColor="#FFD600" />
        </linearGradient>
      </defs>
      <motion.path
        d="M36 4 L16 36 H29 L25 60 L48 24 H34 Z"
        fill="url(#boltGrad)"
        stroke="#06133D"
        strokeWidth="1.5"
        strokeLinejoin="round"
        initial={animate ? { pathLength: 0, opacity: 0 } : false}
        animate={animate ? { pathLength: 1, opacity: 1 } : false}
        transition={{ duration: 0.9, ease: 'easeInOut' }}
        style={{ filter: 'drop-shadow(0 0 6px rgba(255,214,0,0.6))' }}
      />
    </svg>
  );
}
