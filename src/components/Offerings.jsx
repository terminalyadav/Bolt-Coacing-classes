import { motion } from 'framer-motion';
import FadeIn from './ui/FadeIn';
import SectionHeading from './ui/SectionHeading';
import Button from './ui/Button';
import { OFFERINGS } from '../data/content';

/**
 * "What We Offer" — three glass-edged cards with a blue top border that
 * lift and glow yellow on hover.
 */
export default function Offerings() {
  return (
    <section id="classes" className="bg-mist-gradient py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What We Offer"
          title="Programs Built Around You"
          subtitle="From building fundamentals to cracking competitive exams — there’s a BOLT batch for every learner."
        />

        <div className="grid gap-7 md:grid-cols-3">
          {OFFERINGS.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.12}>
              <motion.article
                whileHover={{ y: -10 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border-t-4 border-royal-600 bg-white p-8 shadow-card transition-shadow duration-300 hover:shadow-glow"
              >
                {/* Yellow glow that blooms on hover */}
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-bolt/0 blur-2xl transition-all duration-500 group-hover:bg-bolt/30" />

                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-royal/5 text-4xl transition-transform duration-300 group-hover:scale-110">
                  {item.icon}
                </span>

                <div className="mt-5 flex items-center gap-2">
                  <h3 className="font-heading text-xl font-bold text-royal-900">{item.title}</h3>
                </div>
                <span className="mt-2 inline-block w-fit rounded-full bg-bolt/20 px-3 py-1 text-xs font-bold text-royal-700">
                  {item.tag}
                </span>

                <p className="mt-4 flex-1 text-ink/70">{item.desc}</p>

                {item.cta && (
                  <Button href="#admission" variant="crimson" className="mt-6 w-fit text-sm">
                    {item.cta}
                  </Button>
                )}
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
