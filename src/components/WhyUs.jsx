import { motion } from 'framer-motion';
import { GraduationCap, LineChart, Users, IndianRupee } from 'lucide-react';
import FadeIn from './ui/FadeIn';
import SectionHeading from './ui/SectionHeading';
import { WHY_US } from '../data/content';

// Map the icon name from data → the actual lucide component
const ICONS = { GraduationCap, LineChart, Users, IndianRupee };

/**
 * "Why Choose BOLT?" — four features, each with a yellow icon disc.
 * Sits on a royal-blue band so the yellow accents pop.
 */
export default function WhyUs() {
  return (
    <section id="why-us" className="relative overflow-hidden bg-royal-gradient py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-40" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          eyebrow="Why Choose BOLT?"
          title="Coaching That Actually Works"
          subtitle="Everything we do is engineered around one goal — your child’s consistent improvement."
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((feature, i) => {
            const Icon = ICONS[feature.icon];
            return (
              <FadeIn key={feature.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group h-full rounded-3xl glass p-7 text-center"
                >
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-bolt shadow-glow-sm transition-transform duration-300 group-hover:scale-110">
                    {Icon && <Icon className="h-8 w-8 text-royal-900" strokeWidth={2.4} />}
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-white">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-blue-100/80">{feature.desc}</p>
                </motion.div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
