import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Phone, GraduationCap, Sparkles } from 'lucide-react';
import Button from './ui/Button';
import { CONTACT } from '../data/content';

/**
 * Full-viewport hero.
 * - Animated SVG lightning streaks "strike" on load.
 * - Hero background drifts on scroll (subtle parallax via useScroll).
 * - Floating subject icons + an enrolled-students badge bounce gently.
 */

// A single lightning streak that fades in/out at staggered offsets
function Streak({ d, delay }) {
  return (
    <motion.path
      d={d}
      stroke="#FFD600"
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{
        pathLength: [0, 1, 1],
        opacity: [0, 1, 0.15, 1, 0],
      }}
      transition={{ duration: 2.4, delay, repeat: Infinity, repeatDelay: 4, ease: 'easeInOut' }}
      style={{ filter: 'drop-shadow(0 0 8px rgba(255,214,0,0.9))' }}
    />
  );
}

// A floating subject pill (Math π, Science ⚛, English ABC)
function FloatingSubject({ children, className, delay = 0 }) {
  return (
    <motion.div
      className={`absolute flex items-center gap-1.5 rounded-2xl glass px-4 py-2 text-sm font-bold text-white shadow-glow-sm ${className}`}
      animate={{ y: [0, -14, 0] }}
      transition={{ duration: 5, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  // Background and content drift at different rates → parallax depth
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden bg-royal-gradient pt-24"
    >
      {/* Parallax background layer: dot grid + lightning streaks */}
      <motion.div style={{ y: bgY }} className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 dot-grid opacity-60" />
        {/* Soft glow blobs */}
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-royal-600/40 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-bolt/10 blur-3xl" />

        {/* Animated lightning */}
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1440 900">
          <Streak d="M300 -20 L260 180 L320 180 L270 420" delay={0.3} />
          <Streak d="M1120 -20 L1080 160 L1150 160 L1100 360" delay={1.2} />
          <Streak d="M720 -20 L690 120 L740 120 L700 300" delay={2.1} />
        </svg>
      </motion.div>

      <motion.div
        style={{ y: contentY }}
        className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 sm:px-6 lg:grid-cols-2 lg:px-8"
      >
        {/* LEFT: headline + CTAs */}
        <div className="text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-bolt"
          >
            <Sparkles className="h-4 w-4" /> Howrah&rsquo;s premium coaching institute
          </motion.span>

          <h1 className="font-heading text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
            Strong Basics.
            <br />
            Bright Future with{' '}
            <span className="bolt-text">BOLT</span>
            <motion.span
              aria-hidden="true"
              className="inline-block"
              animate={{ rotate: [0, -12, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
            >
              ⚡
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mx-auto mt-6 max-w-xl text-lg text-blue-100/90 lg:mx-0"
          >
            Premium coaching for <strong className="text-white">Classes 1–10</strong> &amp; Competitive
            Exams in Howrah. Expert faculty, small batches, real results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:items-start lg:justify-start"
          >
            <Button href="#admission" variant="primary" className="w-full sm:w-auto">
              ⚡ Book Free Demo Class
            </Button>
            <Button href={`tel:${CONTACT.phonePrimary}`} variant="outline" className="w-full sm:w-auto">
              <Phone className="h-4 w-4" /> Call Now: {CONTACT.phonePrimary}
            </Button>
          </motion.div>
        </div>

        {/* RIGHT: illustration with floating subject icons + badge */}
        <div className="relative mx-auto h-[360px] w-full max-w-md sm:h-[440px]">
          {/* Glow halo */}
          <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bolt/20 blur-3xl" />

          {/* Student illustration (inline SVG so there is no external asset to load) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 120 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <StudentArt />
          </motion.div>

          {/* Floating subjects */}
          <FloatingSubject className="left-0 top-6" delay={0}>
            <span className="text-bolt">π</span> Math
          </FloatingSubject>
          <FloatingSubject className="right-0 top-24" delay={1.2}>
            <span className="text-bolt">⚛</span> Science
          </FloatingSubject>
          <FloatingSubject className="bottom-16 left-2" delay={0.6}>
            <span className="text-bolt">ABC</span> English
          </FloatingSubject>

          {/* Enrolled badge */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-2 right-2 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-card"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-bolt text-xl">🎓</span>
            <div className="text-left">
              <p className="font-heading text-lg font-extrabold leading-none text-royal-900">100+</p>
              <p className="text-xs font-medium text-ink/60">Students Enrolled</p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom fade into the next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-royal-900/0" />
    </section>
  );
}

/** Lightweight inline "student with books" illustration. */
function StudentArt() {
  return (
    <svg viewBox="0 0 320 360" className="h-full w-full" role="img" aria-label="Illustration of a student studying with books">
      <defs>
        <linearGradient id="cap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE14D" />
          <stop offset="1" stopColor="#FFD600" />
        </linearGradient>
        <linearGradient id="bookA" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#E63946" />
          <stop offset="1" stopColor="#ff5a67" />
        </linearGradient>
      </defs>
      {/* desk circle backdrop */}
      <circle cx="160" cy="180" r="150" fill="rgba(255,255,255,0.06)" />
      <circle cx="160" cy="180" r="110" fill="rgba(255,255,255,0.06)" />

      {/* head */}
      <circle cx="160" cy="120" r="46" fill="#FBD7B5" />
      {/* hair */}
      <path d="M114 116 q4 -52 46 -52 q42 0 46 52 q-46 -22 -92 0Z" fill="#3A2E2A" />
      {/* graduation cap */}
      <polygon points="160,52 214,76 160,100 106,76" fill="url(#cap)" />
      <rect x="156" y="92" width="8" height="20" fill="#06133D" />
      <circle cx="160" cy="116" r="5" fill="#E63946" />
      {/* smile */}
      <path d="M146 132 q14 14 28 0" stroke="#7a4a2b" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* eyes */}
      <circle cx="146" cy="118" r="4" fill="#3A2E2A" />
      <circle cx="174" cy="118" r="4" fill="#3A2E2A" />

      {/* body / shirt */}
      <path d="M108 250 q0 -70 52 -70 q52 0 52 70 v40 h-104Z" fill="#1E3A9E" />
      <path d="M160 180 l-18 36 18 14 18 -14Z" fill="#13297A" />

      {/* open book */}
      <g transform="translate(160 268)">
        <path d="M-70 0 q35 -16 70 0 q35 -16 70 0 l0 40 q-35 -14 -70 0 q-35 -14 -70 0Z" fill="#FAFBFF" />
        <path d="M0 0 l0 40" stroke="#c9d4f5" strokeWidth="3" />
        <path d="M-70 0 q35 -16 70 0 l0 40 q-35 -14 -70 0Z" fill="url(#bookA)" opacity="0.9" />
      </g>
    </svg>
  );
}
