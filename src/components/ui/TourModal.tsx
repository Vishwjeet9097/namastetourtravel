import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  MapPin,
  Clock,
  CalendarCheck2,
  Award,
  CheckCircle2,
  Compass,
  ShieldCheck,
  MessageCircle,
} from 'lucide-react';
import { Tour } from '../../data/tours';
import { Badge } from './Badge';
import { Button } from './Button';
import { SafeImage } from './SafeImage';
import { Logo } from './Logo';
import { DharmaWheel } from './DharmaWheel';
import {
  BUDDHIST_ARTWORK,
  BhikkhuMeditatingIcon,
  LotusBlossomIcon,
  PrayerMalaIcon,
  SingingBowlIcon,
} from './BuddhistIcons';
import { SujataStupaVector } from './SujataStupaVector';

interface TourModalProps {
  tour: Tour | null;
  onClose: () => void;
  onBook: (tour: Tour) => void;
}

/**
 * Full-width sacred sanctuary Tour / Site Modal featuring:
 * - Sticky deep sacred teal Header with brand mark, site title & close button
 * - Centered rich warm-ivory Content body with hero photo, metadata strip,
 *   highlights, historical timeline, sacred reflection & etiquette card
 * - Sticky deep sacred teal Footer with Pali blessing and Plan Visit CTA
 * Follows the one-softly-faded-illustration-per-area design rule.
 */
