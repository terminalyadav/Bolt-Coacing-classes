import { motion } from 'framer-motion';
import { BadgeCheck, BookOpen } from 'lucide-react';
import FadeIn from './ui/FadeIn';
import SectionHeading from './ui/SectionHeading';
import { FACULTY } from '../data/content';

/**
 * "Meet Our Expert Faculty" — premium 3D flip cards.
 * Front: gradient avatar with initials, name, qualification + credential badges.
 * Back: subjects taught. Flips on hover (desktop) and on focus/tap (mobile a11y).
 */
function FacultyCard({ member }) {
  return (
    <div className="group perspective h-[340px] w-full" tabIndex={0} aria-label={`${member.name}, ${member.qualification}. Teaches ${member.subjects}`}>
      <div className="preserve-3d relative h-full w-full transition-transform duration-700 group-hover:rotate-y-180 group-focus:rotate-y-180">
        {/* FRONT */}
        <div className="backface-hidden absolute inset-0 flex flex-col items-center rounded-3xl border border-royal/5 bg-white p-7 text-center shadow-card">
          {/* Gradient avatar with initials */}
          <div className={`relative grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br ${member.color} shadow-lg`}>
            <span className="font-heading text-4xl font-extrabold text-white">{member.initials}</span>
            <span className="absolute -bottom-1 -right-1 grid h-9 w-9 place-items-center rounded-full bg-bolt text-lg shadow-md">⚡</span>
          </div>

          <h3 className="mt-5 font-heading text-xl font-bold text-royal-900">{member.name}</h3>
          <span className="mt-2 rounded-full bg-bolt/20 px-3 py-1 text-xs font-bold text-royal-700">
            {member.qualification}
          </span>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {member.badges.map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700"
              >
                <BadgeCheck className="h-3.5 w-3.5" /> {b}
              </span>
            ))}
          </div>

          <p className="mt-auto pt-4 text-xs font-medium text-ink/40">Hover to see subjects →</p>
        </div>

        {/* BACK */}
        <div className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-gradient-to-br ${member.color} p-7 text-center text-white shadow-card`}>
          <BookOpen className="h-10 w-10 opacity-90" />
          <h3 className="mt-4 font-heading text-xl font-bold">{member.name}</h3>
          <p className="mt-1 text-sm font-medium uppercase tracking-wider text-white/70">Subjects</p>
          <p className="mt-3 text-lg font-semibold leading-snug">{member.subjects}</p>
          <span className="mt-5 rounded-full bg-white/20 px-4 py-1 text-xs font-bold backdrop-blur">
            {member.qualification}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Faculty() {
  return (
    <section id="faculty" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The People Behind Your Success"
          title="Meet Our Expert Faculty"
          subtitle="Selected, exam-qualified mentors who teach from real experience — not just textbooks."
        />

        {/* 5 cards: 1 col mobile, 2 col tablet (2×3), 5 col desktop (1 row) */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-5">
          {FACULTY.map((member, i) => (
            <FadeIn key={member.name} delay={i * 0.1}>
              <FacultyCard member={member} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
