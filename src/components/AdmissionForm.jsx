import { useState } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles } from 'lucide-react';
import FadeIn from './ui/FadeIn';
import Button from './ui/Button';
import { CLASS_OPTIONS, BOARD_OPTIONS } from '../data/content';

const BENEFITS = [
  'A free trial lesson with our expert faculty',
  'Personalised study plan for your child',
  'No commitment — see the BOLT difference first',
];

/**
 * "Book Your Free Demo Class" — split layout on a royal-blue background.
 * On submit we fire brand-coloured confetti and swap to a success state.
 * (Front-end only; wire `handleSubmit` to your backend / form service later.)
 */
export default function AdmissionForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', klass: '', board: '' });

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const fireConfetti = () => {
    const colors = ['#FFD600', '#0B1E5B', '#E63946', '#ffffff'];
    confetti({ particleCount: 120, spread: 75, origin: { y: 0.6 }, colors });
    // two angled bursts for a fuller effect
    confetti({ particleCount: 60, angle: 60, spread: 55, origin: { x: 0 }, colors });
    confetti({ particleCount: 60, angle: 120, spread: 55, origin: { x: 1 }, colors });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fireConfetti();
    setSubmitted(true);
  };

  return (
    <section id="admission" className="relative overflow-hidden bg-royal-gradient py-20 sm:py-28">
      {/* Lightning pattern backdrop */}
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />
      <div className="pointer-events-none absolute -left-16 top-10 h-64 w-64 rounded-full bg-bolt/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* LEFT: pitch */}
        <FadeIn>
          <span className="inline-flex items-center gap-2 rounded-full bg-bolt/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-bolt">
            <Sparkles className="h-4 w-4" /> Limited demo seats
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            Book Your <span className="bolt-text">Free Demo</span> Class
          </h2>
          <p className="mt-4 max-w-md text-blue-100/85">
            See exactly how BOLT teaches before you enrol. Fill the form and our team will call you to
            schedule a session that fits your child.
          </p>

          <ul className="mt-8 space-y-4">
            {BENEFITS.map((b) => (
              <li key={b} className="flex items-start gap-3 text-blue-50">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-bolt" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </FadeIn>

        {/* RIGHT: form / success */}
        <FadeIn delay={0.15}>
          <div className="rounded-3xl bg-white p-7 shadow-card sm:p-9">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center py-10 text-center"
              >
                <div className="grid h-20 w-20 place-items-center rounded-full bg-emerald-100">
                  <CheckCircle2 className="h-12 w-12 text-emerald-600" />
                </div>
                <h3 className="mt-5 font-heading text-2xl font-bold text-royal-900">You&rsquo;re all set! 🎉</h3>
                <p className="mt-2 max-w-xs text-ink/70">
                  Thanks, {form.name || 'there'}! Our team will call you shortly to confirm your free demo class.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', phone: '', klass: '', board: '' });
                  }}
                  className="mt-6 text-sm font-semibold text-royal-600 underline-offset-4 hover:underline"
                >
                  Book another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <h3 className="font-heading text-xl font-bold text-royal-900">Reserve your seat</h3>

                <Field label="Full Name" htmlFor="name">
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={update('name')}
                    placeholder="e.g. Aarav Sharma"
                    className="form-input"
                  />
                </Field>

                <Field label="Phone Number" htmlFor="phone">
                  <input
                    id="phone"
                    type="tel"
                    required
                    pattern="[0-9+\s-]{7,15}"
                    value={form.phone}
                    onChange={update('phone')}
                    placeholder="10-digit mobile number"
                    className="form-input"
                  />
                </Field>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="Class" htmlFor="klass">
                    <select id="klass" required value={form.klass} onChange={update('klass')} className="form-input">
                      <option value="" disabled>
                        Select
                      </option>
                      {CLASS_OPTIONS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Board" htmlFor="board">
                    <select id="board" required value={form.board} onChange={update('board')} className="form-input">
                      <option value="" disabled>
                        Select
                      </option>
                      {BOARD_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Button variant="primary" type="submit" className="w-full">
                  ⚡ Book My Free Demo
                </Button>
                <p className="text-center text-xs text-ink/50">We respect your privacy. No spam, ever.</p>
              </form>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/** Labelled field wrapper to keep the form markup DRY and accessible. */
function Field({ label, htmlFor, children }) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 block text-sm font-semibold text-royal-800">{label}</span>
      {children}
    </label>
  );
}