export const TourModal: React.FC<TourModalProps> = ({
  tour,
  onClose,
  onBook,
}) => {
  useEffect(() => {
    if (!tour) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [tour, onClose]);

  return (
    <AnimatePresence>
      {tour && (
        <motion.div
          key="tour-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5 lg:p-6 bg-primary-deep/68 backdrop-blur-md overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tour-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.985, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.985, y: 10 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1440px] h-full max-h-full min-w-0 flex flex-col bg-ivory rounded-[18px] sm:rounded-[24px] overflow-hidden border border-gold/55 shadow-[0_32px_90px_rgba(4,40,44,0.68)]"
          >
            {/* STICKY FULL-WIDTH SACRED HEADER */}
            <header className="relative z-20 shrink-0 overflow-hidden bg-gradient-to-r from-primary-deep via-primary-dark to-primary border-b-2 border-gold/55 text-ivory">
            {/* Single softly faded golden illustration inside header */}
            <img
              src={BUDDHIST_ARTWORK.mahabodhiGold}
              alt=""
              aria-hidden="true"
              className="hidden md:block pointer-events-none select-none absolute right-24 bottom-0 h-[110%] w-auto opacity-[0.14] illus-fade-vertical"
            />

            <div className="site-container relative z-10 py-4 sm:py-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <button
                  type="button"
                  onClick={onClose}
                  className="hidden sm:block shrink-0 focus-visible:rounded-lg"
                  aria-label="Close modal"
                >
                  <Logo compact />
                </button>
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block h-9 w-px bg-gold/30 shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <Badge variant={tour.category}>{tour.badgeLabel}</Badge>
                    <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-gold-light/90">
                      <MapPin className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
                      {tour.location}
                    </span>
                  </div>
                  <h2
                    id="tour-modal-title"
                    className="font-display text-[15px] sm:text-[24px] font-bold uppercase tracking-[0.02em] text-ivory leading-tight line-clamp-2 sm:truncate"
                  >
                    {tour.title}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close tour details"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-primary-deep/75 border border-gold/55 text-gold-light hover:bg-gold hover:text-primary-deep font-heading text-[11px] font-bold uppercase tracking-[0.06em] transition-colors shrink-0"
              >
                <span className="hidden sm:inline">Close</span>
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* FULL-WIDTH SCROLLABLE CENTER BODY */}
          <div className="relative flex-1 overflow-y-auto overflow-x-hidden bg-ivory">
            {/* Single softly faded Sujata Stupa horizon vector behind content */}
            <div
              aria-hidden="true"
              className="hidden lg:flex pointer-events-none select-none sticky bottom-0 h-0 overflow-visible justify-center items-end z-0"
            >
              <SujataStupaVector
                className="w-[680px] opacity-[0.06] illus-fade-bottom"
                color="#0A4E55"
                accentColor="#C99622"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="site-container relative z-10 py-5 sm:py-10 space-y-5 sm:space-y-8"
            >
              {/* Panoramic Hero Photo Frame */}
              <div className="relative rounded-[16px] sm:rounded-[22px] overflow-hidden border-2 border-gold/50 shadow-card bg-primary-deep h-[200px] sm:h-[340px] lg:h-[400px]">
                <SafeImage
                  src={tour.image}
                  alt={tour.alt}
                  width={1600}
                  height={900}
                  fallbackTitle={tour.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/92 via-primary-deep/52 to-transparent" />

                <div className="absolute bottom-3.5 left-4 right-4 sm:bottom-5 sm:left-6 sm:right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3 text-ivory">
                  <div>
                    <p className="font-tibetan text-gold text-[15px] sm:text-[20px] leading-tight mb-0.5 sm:mb-1 drop-shadow">
                      ཨོཾ་མ་ཎི་པདྨེ་ཧཱུྃ
                    </p>
                    <p className="font-script italic text-[19px] sm:text-[26px] text-ivory leading-snug drop-shadow">
                      {tour.rating} · {tour.price}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary-deep/85 border border-gold/55 text-gold-light font-heading text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.06em] self-start sm:self-auto">
                    <Compass className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
                    <span>{tour.groupSize}</span>
                  </div>
                </div>
              </div>

              {/* 4-Item Golden Metadata Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 bg-white rounded-[16px] sm:rounded-[18px] border border-gold/40 shadow-card p-4 sm:p-5">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-primary/8 border border-gold/50 inline-flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-primary" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.08em] text-muted font-heading font-bold">
                      Distance / Era
                    </p>
                    <p className="text-[13px] font-semibold text-ink">{tour.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-primary/8 border border-gold/50 inline-flex items-center justify-center shrink-0">
                    <CalendarCheck2 className="w-5 h-5 text-accent-green" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.08em] text-muted font-heading font-bold">
                      Timings / Highlight
                    </p>
                    <p className="text-[13px] font-semibold text-ink">{tour.departure}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-primary/8 border border-gold/50 inline-flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-gold-dark" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.08em] text-muted font-heading font-bold">
                      Distinction
                    </p>
                    <p className="text-[13px] font-semibold text-ink">{tour.price}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-primary/8 border border-gold/50 inline-flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.08em] text-muted font-heading font-bold">
                      Coordinates
                    </p>
                    <p className="text-[13px] font-semibold text-ink tabular-nums">
                      {tour.coordinates.lat.toFixed(3)}°N, {tour.coordinates.lng.toFixed(3)}°E
                    </p>
                  </div>
                </div>
              </div>

              {/* 2-Column Editorial Detail Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-7 items-start">
                {/* Left Column: Narrative + Highlights + Timeline */}
                <div className="space-y-6">
                  <div className="bg-white rounded-[18px] border border-line p-6 sm:p-7 shadow-sm">
                    <div className="inline-flex items-center gap-2 text-gold-dark font-heading text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                      <DharmaWheel className="w-4 h-4" color="#C99622" strokeWidth={4.5} />
                      <span>Sacred Overview</span>
                    </div>
                    <p className="text-[15px] leading-[1.78] text-ink/90">
                      {tour.summary}
                    </p>
                  </div>

                  {/* Sacred Highlights */}
                  <div className="bg-white rounded-[18px] border border-line p-6 sm:p-7 shadow-sm">
                    <div className="inline-flex items-center gap-2 text-gold-dark font-heading text-[11px] font-bold uppercase tracking-[0.12em] mb-4">
                      <LotusBlossomIcon className="w-5 h-5 text-gold-dark" />
                      <span>Sacred Highlights</span>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {tour.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13.5px] leading-snug text-ink/90 bg-sky-soft rounded-[12px] border border-line/75 p-3.5"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-accent-green shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* History & Journey Timeline */}
                  <div className="bg-white rounded-[18px] border border-line p-6 sm:p-7 shadow-sm">
                    <div className="inline-flex items-center gap-2 text-gold-dark font-heading text-[11px] font-bold uppercase tracking-[0.12em] mb-5">
                      <BhikkhuMeditatingIcon className="w-5 h-5 text-gold-dark" />
                      <span>History &amp; Pilgrimage Journey</span>
                    </div>
                    <ol className="relative space-y-4 before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-[1.5px] before:bg-gold/40">
                      {tour.itinerary.map((step, idx) => (
                        <li key={step} className="relative pl-11">
                          <span className="absolute left-0 top-0.5 w-8 h-8 rounded-full bg-primary-dark border border-gold text-gold font-heading font-bold text-[12px] inline-flex items-center justify-center shadow-sm tabular-nums">
                            {idx + 1}
                          </span>
                          <div className="bg-sky-soft/75 border border-line/80 rounded-[12px] px-4 py-3 text-[13.5px] leading-[1.65] text-ink/90">
                            {step}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                {/* Right Column: Mindful Essentials + Reflection */}
                <aside className="space-y-6 lg:sticky lg:top-6">
                  <div className="bg-primary-dark text-ivory rounded-[20px] border border-gold/45 p-6 shadow-card space-y-4">
                    <div className="inline-flex items-center gap-2 text-gold font-heading text-[11px] font-bold uppercase tracking-[0.12em]">
                      <SingingBowlIcon className="w-5 h-5 text-gold" />
                      <span>Sacred Reflection</span>
                    </div>
                    <blockquote className="font-script italic text-[22px] leading-[1.35] text-ivory">
                      “Drop by drop is the water pot filled. Likewise, the wise one gathers goodness step by step.”
                    </blockquote>
                    <p className="text-[11.5px] font-heading uppercase tracking-[0.08em] text-gold-light/85">
                      — Dhammapada, Verse 122
                    </p>
                  </div>

                  <div className="bg-white rounded-[18px] border border-gold/40 p-6 shadow-sm space-y-4">
                    <div className="inline-flex items-center gap-2 text-primary font-heading text-[11.5px] font-extrabold uppercase tracking-[0.08em]">
                      <PrayerMalaIcon className="w-5 h-5 text-gold-dark" />
                      <span>Pilgrim Etiquette</span>
                    </div>
                    <ul className="space-y-2.5 text-[13px] leading-[1.6] text-muted">
                      <li className="flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 text-accent-green shrink-0 mt-0.5" aria-hidden="true" />
                        <span>Deposit phones &amp; cameras in free lockers outside the Mahabodhi core zone.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 text-accent-green shrink-0 mt-0.5" aria-hidden="true" />
                        <span>Wear modest clothing covering shoulders &amp; knees; remove shoes inside temple yards.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 text-accent-green shrink-0 mt-0.5" aria-hidden="true" />
                        <span>Walk gently clockwise (<em>parikrama</em>) and honor quiet chanting hours.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-sky-tint rounded-[18px] border border-line p-5 space-y-3 text-center">
                    <p className="text-[12.5px] font-medium text-ink/85">
                      Multilingual private guides available in English, Japanese, Hindi, Tibetan &amp; Thai.
                    </p>
                    <Button variant="gold" onClick={() => onBook(tour)} className="w-full py-3">
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>BOOK / ENQUIRE</span>
                    </Button>
                  </div>
                </aside>
              </div>
            </motion.div>
          </div>

          {/* STICKY FULL-WIDTH SACRED FOOTER */}
          <footer className="relative z-20 shrink-0 bg-primary-deep border-t-2 border-gold/55 text-ivory">
            <div className="w-full max-w-[1200px] mx-auto px-3.5 sm:px-6 py-3 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
              <div className="hidden sm:flex items-center gap-3 min-w-0">
                <LotusBlossomIcon className="w-6 h-6 text-gold shrink-0" />
                <div className="min-w-0">
                  <p className="font-script italic text-[17px] text-gold-light leading-tight truncate">
                    Sabbe Satta Sukhi Hontu — May all beings travel in peace
                  </p>
                  <p className="text-[11.5px] text-ivory/70 truncate">
                    {tour.title} · {tour.price}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:gap-2.5 w-full sm:w-auto min-w-0">
                <Button
                  variant="outlineGold"
                  size="sm"
                  onClick={onClose}
                  className="shrink-0"
                >
                  BACK
                </Button>
                <Button
                  variant="gold"
                  size="sm"
                  onClick={() => onBook(tour)}
                  className="flex-1 sm:flex-none min-w-0"
                >
                  <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                  <span className="min-[440px]:hidden truncate">WHATSAPP</span>
                  <span className="hidden min-[440px]:inline">ENQUIRE ON WHATSAPP</span>
                </Button>
              </div>
            </div>
          </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
