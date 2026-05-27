import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import BoltIcon from './ui/BoltIcon';
import Button from './ui/Button';
import { NAV_LINKS, CONTACT } from '../data/content';

/**
 * Sticky navbar. Transparent over the dark hero, then turns solid white with a
 * shadow once the user scrolls. Mobile gets a slide-in drawer.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const linkColor = scrolled ? 'text-royal-800' : 'text-white';

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 shadow-card backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2" aria-label="BOLT Coaching Classes home">
          <BoltIcon className="h-9 w-9" animate />
          <span className={`font-heading text-lg font-extrabold leading-tight sm:text-xl ${linkColor}`}>
            <span className="bolt-text">BOLT</span>{' '}
            <span className={scrolled ? 'text-royal-800' : 'text-white'}>Coaching Classes</span>
          </span>
        </a>

        {/* Center links — desktop */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`group relative text-sm font-semibold transition-colors ${linkColor} hover:text-bolt`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-bolt transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA — desktop */}
        <div className="hidden lg:block">
          <Button href="#admission" variant="primary" pulse>
            Admission Open
          </Button>
        </div>

        {/* Hamburger — mobile */}
        <button
          onClick={() => setOpen(true)}
          className={`rounded-lg p-2 lg:hidden ${linkColor}`}
          aria-label="Open menu"
          aria-expanded={open}
        >
          <Menu className="h-7 w-7" />
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-royal-900/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="fixed right-0 top-0 z-50 flex h-full w-72 flex-col bg-white p-6 shadow-2xl lg:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="flex items-center gap-2 font-heading font-extrabold text-royal-900">
                  <BoltIcon className="h-7 w-7" /> BOLT
                </span>
                <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-1 text-royal-800">
                  <X className="h-7 w-7" />
                </button>
              </div>

              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-4 py-3 font-semibold text-royal-800 transition-colors hover:bg-royal/5 hover:text-royal-600"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-auto space-y-3">
                <Button href="#admission" variant="primary" className="w-full" onClick={() => setOpen(false)}>
                  Admission Open
                </Button>
                <a
                  href={`tel:${CONTACT.phonePrimary}`}
                  className="flex items-center justify-center gap-2 rounded-full border-2 border-royal/20 px-6 py-3 text-sm font-semibold text-royal-800"
                >
                  <Phone className="h-4 w-4" /> {CONTACT.phonePrimary}
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
