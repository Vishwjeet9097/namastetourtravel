import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Landmark, Footprints } from 'lucide-react';
import {
  SEVEN_WEEKS,
  PRE_ENLIGHTENMENT_TRAIL,
  INTERNATIONAL_MONASTERIES,
} from '../../data/enlightenment';
import { SectionHeading } from '../ui/SectionHeading';
import { MantraDivider } from '../ui/MantraDivider';
import { BhikkhuMeditatingIcon } from '../ui/BuddhistIcons';
import { SujataStupaVector } from '../ui/SujataStupaVector';
import { SafeImage } from '../ui/SafeImage';

/**
 * Editorial deep-research section detailing Lord Buddha's Seven Sacred Weeks
 * (Sattasattaha) inside the Mahabodhi Temple Complex, the Pre-Enlightenment
 * Trail, and the global monasteries surrounding Bodh Gaya.
 */
export const EnlightenmentGuide: React.FC = () => {
  const [activeWeek, setActiveWeek] = useState<number>(1);
  const current =
    SEVEN_WEEKS.find((item) => item.week === activeWeek) ?? SEVEN_WEEKS[0];

  return (
    <section
      id="enlightenment"
      aria-label="Seven Sacred Weeks of Enlightenment and Buddhist Heritage"
      className="relative overflow-hidden bg-sky-soft/75 border-y border-line/70 py-12 sm:py-16"
    >
      {/* Single softly faded Sujata Garh Stupa vector watermark */}
      <SujataStupaVector
        className="hidden md:block pointer-events-none select-none absolute left-1/2 -translate-x-1/2 bottom-0 w-[620px] opacity-[0.10] illus-fade-bottom"
        color="#0A4E55"
        accentColor="#C99622"
      />
      <div className="site-container relative z-10 space-y-12">
        {/* Part 1: Interactive Seven Sacred Weeks */}
        <div>
          <SectionHeading
            eyebrow="THE AWAKENING (SATTASATTAHA)"
            title="THE SEVEN SACRED WEEKS"
            className="mb-7"
          />

          <div
            role="tablist"
            aria-label="Select week after enlightenment"
            className="flex flex-nowrap overflow-x-auto pb-2 sm:pb-0 sm:flex-wrap gap-2 mb-5 sm:mb-6 -mx-1 px-1"
          >
            {SEVEN_WEEKS.map((w) => {
              const selected = w.week === activeWeek;
              return (
                <button
                  key={w.week}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveWeek(w.week)}
                  className={`shrink-0 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full font-heading text-[11px] sm:text-[11.5px] font-bold uppercase tracking-[0.04em] transition-all whitespace-nowrap ${
                    selected
                      ? 'bg-primary text-gold-light border border-gold/50 shadow-[0_6px_16px_rgba(6,59,64,0.28)]'
                      : 'bg-white text-ink border border-line hover:border-gold-dark/60 hover:text-primary'
                  }`}
                >
                  Week {w.week}
                </button>
              );
            })}
          </div>

          <motion.div
            key={current.week}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-[18px] sm:rounded-[20px] shadow-card border border-line/70 p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-5 sm:gap-6 lg:gap-10 items-center"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold text-primary mb-2">
                <span className="font-heading uppercase tracking-[0.08em]">
                  Week {current.week} of 7
                </span>
                <span aria-hidden="true">·</span>
                <span className="italic font-medium text-muted">
                  {current.paliName}
                </span>
              </div>
              <h3 className="font-heading text-[22px] sm:text-[26px] font-extrabold uppercase tracking-[-0.02em] text-ink leading-tight mb-3">
                {current.title}
              </h3>
              <p className="text-[14.5px] sm:text-[15px] leading-[1.7] text-ink/85 max-w-[62ch]">
                {current.description}
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-[13px] font-medium text-primary-dark">
                <MapPin className="w-4 h-4 text-accent-green shrink-0" aria-hidden="true" />
                <span>{current.location}</span>
              </p>
            </div>

            {/* Real Mahabodhi Complex Photograph Context Card */}
            <div className="bg-sky-tint/85 rounded-[16px] p-5 border border-gold/40 space-y-3 overflow-hidden">
              <div className="flex items-center gap-2 text-primary font-heading text-[12px] font-extrabold uppercase tracking-[0.06em]">
                <BhikkhuMeditatingIcon className="w-5 h-5 text-gold-dark shrink-0" />
                <span>Mahabodhi Complex Context</span>
              </div>
              <div className="rounded-[12px] overflow-hidden border border-gold/30 h-[175px] sm:h-[195px]">
                <SafeImage
                  src="/src/assets/images/site_mahabodhi_1797867023114.jpg"
                  alt="Mahabodhi Temple Complex spire and ancient sandstone railings in Bodh Gaya"
                  width={800}
                  height={500}
                  fallbackTitle="Mahabodhi Temple, Bodh Gaya"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-[13px] leading-[1.6] text-ink/85">
                Walk clockwise (<em>parikrama</em>) from the golden sanctum to the
                descendant of the original Bodhi Tree behind the Vajrasana Diamond Throne.
              </p>
              <div className="pt-2 border-t border-line/80 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-muted font-medium">
                <span>Founded: ~260 BCE (Ashoka)</span>
                <span aria-hidden="true">·</span>
                <span>Rebuilt: 5th–6th C. CE (Gupta)</span>
              </div>
            </div>
          </motion.div>
        </div>

        <MantraDivider label="Sattasattaha · Seven Weeks of Awakening" />

        {/* Part 2: Pre-Enlightenment Trail & Global Monasteries */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Pre-Enlightenment Trail */}
          <div className="bg-white rounded-[18px] p-4 sm:p-6 shadow-card border border-line/70">
            <div className="flex items-center gap-2.5 mb-4">
              <Footprints className="w-5 h-5 text-accent-green shrink-0" aria-hidden="true" />
              <div>
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-accent-green">
                  Before Awakening
                </p>
                <h3 className="font-heading text-[18px] font-extrabold uppercase text-ink leading-tight">
                  The Pre-Enlightenment Trail
                </h3>
              </div>
            </div>

            <div className="divide-y divide-line/80">
              {PRE_ENLIGHTENMENT_TRAIL.map((stop, idx) => (
                <div key={stop.id} className="py-3.5 first:pt-1 last:pb-0 flex gap-3.5">
                  <span className="w-7 h-7 rounded-full bg-sky-tint text-primary font-heading text-[12px] font-extrabold inline-flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {idx + 1}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <h4 className="font-heading text-[13.5px] font-bold text-ink">
                        {stop.title}
                      </h4>
                      <span className="text-[11.5px] text-primary font-medium">
                        {stop.distance}
                      </span>
                    </div>
                    <p className="text-[13px] leading-[1.6] text-muted mt-1">
                      {stop.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* International Monasteries Quarter */}
          <div className="bg-white rounded-[18px] p-4 sm:p-6 shadow-card border border-line/70">
            <div className="flex items-center gap-2.5 mb-4">
              <Landmark className="w-5 h-5 text-accent-orange-dark shrink-0" aria-hidden="true" />
              <div>
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-accent-orange-dark">
                  Global Heritage Quarter
                </p>
                <h3 className="font-heading text-[18px] font-extrabold uppercase text-ink leading-tight">
                  International Monasteries
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {INTERNATIONAL_MONASTERIES.map((m) => (
                <div
                  key={m.name}
                  className="rounded-[12px] bg-sky-soft/90 border border-line/70 p-3.5"
                >
                  <p className="font-heading text-[10.5px] font-extrabold uppercase tracking-[0.06em] text-primary mb-0.5">
                    {m.country}
                  </p>
                  <p className="font-heading text-[13px] font-bold text-ink leading-snug">
                    {m.name}
                  </p>
                  <p className="text-[12px] text-muted mt-1 leading-snug">
                    {m.style}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
