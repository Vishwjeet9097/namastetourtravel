import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plane,
  TrainFront,
  Calendar,
  ShieldAlert,
  ChevronDown,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import {
  PageId,
  TRAVEL_SEASONS,
  DISTANCE_TABLE,
  TEMPLE_RULES,
  TRAVEL_FAQS,
} from '../../data/pages';
import { PageBanner } from '../ui/PageBanner';
import { SectionHeading } from '../ui/SectionHeading';
import { MantraDivider } from '../ui/MantraDivider';
import { Button } from '../ui/Button';
import {
  BUDDHIST_ARTWORK,
  BhikkhuMeditatingIcon,
  LotusBlossomIcon,
} from '../ui/BuddhistIcons';
import { SafeImage } from '../ui/SafeImage';

interface TravelGuidePageProps {
  onNavigate: (page: PageId) => void;
}

const SEASON_BADGE_CLASS = {
  green: 'bg-accent-green text-ivory',
  gold: 'bg-gold text-primary-deep',
  teal: 'bg-primary text-gold-light',
};

export const TravelGuidePage: React.FC<TravelGuidePageProps> = ({
  onNavigate,
}) => {
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <div className="bg-ivory">
      <PageBanner
        eyebrow="ESSENTIAL PILGRIM HANDBOOK"
        tibetan="ལམ་སྟོན"
        title="TRAVEL"
        highlight="GUIDE &amp; FAQ"
        subtitle="Everything you need to know before visiting Bodh Gaya, Rajgir, Nalanda, and Vaishali—seasons, airport and rail access, temple etiquette, and thoughtful answers to common questions."
        breadcrumb="Travel Guide"
        onNavigateHome={onNavigate}
      />

      {/* Best Seasons */}
      <section className="site-container py-12 sm:py-16">
        <SectionHeading
          eyebrow="WHEN TO VISIT"
          title="SEASONS &amp; FESTIVALS IN BODH GAYA"
          className="mb-8"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRAVEL_SEASONS.map((season) => (
            <div
              key={season.name}
              className="bg-white rounded-[18px] border border-line hover:border-gold p-6 shadow-card transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <Calendar className="w-5 h-5 text-primary" aria-hidden="true" />
                  <span
                    className={`px-3 py-1 rounded-full font-heading text-[10px] font-bold uppercase tracking-[0.06em] ${
                      SEASON_BADGE_CLASS[season.badgeTone]
                    }`}
                  >
                    {season.badge}
                  </span>
                </div>
                <h3 className="font-heading text-[17px] font-extrabold uppercase text-ink mb-1">
                  {season.name}
                </h3>
                <p className="text-[13px] font-bold text-primary mb-1">
                  {season.months}
                </p>
                <p className="text-[12px] font-medium text-gold-dark mb-3">
                  {season.temp}
                </p>
                <p className="text-[13.5px] leading-[1.65] text-muted">
                  {season.notes}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How to Reach + Distance Table */}
      <section className="bg-sky-tint border-y border-line py-12 sm:py-16">
        <div className="site-container grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 items-start">
          <div className="space-y-5">
            <SectionHeading
              eyebrow="GETTING HERE"
              title="AIR, RAIL &amp; ROAD LINKS"
              className="mb-4"
            />

            <div className="bg-white rounded-[16px] border border-line p-5 shadow-sm flex gap-4">
              <div className="w-11 h-11 rounded-full bg-primary/8 border border-gold/45 inline-flex items-center justify-center shrink-0">
                <Plane className="w-5 h-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-heading text-[14.5px] font-extrabold uppercase text-ink mb-1">
                  By Air — Gaya Airport (GAY)
                </h3>
                <p className="text-[13.5px] leading-[1.6] text-muted">
                  Only 9 km (20 min) from Mahabodhi Temple with regular flights from Delhi, Kolkata, and Varanasi, plus seasonal pilgrim charters from Thailand, Bhutan, Vietnam, and Sri Lanka. Patna Airport (PAT) is 110 km north.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-[16px] border border-line p-5 shadow-sm flex gap-4">
              <div className="w-11 h-11 rounded-full bg-primary/8 border border-gold/45 inline-flex items-center justify-center shrink-0">
                <TrainFront className="w-5 h-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-heading text-[14.5px] font-extrabold uppercase text-ink mb-1">
                  By Rail — Gaya Junction
                </h3>
                <p className="text-[13.5px] leading-[1.6] text-muted">
                  Well-connected by Rajdhani, Vande Bharat, and express trains on the Grand Chord line from New Delhi, Kolkata, Mumbai, and Varanasi. E-rickshaws and private cabs reach Bodh Gaya in 30–40 minutes.
                </p>
              </div>
            </div>
          </div>

          {/* Road Distances Reference Table */}
          <div className="bg-white rounded-[20px] border border-line shadow-card overflow-hidden">
            <div className="bg-primary-dark px-6 py-4 text-ivory flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold" aria-hidden="true" />
                <h3 className="font-heading text-[13px] font-extrabold uppercase tracking-[0.07em]">
                  Distances from Bodh Gaya
                </h3>
              </div>
              <span className="text-[11px] font-medium text-gold-light">
                Approx. Road Travel
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[12.5px] sm:text-[13.5px]">
                <thead>
                  <tr className="bg-sky-soft border-b border-line text-[10.5px] sm:text-[11px] font-heading uppercase tracking-[0.06em] text-muted">
                    <th className="px-3.5 sm:px-6 py-3">Destination / Hub</th>
                    <th className="px-2.5 sm:px-4 py-3 text-right whitespace-nowrap">Distance</th>
                    <th className="px-3.5 sm:px-6 py-3 text-right whitespace-nowrap">Drive Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/80">
                  {DISTANCE_TABLE.map((row) => (
                    <tr key={row.place} className="hover:bg-sky-soft/60 transition-colors">
                      <td className="px-3.5 sm:px-6 py-3 font-medium text-ink">{row.place}</td>
                      <td className="px-2.5 sm:px-4 py-3 text-right font-semibold text-primary tabular-nums whitespace-nowrap">
                        {row.distance}
                      </td>
                      <td className="px-3.5 sm:px-6 py-3 text-right text-muted tabular-nums whitespace-nowrap">
                        {row.time}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Temple Rules & Etiquette */}
      <section className="relative overflow-hidden site-container py-12 sm:py-16">
        <img
          src={BUDDHIST_ARTWORK.monksBodhiTeal}
          alt=""
          aria-hidden="true"
          className="hidden lg:block pointer-events-none select-none absolute -left-14 bottom-4 w-[380px] h-auto opacity-[0.07] illus-fade"
        />

        <div className="relative z-10 mb-10 bg-white rounded-[22px] border border-gold/45 overflow-hidden grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] shadow-card">
          <div className="min-h-[240px] lg:min-h-full overflow-hidden">
            <SafeImage
              src="/src/assets/images/site_great_buddha_1797867024192.jpg"
              alt="Monumental 80-foot seated Great Buddha Statue in peaceful gardens of Bodh Gaya"
              width={900}
              height={680}
              fallbackTitle="Great Buddha Statue, Bodh Gaya"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 sm:p-8 flex flex-col justify-center space-y-3">
            <div className="inline-flex items-center gap-2 text-gold-dark font-heading text-[11px] font-bold uppercase tracking-[0.12em]">
              <BhikkhuMeditatingIcon className="w-5 h-5" />
              <span>Living Sanctuary Etiquette</span>
            </div>
            <h2 className="font-display text-[24px] sm:text-[28px] font-bold uppercase text-ink leading-tight">
              Entering Sacred Ground With Mindfulness
            </h2>
            <p className="text-[14px] leading-[1.7] text-ink/85">
              Mahabodhi Temple welcomes thousands of chanting monks, lay pilgrims, and quiet seekers every dawn. Pausing gently, lowering voices, removing footwear, and walking clockwise (<em>parikrama</em>) preserves its 2,500-year stillness.
            </p>
            <div className="inline-flex items-center gap-2 text-primary font-script italic text-[18px]">
              <LotusBlossomIcon className="w-5 h-5 text-gold-dark" />
              <span>“Peace comes from within. Walk gently.”</span>
            </div>
          </div>
        </div>

        <SectionHeading
          eyebrow="SACRED ETIQUETTE"
          title="MAHABODHI TEMPLE RULES &amp; TIPS"
          className="mb-8"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12">
          {TEMPLE_RULES.map((rule) => (
            <div
              key={rule.title}
              className="bg-white rounded-[16px] border border-line p-6 shadow-card flex gap-4"
            >
              <span className="w-10 h-10 rounded-full bg-gold/15 border border-gold/55 inline-flex items-center justify-center shrink-0 mt-0.5">
                <ShieldAlert className="w-5 h-5 text-gold-dark" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-heading text-[14.5px] font-extrabold uppercase text-ink mb-1.5">
                  {rule.title}
                </h3>
                <p className="text-[13.5px] leading-[1.65] text-muted">
                  {rule.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <MantraDivider label="Frequently Asked Questions" className="mb-10" />

        {/* FAQ Accordion */}
        <div className="max-w-[820px] mx-auto space-y-3">
          {TRAVEL_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.question}
                className={`bg-white rounded-[14px] border transition-colors shadow-sm ${
                  isOpen ? 'border-gold' : 'border-line hover:border-primary/40'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full px-4 sm:px-6 py-3.5 sm:py-4 text-left flex items-center justify-between gap-3 sm:gap-4"
                >
                  <span className="font-heading text-[13.5px] sm:text-[14.5px] font-bold text-ink">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-primary transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-gold-dark' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 sm:px-6 pb-4 sm:pb-5 text-[13px] sm:text-[14px] leading-[1.7] text-muted border-t border-line/60 mt-1 pt-3">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom prompt */}
        <div className="mt-12 text-center">
          <p className="text-[14px] text-muted mb-4">
            Still planning your arrival or monastery timings?
          </p>
          <Button variant="gold" onClick={() => onNavigate('contact')}>
            <span>ASK OUR BODH GAYA DESK</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </section>
    </div>
  );
};
