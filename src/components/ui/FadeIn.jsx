import { motion } from 'framer-motion';

/**
 * Scroll-triggered fade-in-up wrapper.
 * Wrap any block; it animates once when it scrolls ~15% into view.
 *
 * @param {number} delay   - stagger delay in seconds
 * @param {number} y       - initial vertical offset in px
 * @param {string} as      - element tag to render (default div)
 */
export default function FadeIn({ children, delay = 0, y = 28, as = 'div', className = '', ...rest }) {
  const MotionTag = motion[as] ?? motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
