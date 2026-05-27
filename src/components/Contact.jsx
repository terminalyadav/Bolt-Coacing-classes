import { MapPin, Phone, Clock } from 'lucide-react';
import FadeIn from './ui/FadeIn';
import SectionHeading from './ui/SectionHeading';
import { CONTACT } from '../data/content';

/**
 * Contact & Location — an info card (address, click-to-call phones, hours)
 * beside an embedded Google Map of the Shibpur, Howrah location.
 */
export default function Contact() {
  return (
    <section id="contact" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visit Us"
          title="Get In Touch"
          subtitle="Drop by our centre in Shibpur or give us a call — we’re happy to help."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Info card */}
          <FadeIn className="lg:col-span-2">
            <div className="flex h-full flex-col gap-6 rounded-3xl bg-royal-gradient p-8 text-white shadow-card">
              <InfoRow icon={MapPin} title="Our Address">
                {CONTACT.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </InfoRow>

              <InfoRow icon={Phone} title="Call / WhatsApp">
                <a href={`tel:${CONTACT.phonePrimary}`} className="block transition-colors hover:text-bolt">
                  📞 {CONTACT.phonePrimary}
                </a>
                <a href={`tel:${CONTACT.phoneSecondary}`} className="block transition-colors hover:text-bolt">
                  📞 {CONTACT.phoneSecondary}
                </a>
              </InfoRow>

              <InfoRow icon={Clock} title="Class Timings">
                <span className="block">Mon – Sat: 7:00 AM – 8:00 PM</span>
                <span className="block">Sunday: Doubt-clearing sessions</span>
              </InfoRow>
            </div>
          </FadeIn>

          {/* Map */}
          <FadeIn delay={0.15} className="lg:col-span-3">
            <div className="h-[340px] overflow-hidden rounded-3xl shadow-card sm:h-full sm:min-h-[420px]">
              <iframe
                title="BOLT Coaching Classes location on Google Maps"
                src={CONTACT.mapEmbed}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ icon: Icon, title, children }) {
  return (
    <div className="flex gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-bolt text-royal-900">
        <Icon className="h-5 w-5" strokeWidth={2.4} />
      </span>
      <div>
        <h3 className="font-heading font-bold">{title}</h3>
        <div className="mt-1 text-sm text-blue-100/85">{children}</div>
      </div>
    </div>
  );
}
