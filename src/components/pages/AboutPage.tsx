import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PageId, ABOUT_PILLARS, TEAM_SPECIALISTS } from '../../data/pages';
import { PageBanner } from '../ui/PageBanner';
import { SectionHeading } from '../ui/SectionHeading';
import { DharmaWheel } from '../ui/DharmaWheel';
import { MantraDivider } from '../ui/MantraDivider';
import { Button } from '../ui/Button';
import {
  BUDDHIST_ARTWORK,
  BhikkhuMeditatingIcon,
  LotusBlossomIcon,
  PrayerMalaIcon,
  SingingBowlIcon,
} from '../ui/BuddhistIcons';
import { SafeImage } from '../ui/SafeImage';
import { SITE_ASSETS } from '../../data/tours';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenAdvice: () => void;
}

const PILLAR_ICONS = [BhikkhuMeditatingIcon, LotusBlossomIcon, PrayerMalaIcon, SingingBowlIcon];

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onOpenAdvice,
}) => {
  return (
    <div className="bg-ivory">
      <PageBanner
        eyebrow="OUR STORY &amp; PURPOSE"
        tibetan="བཀྲ་ཤིས་བདེ་ལེགས"
        title="ABOUT"
        highlight="NAMASTÉ TRAVELS"
        subtitle="Born in the quiet lanes of Bodh Gaya near the Mahabodhi Temple, we craft thoughtful, scholar-led pilgrimages uniting historical depth with warm Indian hospitality."
        breadcrumb="About Us"
        onNavigateHome={onNavigate}
      />

      {/* Editorial Story Section */}
      <section className="relative overflow-hidden site-container py-12 sm:py-16">
        <img
          src={BUDDHIST_ARTWORK.mahabodhiTeal}
          alt=""
          aria-hidden="true"
          className="hidden lg:block pointer-events-none select-none absolute -left-12 bottom-0 h-[360px] w-auto opacity-[0.07] illus-fade-vertical"
        />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-12 items-center">
          <div>
            <SectionHeading
              eyebrow="ROOTED IN BODH GAYA"
              title="WALKING THE ANCIENT PATH WITH MODERN GRACE"
              className="mb-5"
            />
            <div className="space-y-4 text-[14.5px] sm:text-[15px] leading-[1.75] text-ink/85">
              <p>
                A journey through the Buddhist Circuit is unlike any ordinary holiday.
                When pilgrims step beneath the Bodhi Tree or climb the worn stones of
                Vulture Peak in Rajgir, they seek stillness, clarity, and trustworthy
                historical understanding.
              </p>
              <p>
                Inspired by the finest scholar-led heritage practices across Bihar,{' '}
                <strong className="text-primary font-semibold">Namasté Tour &amp; Travels</strong>{' '}
                pairs local archaeological insight with dependable logistics—clean AC
                vehicles, multilingual specialists fluent in English, Japanese, Tibetan,
                Thai, and Hindi, and unhurried daily schedules that respect contemplation.
              </p>
              <p>
                Whether you are arriving for a single sunrise meditation at Mahabodhi
                Temple or planning an 8-day pilgrimage spanning Bodh Gaya, Rajgir,
                Nalanda, Vaishali, Kushinagar, Lumbini, and Sarnath, our local desk is
                beside you at every turn.
              </p>
            </div>

            <div className="mt-7 flex flex-col min-[420px]:flex-row flex-wrap gap-3">
              <Button variant="gold" onClick={() => onNavigate('tours')} className="w-full min-[420px]:w-auto">
                <span>VIEW PILGRIMAGE TOURS</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button variant="outline" onClick={onOpenAdvice} className="w-full min-[420px]:w-auto">
                <span>SPEAK WITH A GUIDE</span>
              </Button>
            </div>
          </div>

          {/* Right Framed Real Photograph */}
          <div className="relative">
            <div className="relative z-10 rounded-[22px] overflow-hidden border-2 border-gold/60 shadow-card bg-primary-deep">
              <SafeImage
                src={SITE_ASSETS.servicesSuitcase}
                alt="Sacred singing bowl, prayer mala, pink lotus blossom, and Bodhi leaves"
                width={1000}
                height={750}
                fallbackTitle="Mindful Bodh Gaya Hospitality"
                className="w-full h-[240px] sm:h-[420px] object-cover"
              />
            </div>
            <div className="relative z-20 sm:absolute sm:-bottom-6 sm:left-6 mt-4 sm:mt-0 bg-primary-dark text-ivory rounded-[16px] border border-gold/50 px-5 py-4 shadow-xl max-w-full sm:max-w-[300px]">
              <p className="font-tibetan text-gold text-[18px] leading-tight mb-1">
                སེམས་ཅན་ཐམས་ཅད་བདེ་བར་གྱུར་ཅིག
              </p>
              <p className="text-[12px] text-ivory/85 font-medium">
                “May all travelers walk in peace, clarity, and kindness.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Four Guiding Pillars */}
      <section className="relative overflow-hidden bg-sky-tint border-y border-line py-12 sm:py-16">
        <img
          src={BUDDHIST_ARTWORK.lotusTeal}
          alt=""
          aria-hidden="true"
          className="hidden md:block pointer-events-none select-none absolute left-1/2 -translate-x-1/2 bottom-0 w-[520px] h-auto opacity-[0.08] illus-fade-wide"
        />
        <div className="site-container relative z-10">
          <SectionHeading
            eyebrow="OUR GUIDING VALUES"
            title="FOUR PILLARS OF MINDFUL TRAVEL"
            className="mb-8"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ABOUT_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="bg-white rounded-[18px] border border-line hover:border-gold p-6 shadow-card transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/8 border border-gold/50 inline-flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <p className="font-script italic text-[17px] text-gold-dark mb-1">
                    {pillar.sanskritTerm}
                  </p>
                  <h3 className="font-heading text-[15px] font-extrabold uppercase text-ink mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-[13.5px] leading-[1.65] text-muted">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Specialist Team Section */}
      <section className="site-container py-12 sm:py-16">
        <SectionHeading
          eyebrow="LOCAL EXPERTISE"
          title="MEET OUR PILGRIMAGE SPECIALISTS"
          className="mb-8"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TEAM_SPECIALISTS.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-[20px] border border-line hover:border-gold p-6 shadow-card transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-primary-dark border border-gold/60 inline-flex items-center justify-center shrink-0">
                    <DharmaWheel className="w-8 h-8" color="#EBC34B" strokeWidth={4} />
                  </div>
                  <div>
                    <h3 className="font-heading text-[15px] font-extrabold text-ink leading-snug">
                      {member.name}
                    </h3>
                    <p className="text-[12px] font-semibold text-primary">
                      {member.role}
                    </p>
                  </div>
                </div>
                <p className="text-[13.5px] leading-[1.65] text-muted mb-4">
                  {member.focus}
                </p>
              </div>

              <div className="pt-4 border-t border-line/80 flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
                <span className="font-heading font-bold uppercase tracking-[0.05em] text-gold-dark inline-flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  {member.experience}
                </span>
                <span className="text-primary font-semibold">
                  {member.languages.join(' · ')}
                </span>
              </div>
            </div>
          ))}
        </div>

        <MantraDivider label="Ethical, Quiet & Community-Rooted Journeys" className="mt-12" />
      </section>
    </div>
  );
};
