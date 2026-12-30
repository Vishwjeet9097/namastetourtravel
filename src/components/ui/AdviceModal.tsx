import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  ShieldCheck,
  MessageCircle,
  ExternalLink,
  CarFront,
} from 'lucide-react';
import { Tour } from '../../data/tours';
import { Button } from './Button';
import {
  BUDDHIST_ARTWORK,
  BhikkhuMeditatingIcon,
  LotusBlossomIcon,
} from './BuddhistIcons';
import {
  BookingPrefill,
  WHATSAPP_DISPLAY,
  formatBookingMessage,
  launchWhatsApp,
  validateIndianPhone,
} from '../../utils/whatsapp';

interface AdviceModalProps {
  open: boolean;
  preselectedTour?: Tour | null;
  bookingPrefill?: BookingPrefill | null;
  onClose: () => void;
}

const BOOKING_CATEGORIES: BookingPrefill['category'][] = [
  'Transport',
  'Tour Packages',
  'Tour Guide',
  'Hotel',
  'Visa',
  'Air Ticket',
];

/**
 * Minimal, high-conversion WhatsApp booking modal:
 * only Name, Indian Mobile / WhatsApp (+91 validated), optional Date & short Note.
 * Rest is handled directly on WhatsApp.
 */
export const AdviceModal: React.FC<AdviceModalProps> = ({
  open,
  preselectedTour,
  bookingPrefill,
  onClose,
}) => {
  const [category, setCategory] = useState<BookingPrefill['category']>('Transport');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [requestNote, setRequestNote] = useState('');
  const [error, setError] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;

    if (bookingPrefill) {
      setCategory(bookingPrefill.category);
      const summaryParts = [bookingPrefill.subject];
      if (bookingPrefill.vehicle && !bookingPrefill.subject.includes(bookingPrefill.vehicle)) {
        summaryParts.push(bookingPrefill.vehicle);
      }
      if (bookingPrefill.guests) {
        summaryParts.push(`${bookingPrefill.guests} pax`);
      }
      setRequestNote(summaryParts.filter(Boolean).join(' · '));
      setTravelDate(bookingPrefill.travelDate || '');
    } else if (preselectedTour) {
      setCategory('Tour Packages');
      setRequestNote(preselectedTour.title);
      setTravelDate('');
    } else {
      setCategory('Transport');
      setRequestNote('');
      setTravelDate('');
    }

    setError('');
    setWhatsappUrl('');
    setSubmitted(false);
  }, [open, preselectedTour, bookingPrefill]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const isTransport = category === 'Transport';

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

    const message = formatBookingMessage({
      category,
      subject:
        requestNote.trim() ||
        bookingPrefill?.subject ||
        `${category} Enquiry`,
      name: name.trim(),
      phone: phoneCheck.normalized,
      pickupCity: bookingPrefill?.pickupCity,
      dropCity: bookingPrefill?.dropCity,
      vehicle: bookingPrefill?.vehicle,
      guests: bookingPrefill?.guests,
      language: bookingPrefill?.language,
      travelDate: travelDate || undefined,
    });

    const url = launchWhatsApp(message);
    setWhatsappUrl(url);
    setSubmitted(true);
  };

  const inputClass =
    'w-full h-[46px] px-4 rounded-[12px] border border-line bg-ivory/40 focus:bg-white text-[14.5px] text-ink focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15';
  const labelClass =
    'block text-[11px] font-heading font-bold uppercase tracking-wide text-ink mb-1.5';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-primary-deep/68 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="advice-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[680px] max-h-[94vh] flex flex-col bg-ivory rounded-[18px] sm:rounded-[24px] overflow-hidden border border-gold/55 shadow-[0_32px_90px_rgba(4,40,44,0.68)]"
      >
        {/* Header */}
        <header className="relative z-20 shrink-0 overflow-hidden bg-gradient-to-r from-primary-deep via-primary-dark to-primary border-b-2 border-gold/55 text-ivory">
          <img
            src={BUDDHIST_ARTWORK.lotusGold}
            alt=""
            aria-hidden="true"
            className="hidden sm:block pointer-events-none select-none absolute right-16 bottom-0 w-[220px] h-auto opacity-[0.14] illus-fade-wide"
          />
          <div className="relative z-10 px-5 sm:px-7 py-4 sm:py-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <span className="w-11 h-11 rounded-full bg-gold/15 border border-gold/55 inline-flex items-center justify-center shrink-0">
                {isTransport ? (
                  <CarFront className="w-5 h-5 text-gold" aria-hidden="true" />
                ) : (
                  <BhikkhuMeditatingIcon className="w-6 h-6 text-gold" />
                )}
              </span>
              <div>
                <p className="font-heading text-[10px] font-bold uppercase tracking-[0.14em] text-gold">
                  Quick WhatsApp Booking
                </p>
                <h3
                  id="advice-modal-title"
                  className="font-display text-[20px] sm:text-[23px] font-bold uppercase tracking-[0.02em] text-ivory leading-tight"
                >
                  Book &amp; Enquire
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-primary-deep/75 border border-gold/55 text-gold-light hover:bg-gold hover:text-primary-deep font-heading text-[11px] font-bold uppercase tracking-[0.06em] transition-colors shrink-0 cursor-pointer"
            >
              <span className="hidden sm:inline">Close</span>
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto bg-ivory p-3.5 sm:p-7">
          <div className="bg-white rounded-[16px] sm:rounded-[20px] border border-gold/40 shadow-card p-4 sm:p-7">
            {submitted ? (
              <div className="text-center py-6 space-y-4">
                <CheckCircle2
                  className="w-14 h-14 text-accent-green mx-auto"
                  aria-hidden="true"
                />
                <h4 className="font-display text-[24px] font-bold uppercase text-ink">
                  Ready on WhatsApp
                </h4>
                <p className="text-[14px] text-muted leading-relaxed max-w-[420px] mx-auto">
                  Thank you, <strong className="text-ink">{name}</strong>. Your{' '}
                  <strong className="text-primary">{category}</strong> enquiry is formatted for WhatsApp (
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
                  <Button variant="outline" onClick={onClose}>
                    DONE
                  </Button>
                </div>
              </div>
            ) : (
              <form id="advice-modal-form" onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Compact Category Selector */}
                <div className="flex flex-wrap gap-1.5">
                  {BOOKING_CATEGORIES.map((cat) => {
                    const active = category === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`px-3 py-1.5 rounded-full font-heading text-[10.5px] font-bold uppercase tracking-[0.04em] border transition-colors cursor-pointer ${
                          active
                            ? 'bg-primary-dark text-gold-light border-gold/60'
                            : 'bg-sky-soft/70 text-primary-dark border-line hover:border-gold/60'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {/* Essential Field 1: Name */}
                <div>
                  <label htmlFor="advice-name" className={labelClass}>
                    Your Name *
                  </label>
                  <input
                    id="advice-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="e.g. Rajesh Kumar"
                    className={inputClass}
                  />
                </div>

                {/* Essential Field 2: Indian Mobile / WhatsApp Number */}
                <div>
                  <label htmlFor="advice-phone" className={labelClass}>
                    Mobile / WhatsApp Number *
                  </label>
                  <div className="flex rounded-[12px] border border-line bg-ivory/40 focus-within:bg-white focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 overflow-hidden">
                    <span className="px-3.5 bg-sky-soft border-r border-line inline-flex items-center text-[13.5px] font-bold text-primary-dark tabular-nums shrink-0">
                      +91
                    </span>
                    <input
                      id="advice-phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={14}
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="10-digit number (e.g. 9876543210)"
                      className="flex-1 h-[46px] px-3.5 text-[14.5px] text-ink bg-transparent focus:outline-none tabular-nums min-w-0"
                    />
                  </div>
                </div>

                {/* Optional Short Row: Travel Date + Route/Request */}
                <div className="grid grid-cols-1 sm:grid-cols-[0.42fr_0.58fr] gap-3.5">
                  <div>
                    <label htmlFor="advice-date" className={labelClass}>
                      Date (Optional)
                    </label>
                    <input
                      id="advice-date"
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="advice-note" className={labelClass}>
                      Car / Route / Note (Optional)
                    </label>
                    <input
                      id="advice-note"
                      type="text"
                      value={requestNote}
                      onChange={(e) => setRequestNote(e.target.value)}
                      placeholder="e.g. Gaya to Rajgir · Innova"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="bg-sky-soft rounded-[12px] border border-line/80 p-3 flex items-center gap-2.5 text-[12px] text-muted">
                  <ShieldCheck className="w-4 h-4 text-accent-green shrink-0" aria-hidden="true" />
                  <span>We&apos;ll confirm car availability &amp; best fare directly on WhatsApp.</span>
                </div>

                {error && (
                  <p role="alert" className="text-[13px] font-semibold text-red-600">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="relative z-20 shrink-0 bg-primary-deep border-t-2 border-gold/55 text-ivory">
          <div className="px-4 sm:px-7 py-3 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
            <div className="hidden sm:flex items-center gap-2 text-gold-light">
              <LotusBlossomIcon className="w-5 h-5 text-gold shrink-0" />
              <span className="font-script italic text-[16px]">
                Instant reply on WhatsApp
              </span>
            </div>
            {!submitted && (
              <div className="flex items-center gap-2 sm:gap-2.5 w-full sm:w-auto min-w-0">
                <Button variant="outlineGold" size="sm" onClick={onClose} className="shrink-0">
                  CANCEL
                </Button>
                <Button
                  type="submit"
                  form="advice-modal-form"
                  variant="gold"
                  size="sm"
                  className="flex-1 sm:flex-none min-w-0"
                >
                  <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                  <span className="min-[440px]:hidden truncate">WHATSAPP</span>
                  <span className="hidden min-[440px]:inline">SEND ON WHATSAPP</span>
                </Button>
              </div>
            )}
          </div>
        </footer>
      </div>
    </div>
  );
};
