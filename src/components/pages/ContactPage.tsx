import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  Send,
  Globe,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import {
  PageId,
  OFFICE_INFO,
  TOUR_PACKAGES,
  DISTANCE_TABLE,
} from '../../data/pages';
import { PageBanner } from '../ui/PageBanner';
import { Button } from '../ui/Button';
import {
  BUDDHIST_ARTWORK,
  BhikkhuMeditatingIcon,
  SingingBowlIcon,
} from '../ui/BuddhistIcons';
import {
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
  formatBookingMessage,
  launchWhatsApp,
  validateIndianPhone,
} from '../../utils/whatsapp';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

/**
 * Streamlined Contact & WhatsApp Enquiry page with minimum required fields
 * (Name, validated +91 Indian Mobile number, Service Type, optional short note).
 */
export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Private Car / SUV Booking (Sedan / Innova / Tempo)');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your full name (at least 2 letters).');
      return;
    }

    const phoneCheck = validateIndianPhone(phone);
    if (!phoneCheck.valid) {
      setError(phoneCheck.error || 'Enter a valid 10-digit Indian mobile number.');
      return;
    }

    setError('');
    const formatted = formatBookingMessage({
      category: /car|cab|suv|transport|tempo|airport/i.test(service)
        ? 'Transport'
        : 'Contact Desk',
      subject: service,
      name: name.trim(),
      phone: phoneCheck.normalized,
      notes: note.trim() || undefined,
    });
    const url = launchWhatsApp(formatted);
    setWhatsappUrl(url);
    setSubmitted(true);
  };

  return (
    <div className="bg-ivory">
      <PageBanner
        eyebrow="PILGRIM &amp; CAR BOOKING DESK"
        tibetan="འབྲེལ་བ"
        title="CONTACT"
        highlight="OUR DESK"
        subtitle="Send a quick enquiry on WhatsApp for private AC cars, Gaya Airport pickups, Bodh Gaya–Rajgir–Nalanda loops, or custom Buddhist Circuit tours."
        breadcrumb="Contact Us"
        onNavigateHome={onNavigate}
      />

      <section className="site-container py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-8 lg:gap-10 items-start">
          {/* Left: Minimal Quick Enquiry Form */}
          <div className="bg-white rounded-[18px] sm:rounded-[22px] border border-line shadow-card p-5 sm:p-9">
            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <CheckCircle2 className="w-14 h-14 text-accent-green mx-auto" aria-hidden="true" />
                <h2 className="font-display text-[26px] font-bold uppercase text-ink">
                  Ready on WhatsApp
                </h2>
                <p className="text-[14.5px] leading-[1.7] text-muted max-w-[420px] mx-auto">
                  Thank you, <strong className="text-ink">{name}</strong>. Your message for{' '}
                  <strong className="text-primary">{service}</strong> is ready to send on WhatsApp (
                  <span className="tabular-nums">{WHATSAPP_DISPLAY}</span>).
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1F8A5B] hover:bg-[#18704A] text-white font-heading text-[12px] font-extrabold uppercase tracking-[0.05em] shadow-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Open WhatsApp Chat</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSubmitted(false);
                      setNote('');
                    }}
                  >
                    NEW ENQUIRY
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="relative mb-6">
                  <img
                    src={BUDDHIST_ARTWORK.bodhiLeafBronze}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="hidden sm:block pointer-events-none select-none absolute -top-6 -right-4 w-[145px] h-auto opacity-[0.18] illus-fade rotate-[22deg]"
                  />
                  <p className="relative z-10 font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-gold-dark mb-1">
                    Fast 10-Second Enquiry
                  </p>
                  <h2 className="relative z-10 font-display text-[24px] sm:text-[28px] font-bold uppercase text-ink">
                    Quick WhatsApp Enquiry
                  </h2>
                  <p className="relative z-10 text-[13.5px] text-muted mt-1">
                    Just enter your name and mobile number—we&apos;ll discuss dates, route, and best fare directly on WhatsApp.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-heading text-[11.5px] font-bold uppercase tracking-wide text-ink mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="e.g. Rajesh Kumar"
                      className="w-full h-[48px] px-4 rounded-[12px] border border-line text-[14.5px] text-ink bg-ivory/40 focus:bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-heading text-[11.5px] font-bold uppercase tracking-wide text-ink mb-1.5"
                    >
                      Mobile / WhatsApp Number *
                    </label>
                    <div className="flex rounded-[12px] border border-line bg-ivory/40 focus-within:bg-white focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 overflow-hidden">
                      <span className="px-4 bg-sky-soft border-r border-line inline-flex items-center text-[14px] font-bold text-primary-dark tabular-nums shrink-0">
                        +91
                      </span>
                      <input
                        id="contact-phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        maxLength={14}
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder="10-digit Indian mobile (e.g. 9876543210)"
                        className="flex-1 h-[48px] px-4 text-[14.5px] text-ink bg-transparent focus:outline-none tabular-nums min-w-0"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block font-heading text-[11.5px] font-bold uppercase tracking-wide text-ink mb-1.5"
                    >
                      What Do You Need?
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full h-[48px] px-4 rounded-[12px] border border-line text-[14px] text-ink bg-ivory/40 focus:bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                    >
                      <option value="Private Car / SUV Booking (Sedan / Innova / Tempo)">
                        Private Car / SUV Booking (Sedan / Innova / Tempo)
                      </option>
                      <option value="Gaya Airport / Railway Station Pickup">
                        Gaya Airport / Railway Station Pickup
                      </option>
                      <option value="Rajgir & Nalanda Day Cab">
                        Rajgir &amp; Nalanda Day Cab
                      </option>
                      {TOUR_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={`${pkg.title} (${pkg.duration})`}>
                          {pkg.title} ({pkg.duration})
                        </option>
                      ))}
                      <option value="Multilingual Buddhist Scholar Guide">
                        Multilingual Buddhist Scholar Guide
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-note"
                      className="block font-heading text-[11.5px] font-bold uppercase tracking-wide text-ink mb-1.5"
                    >
                      Quick Note / Travel Date (Optional)
                    </label>
                    <textarea
                      id="contact-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="e.g. Pickup 15 Nov from Gaya Airport, 4 passengers..."
                      className="w-full px-4 py-3 rounded-[12px] border border-line text-[14px] text-ink bg-ivory/40 focus:bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 resize-y"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-[13px] font-semibold text-red-600">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                    <Button type="submit" variant="gold" className="w-full sm:w-auto px-8 py-3.5">
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>SEND ON WHATSAPP</span>
                    </Button>
                    <a
                      href={buildWhatsAppUrl('Namasté! I have a quick enquiry about Bodh Gaya tours or private car booking.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#1F8A5B]/10 hover:bg-[#1F8A5B] text-[#146542] hover:text-white border border-[#1F8A5B]/40 font-heading text-[11.5px] font-bold uppercase tracking-[0.04em] transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Direct Chat</span>
                    </a>
                  </div>
                </form>
              </>
            )}
          </div>

          {/* Right: Office Details + Distances Card */}
          <div className="space-y-6">
            <div className="relative overflow-hidden bg-primary-dark text-ivory rounded-[18px] sm:rounded-[22px] border border-gold/45 p-5 sm:p-7 shadow-card">
              <img
                src={BUDDHIST_ARTWORK.lotusGold}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="pointer-events-none select-none absolute left-1/2 -translate-x-1/2 bottom-0 w-[340px] max-w-[96%] h-auto opacity-[0.13] illus-fade-wide"
              />
              <div className="relative z-10 space-y-5">
                <div>
                  <p className="font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-gold mb-1">
                    Visit Our Desk
                  </p>
                  <h3 className="font-display text-[22px] font-bold uppercase text-ivory">
                    {OFFICE_INFO.brand}
                  </h3>
                  <p className="text-[13px] text-ivory/75 mt-1 leading-relaxed">
                    {OFFICE_INFO.note}
                  </p>
                </div>

                <ul className="space-y-3.5 text-[13.5px]">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                    <span>
                      {OFFICE_INFO.addressLine1}
                      <br />
                      {OFFICE_INFO.addressLine2}
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                    <a href={OFFICE_INFO.phoneHref} className="hover:text-gold-light tabular-nums font-semibold">
                      {OFFICE_INFO.phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <MessageCircle className="w-4 h-4 text-[#4FD194] shrink-0" aria-hidden="true" />
                    <a
                      href={buildWhatsAppUrl('Namasté! I am contacting Namasté Tour & Travels regarding a pilgrimage booking.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-gold-light tabular-nums font-semibold"
                    >
                      WhatsApp: {WHATSAPP_DISPLAY}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                    <a href={`mailto:${OFFICE_INFO.email}`} className="hover:text-gold-light">
                      {OFFICE_INFO.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                    <span>{OFFICE_INFO.hours}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Globe className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                    <span>UNESCO World Heritage Zone · Site #1056</span>
                  </li>
                </ul>

                <div className="pt-4 border-t border-gold/25 flex items-center gap-3 text-gold-light">
                  <BhikkhuMeditatingIcon className="w-8 h-8 text-gold shrink-0" />
                  <p className="text-[12px] leading-snug text-ivory/85">
                    Clean AC sedans, Innova Crysta SUVs &amp; Tempo Travellers ready for airport &amp; circuit pickups.
                  </p>
                  <SingingBowlIcon className="w-7 h-7 text-gold/85 shrink-0 hidden sm:block" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[20px] border border-line p-6 shadow-card">
              <h3 className="font-heading text-[13px] font-extrabold uppercase tracking-[0.06em] text-primary mb-3">
                Quick Access from Our Office
              </h3>
              <ul className="divide-y divide-line/80 text-[13px]">
                {DISTANCE_TABLE.slice(0, 5).map((item) => (
                  <li key={item.place} className="py-2.5 flex items-center justify-between gap-2">
                    <span className="text-ink/90">{item.place}</span>
                    <span className="font-semibold text-primary whitespace-nowrap tabular-nums">
                      {item.distance}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
