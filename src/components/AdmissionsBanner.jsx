/**
 * Red ribbon strip with a seamless scrolling marquee.
 * The track is duplicated and translated -50% so the loop is gapless.
 */
const MARQUEE_ITEMS = [
  '📚 ADMISSIONS OPEN NOW — Classes 1st to 10th (All Boards) & Competitive Exam Prep',
  '🚀 Coming Soon: 11th, 12th, NEET & JEE Batches',
];

export default function AdmissionsBanner() {
  // Repeat the content enough times to fill wide screens before duplicating for the loop
  const track = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative z-10 overflow-hidden bg-gradient-to-r from-crimson via-[#d12f3c] to-crimson py-3 text-white shadow-lg">
      <div className="flex whitespace-nowrap will-change-transform animate-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0" aria-hidden={dup === 1}>
            {track.map((item, i) => (
              <span
                key={`${dup}-${i}`}
                className="mx-6 inline-flex items-center text-sm font-bold tracking-wide sm:text-base"
              >
                {item.includes('Coming Soon') ? (
                  <span className="rounded-full bg-bolt px-3 py-0.5 text-royal-900">{item}</span>
                ) : (
                  item
                )}
                <span className="ml-12 text-bolt">⚡</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
