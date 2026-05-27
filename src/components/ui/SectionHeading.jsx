import FadeIn from './FadeIn';

/**
 * Centered section heading with the signature yellow underline accent.
 * `dark` flips text colors for use on royal-blue sections.
 */
export default function SectionHeading({ eyebrow, title, subtitle, dark = false }) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      {eyebrow && (
        <FadeIn>
          <span
            className={`mb-3 inline-block rounded-full px-4 py-1 text-xs font-bold uppercase tracking-wider ${
              dark ? 'bg-bolt/20 text-bolt' : 'bg-royal/10 text-royal'
            }`}
          >
            {eyebrow}
          </span>
        </FadeIn>
      )}
      <FadeIn delay={0.05}>
        <h2
          className={`heading-underline font-heading text-3xl font-extrabold sm:text-4xl md:text-[2.6rem] ${
            dark ? 'text-white' : 'text-royal-900'
          }`}
        >
          {title}
        </h2>
      </FadeIn>
      {subtitle && (
        <FadeIn delay={0.12}>
          <p className={`mt-8 text-base sm:text-lg ${dark ? 'text-blue-100/80' : 'text-ink/70'}`}>
            {subtitle}
          </p>
        </FadeIn>
      )}
    </div>
  );
}
