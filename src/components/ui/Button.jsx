import { motion } from 'framer-motion';

/**
 * Brand button with three variants and built-in micro-interaction (lift + tap).
 * Renders as <a> when `href` is provided, otherwise <button>.
 *
 * variant: 'primary' (yellow) | 'outline' (white border) | 'ghost'
 */
const VARIANTS = {
  primary:
    'bg-bolt text-royal-900 font-bold shadow-glow-sm hover:bg-bolt-400 hover:shadow-glow',
  outline:
    'border-2 border-white/70 text-white font-semibold hover:border-bolt hover:text-bolt',
  dark: 'bg-royal-700 text-white font-semibold hover:bg-royal-600',
  crimson: 'bg-crimson text-white font-bold hover:brightness-110 shadow-lg shadow-crimson/30',
};

export default function Button({
  children,
  variant = 'primary',
  href,
  className = '',
  pulse = false,
  ...rest
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm sm:text-base transition-colors duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-bolt/40';
  const classes = `${base} ${VARIANTS[variant]} ${pulse ? 'animate-pulseRing' : ''} ${className}`;

  const motionProps = {
    whileHover: { y: -2, scale: 1.02 },
    whileTap: { scale: 0.97 },
    transition: { type: 'spring', stiffness: 400, damping: 17 },
  };

  if (href) {
    return (
      <motion.a href={href} className={classes} {...motionProps} {...rest}>
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button className={classes} {...motionProps} {...rest}>
      {children}
    </motion.button>
  );
}
