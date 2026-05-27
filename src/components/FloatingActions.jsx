import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONTACT } from '../data/content';

/**
 * Bottom-right floating actions:
 *  - WhatsApp button (always visible, gentle pulse ring).
 *  - "Admission Open" pill that fades in once the user scrolls past the hero
 *    and follows the scroll, giving a persistent CTA.
 */
export default function FloatingActions() {
  const [showBadge, setShowBadge] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBadge(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* Sticky Admission Open badge */}
      <AnimatePresence>
        {showBadge && (
          <motion.a
            href="#admission"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 60 }}
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 rounded-full bg-crimson px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-crimson/40"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bolt opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-bolt" />
            </span>
            Admission Open
          </motion.a>
        )}
      </AnimatePresence>

      {/* WhatsApp button */}
      <motion.a
        href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
          'Hi BOLT Coaching Classes! I would like to know more about admissions.',
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] shadow-lg shadow-green-600/40 animate-pulseRing"
      >
        {/* WhatsApp glyph */}
        <svg viewBox="0 0 32 32" className="h-8 w-8 fill-white" aria-hidden="true">
          <path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.1 1.6 5.9L4 29l8.3-1.6c1.7.9 3.6 1.4 5.7 1.4 6.6 0 12-5.4 12-12S22.6 3 16 3zm0 21.8c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-4.9 1 1-4.8-.2-.4C5.5 18.4 5 16.7 5 15 5 9 9.9 4 16 4s11 5 11 11-4.9 9.8-11 9.8zm6.1-7.6c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.2-.7.1-1.8-.9-3-1.6-4.2-3.6-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5-.1-.2-.8-1.9-1.1-2.6-.3-.7-.5-.6-.8-.6h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.2 3.3 5.3 4.6 2 .9 2.7.9 3.7.8.6-.1 2-.8 2.3-1.6.3-.8.3-1.4.2-1.6-.1-.1-.3-.2-.6-.3z" />
        </svg>
      </motion.a>
    </div>
  );
}
