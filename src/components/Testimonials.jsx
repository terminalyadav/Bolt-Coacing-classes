import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import { TESTIMONIALS } from '../data/content';

/**
 * Testimonials carousel.
 * - Auto-rotates every 4s; pauses on hover.
 * - Manual prev/next arrows + clickable dots.
 * - Direction-aware slide animation via AnimatePresence custom prop.
 */
export default function Testimonials() {
  const [[index, dir], setState] = useState([0, 0]);
  const [paused, setPaused] = useState(false);
  const count = TESTIMONIALS.length;

  const go = useCallback(
    (step) => setState(([i]) => [(i + step + count) % count, step]),
    [count],
  );

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => go(1), 4000);
    return () => clearInterval(id);
  }, [paused, go]);

  const t = TESTIMONIALS[index];

  const variants = {
    enter: (d) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d) => ({ x: d > 0 ? -80 : 80, opacity: 0 }),
  };

  return (
    <section className="bg-mist-gradient py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Parents & Students Love Us"
          title="Real Results, Real Words"
        />

        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative min-h-[300px] overflow-hidden rounded-3xl bg-white p-8 shadow-card sm:min-h-[260px] sm:p-12">
            <Quote className="absolute right-8 top-6 h-16 w-16 text-bolt/20" aria-hidden="true" />

            <AnimatePresence custom={dir} mode="wait">
              <motion.blockquote
                key={index}
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="flex gap-1" aria-label={`${t.stars} out of 5 stars`}>
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-bolt text-bolt" />
                  ))}
                </div>

                <p className="mt-6 text-lg font-medium leading-relaxed text-ink/80 sm:text-xl">
                  “{t.quote}”
                </p>

                <footer className="mt-6">
                  <p className="font-heading font-bold text-royal-900">{t.name}</p>
                  <p className="text-sm text-ink/60">{t.role}</p>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Arrows */}
          <button
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="absolute -left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-royal-700 text-white shadow-lg transition-transform hover:scale-110 hover:bg-royal-600 sm:-left-5"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="absolute -right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-royal-700 text-white shadow-lg transition-transform hover:scale-110 hover:bg-royal-600 sm:-right-5"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Dots */}
          <div className="mt-7 flex justify-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setState([i, i > index ? 1 : -1])}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === index ? 'w-8 bg-bolt' : 'w-2.5 bg-royal/20 hover:bg-royal/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
