import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, Globe, Check, MessageCircle, Sparkles } from 'lucide-react';
import { PageId, TOUR_PACKAGES, TourPackage } from '../../data/pages';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { PageBanner } from '../ui/PageBanner';
import { SafeImage } from '../ui/SafeImage';
import { Button } from '../ui/Button';
import { MantraDivider } from '../ui/MantraDivider';
import {
  BhikkhuMeditatingIcon,
  PrayerMalaIcon,
  SingingBowlIcon,
} from '../ui/BuddhistIcons';
import { SujataStupaVector } from '../ui/SujataStupaVector';
import { SITE_ASSETS } from '../../data/tours';

interface ToursPageProps {
  onNavigate: (page: PageId) => void;
  onInquirePackage: (pkg: TourPackage) => void;
}

type CategoryFilter = 'all' | 'buddhist-circuit' | 'short-pilgrimage' | 'heritage-culture';

const TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Journeys' },
  { id: 'buddhist-circuit', label: 'Buddhist Circuit' },
  { id: 'short-pilgrimage', label: 'Short Pilgrimage' },
  { id: 'heritage-culture', label: 'Heritage & Culture' },
];

export const ToursPage: React.FC<ToursPageProps> = ({
  onNavigate,
  onInquirePackage,
}) => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');

  const filtered =
    activeFilter === 'all'
      ? TOUR_PACKAGES
      : TOUR_PACKAGES.filter((p) => p.category === activeFilter);

  return (
    <div className="bg-ivory">
      <PageBanner
        eyebrow="CURATED PILGRIMAGE JOURNEYS"
        tibetan="ལམ་བཟང་"
        title="TOURS &amp;"
        highlight="PACKAGES"
        subtitle="Scholar-led Buddhist Circuit routes, unhurried Bodh Gaya immersions, Rajgir–Nalanda day loops, and tailor-made cultural extensions crafted around your pace and preferred language."
        breadcrumb="Tours & Packages"
        onNavigateHome={onNavigate}
      />

      {/* Category Filter Bar */}
      <section className="site-container pt-10 pb-6">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-line pb-6">
          <div
            role="tablist"
            aria-label="Filter tour packages"
            className="flex flex-nowrap overflow-x-auto pb-1.5 sm:pb-0 sm:flex-wrap gap-2 -mx-1 px-1"
          >
            {TABS.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`shrink-0 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full font-heading text-[11px] sm:text-[11.5px] font-bold uppercase tracking-[0.05em] transition-all whitespace-nowrap ${
                    active
                      ? 'bg-primary text-gold-light border border-gold/55 shadow-[0_6px_16px_rgba(6,59,64,0.22)]'
                      : 'bg-white text-ink border border-line hover:border-gold-dark/60 hover:text-primary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <p className="text-[13px] text-muted font-medium tabular-nums">
            Showing <strong className="text-primary">{filtered.length}</strong> curated itineraries
          </p>
        </div>
      </section>

      {/* Packages List */}
      <section className="site-container pb-14 space-y-8">
        {filtered.map((pkg, idx) => (
          <motion.article
            key={pkg.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-[20px] border border-line hover:border-gold transition-colors shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-[0.42fr_0.58fr]"
          >
            {/* Image Column */}
            <div className="relative min-h-[210px] sm:min-h-[260px] lg:min-h-full overflow-hidden bg-primary-deep">
              <SafeImage
                src={pkg.image}
                alt={pkg.alt}
                width={900}
                height={680}
                fallbackTitle={pkg.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full bg-primary-deep/90 border border-gold/60 text-gold-light font-heading text-[10.5px] font-bold uppercase tracking-[0.07em]">
                {pkg.categoryLabel}
              </span>
              {pkg.featured && (
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold text-primary-deep font-heading text-[10px] font-extrabold uppercase tracking-[0.06em]">
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  Most Requested
                </span>
              )}
            </div>

            {/* Content Column */}
            <div className="p-4 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] font-semibold text-primary mb-2.5">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-gold-dark" aria-hidden="true" />
                    {pkg.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-muted">
                    <Globe className="w-3.5 h-3.5 text-accent-green" aria-hidden="true" />
                    Best: {pkg.bestSeason}
                  </span>
                </div>

                <h2 className="font-display text-[22px] sm:text-[26px] font-bold uppercase text-ink leading-tight">
                  {pkg.title}
                </h2>
                <p className="font-script italic text-[19px] text-primary/90 mt-0.5 mb-3">
                  {pkg.subtitle}
                </p>

                <p className="inline-flex items-start gap-1.5 text-[12.5px] font-medium text-muted bg-sky-soft rounded-[10px] px-3 py-2 border border-line/70 mb-4">
                  <MapPin className="w-3.5 h-3.5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{pkg.route}</span>
                </p>

                <p className="text-[14px] leading-[1.68] text-ink/85 mb-5">
                  {pkg.summary}
                </p>

                {/* Highlights & Inclusions 2-col */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-line/80">
                  <div>
                    <h3 className="font-heading text-[11px] font-extrabold uppercase tracking-[0.08em] text-primary mb-2">
                      Key Highlights
                    </h3>
                    <ul className="space-y-1.5">
                      {pkg.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-[12.5px] text-ink/85 leading-snug">
                          <Check className="w-3.5 h-3.5 text-accent-green shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-heading text-[11px] font-extrabold uppercase tracking-[0.08em] text-primary mb-2">
                      Included Care
                    </h3>
                    <ul className="space-y-1.5">
                      {pkg.inclusions.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-[12.5px] text-muted leading-snug">
                          <Check className="w-3.5 h-3.5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Bottom CTA row */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-line/80">
                <div>
                  <p className="text-[11px] font-heading font-bold uppercase tracking-[0.06em] text-muted">
                    Guide Languages
                  </p>
                  <p className="text-[13px] font-semibold text-primary">
                    {pkg.languages.join(' · ')}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
                  <span className="text-[12.5px] font-bold text-ink">
                    {pkg.priceFrom}
                  </span>
                  <Button variant="gold" onClick={() => onInquirePackage(pkg)} className="w-full sm:w-auto">
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>BOOK / ENQUIRE</span>
                  </Button>
                </div>
              </div>
            </div>
          </motion.article>
        ))}

        <MantraDivider label="Custom Private Journeys Available Year-Round" className="pt-4" />

        {/* Custom Circuit Callout paired with Real Rajgir Photography & Transparent Stupa Vector */}
        <div className="bg-primary-dark text-ivory rounded-[22px] border border-gold/45 overflow-hidden grid grid-cols-1 lg:grid-cols-[1.18fr_0.82fr]">
          <div className="relative overflow-hidden p-8 sm:p-10 flex flex-col justify-center gap-5">
            <SujataStupaVector
              className="pointer-events-none select-none absolute -right-10 -bottom-2 w-[380px] opacity-[0.12] illus-fade-bottom"
              color="#EBC34B"
            />
            <div className="relative z-10">
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-gold mb-2">
                Bespoke Sangha &amp; Family Planning
              </p>
              <h2 className="font-display text-[24px] sm:text-[28px] font-bold uppercase text-ivory mb-2">
                Need a Custom Buddhist Circuit?
              </h2>
              <p className="text-[14px] text-ivory/80 leading-[1.68] max-w-[540px]">
                Share your arrival city, preferred dates, group size, and language needs—we craft calm, realistic itineraries tailored for solo pilgrims, seniors, and international monastic groups.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-3 text-[11.5px] font-heading font-bold uppercase tracking-[0.06em] text-gold-light">
              <span className="inline-flex items-center gap-1.5">
                <BhikkhuMeditatingIcon className="w-5 h-5 text-gold" />
                Guided Meditation
              </span>
              <span className="inline-flex items-center gap-1.5">
                <SingingBowlIcon className="w-5 h-5 text-gold" />
                Chanting Hours
              </span>
              <span className="inline-flex items-center gap-1.5">
                <PrayerMalaIcon className="w-5 h-5 text-gold" />
                Monastic Etiquette
              </span>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={buildWhatsAppUrl('Namasté! I would like to enquire about a custom Buddhist Circuit itinerary & private vehicle.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-full bg-gold hover:bg-gold-light text-primary-deep font-heading text-[12px] font-extrabold uppercase tracking-[0.04em] shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>ENQUIRE ON WHATSAPP</span>
              </a>
              <Button variant="outlineGold" onClick={() => onNavigate('contact')} className="w-full sm:w-auto px-6 py-3.5">
                <span>CONTACT FORM</span>
              </Button>
            </div>
          </div>

          <div className="relative min-h-[260px] lg:min-h-full overflow-hidden border-t lg:border-t-0 lg:border-l border-gold/35">
            <SafeImage
              src={SITE_ASSETS.newsletterCoast}
              alt="Vishwa Shanti Stupa peace pagoda gleaming atop forested hills in Rajgir"
              width={900}
              height={700}
              fallbackTitle="Rajgir Vishwa Shanti Stupa"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
